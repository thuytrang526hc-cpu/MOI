import React, { useState } from 'react';
import {
  ArrowLeft,
  ArrowRight,
  Bell,
  CheckCircle2,
  Music,
  ShieldCheck,
  Sparkles,
  Volume2,
} from 'lucide-react';
import {
  ASSETS,
  getRandomEncourage,
  getRandomPraise,
  NOISE_PROTECTION_OPTIONS,
} from '../data/curriculum';
import { AppProgressState, ScreenId } from '../store/useAppState';
import { soundEngine } from '../utils/audio';
import {
  ConfettiBurst,
  EnerSpeechCard,
  EnergyCrystalSvg,
  SafeImage,
} from './VisualAssets';

interface SoundCityProps {
  state: AppProgressState;
  onCompleteTask: (task: 'soundNoiseHero' | 'soundBand') => void;
  onNavigate: (screen: ScreenId) => void;
}

type InstrumentKey = 'drum' | 'guitar' | 'bell';

const BAND_QUESTIONS = [
  {
    id: 'q1',
    question: '1. Vật phát ra âm thanh có đặc điểm gì?',
    options: [
      { id: 'a', text: 'Vật phát ra ánh sáng rực rỡ.' },
      { id: 'b', text: 'Mọi vật khi phát ra âm thanh đều rung động.' },
      { id: 'c', text: 'Vật luôn nóng lên rất nhanh.' },
    ],
    correct: 'b',
    explain: 'Đúng rồi! Khi ta gõ trống, gảy đàn hay rung chuông, bộ phận phát âm đều rung động.',
  },
  {
    id: 'q2',
    question: '2. Âm thanh có vai trò gì trong cuộc sống?',
    options: [
      { id: 'a', text: 'Giúp giao tiếp, học tập, thưởng thức âm nhạc và báo hiệu.' },
      { id: 'b', text: 'Chỉ dùng để phát nhạc trên sân khấu.' },
      { id: 'c', text: 'Không có vai trò gì trong học tập.' },
    ],
    correct: 'a',
    explain: 'Chính xác! Âm thanh gắn liền với giao tiếp, học tập, giải trí và tín hiệu cảnh báo an toàn.',
  },
  {
    id: 'q3',
    question: '3. Em cần làm gì để bảo vệ đôi tai?',
    options: [
      { id: 'a', text: 'Đeo tai nghe mở âm lượng lớn suốt nhiều giờ.' },
      { id: 'b', text: 'Tránh xa nơi có tiếng ồn lớn, không nghe âm thanh quá to và giữ vệ sinh tai an toàn.' },
      { id: 'c', text: 'Đứng thật sát loa đang mở hết cỡ.' },
    ],
    correct: 'b',
    explain: 'Tuyệt vời! Giảm tiếp xúc tiếng ồn lớn và nghe âm thanh vừa phải giúp bảo vệ thính giác khỏe mạnh.',
  },
];

export const SoundCity: React.FC<SoundCityProps> = ({
  state,
  onCompleteTask,
  onNavigate,
}) => {
  const [activeTab, setActiveTab] = useState<1 | 2>(1);
  const [showConfetti, setShowConfetti] = useState(false);

  // --- GAME 1: NOISE HERO ---
  const [selectedNoise, setSelectedNoise] = useState<string[]>(() =>
    state.tasks.soundNoiseHero ? ['A', 'B', 'C', 'E'] : []
  );
  const [noiseMsg, setNoiseMsg] = useState<{ tone: 'default' | 'success' | 'hint'; text: string }>({
    tone: 'default',
    text: 'Thành phố Âm thanh đang rất ồn ào (92 dB)! Em hãy chọn TẤT CẢ những việc làm giúp giảm ô nhiễm tiếng ồn nhé.',
  });

  // --- GAME 2: SCIENCE BAND ---
  const [playedInstruments, setPlayedInstruments] = useState<InstrumentKey[]>([]);
  const [vibratingInst, setVibratingInst] = useState<InstrumentKey | null>(null);
  const [bandAnswers, setBandAnswers] = useState<Record<string, boolean>>((): Record<string, boolean> =>
    state.tasks.soundBand ? { q1: true, q2: true, q3: true } : {}
  );
  const [bandMsg, setBandMsg] = useState<{ tone: 'default' | 'success' | 'hint'; text: string }>({
    tone: 'default',
    text: 'Hãy bấm vào từng nhạc cụ (Trống, Đàn ghi-ta, Chuông) để nghe âm thanh, quan sát sự rung động rồi trả lời 3 câu hỏi củng cố!',
  });

  const crystalUnlocked = state.tasks.soundNoiseHero && state.tasks.soundBand;

  const triggerCrystalCheck = (justCompleted: 'soundNoiseHero' | 'soundBand') => {
    onCompleteTask(justCompleted);
    const nextHero = justCompleted === 'soundNoiseHero' || state.tasks.soundNoiseHero;
    const nextBand = justCompleted === 'soundBand' || state.tasks.soundBand;
    if (nextHero && nextBand) {
      soundEngine.playCrystalFanfare();
      setShowConfetti(true);
      window.setTimeout(() => setShowConfetti(false), 4800);
    } else {
      soundEngine.playSuccess();
    }
  };

  // Live decibel calculation based on valid selections
  const correctSelectedCount = selectedNoise.filter((id) => ['A', 'B', 'C', 'E'].includes(id)).length;
  const decibelLevel = 92 - correctSelectedCount * 11; // Drops from 92 dB down to peaceful 48 dB!

  const handleToggleNoiseOption = (optionId: 'A' | 'B' | 'C' | 'D' | 'E') => {
    const opt = NOISE_PROTECTION_OPTIONS.find((o) => o.id === optionId);
    if (!opt) return;

    if (!opt.isCorrect) {
      soundEngine.playGentleHint();
      setNoiseMsg({
        tone: 'hint',
        text: opt.feedback,
      });
      return;
    }

    if (selectedNoise.includes(optionId)) {
      soundEngine.playClick();
      setSelectedNoise(selectedNoise.filter((id) => id !== optionId));
      return;
    }

    const next = [...selectedNoise, optionId];
    setSelectedNoise(next);
    const nextCorrectCount = next.filter((id) => ['A', 'B', 'C', 'E'].includes(id)).length;

    if (nextCorrectCount === 4) {
      triggerCrystalCheck('soundNoiseHero');
      setNoiseMsg({
        tone: 'success',
        text: `${getRandomPraise()} Thành phố đã trở nên yên bình (48 dB)! Cả 4 biện pháp A, B, C, E đều giúp giảm ô nhiễm tiếng ồn hiệu quả.`,
      });
    } else {
      soundEngine.playSuccess();
      setNoiseMsg({
        tone: 'success',
        text: `${opt.feedback} (Còn ${4 - nextCorrectCount} việc làm nữa em nhé!)`,
      });
    }
  };

  const handlePlayInstrument = (inst: InstrumentKey) => {
    if (inst === 'drum') soundEngine.playDrum();
    if (inst === 'guitar') soundEngine.playGuitar();
    if (inst === 'bell') soundEngine.playBell();

    setVibratingInst(inst);
    if (!playedInstruments.includes(inst)) {
      setPlayedInstruments((prev) => [...prev, inst]);
    }

    const desc =
      inst === 'drum'
        ? 'Trống phát ra âm thanh trầm vang nhờ MẶT TRỐNG rung động khi gõ!'
        : inst === 'guitar'
        ? 'Đàn ghi-ta phát ra âm thanh êm dịu nhờ các DÂY ĐÀN rung động khi gảy!'
        : 'Chuông phát ra tiếng ngân vang nhờ THÀNH CHUÔNG rung động khi lắc!';

    setBandMsg({ tone: 'default', text: desc });
    window.setTimeout(() => {
      setVibratingInst((curr) => (curr === inst ? null : curr));
    }, 950);
  };

  const handleBandQuestionAnswer = (qId: string, chosenId: string) => {
    const q = BAND_QUESTIONS.find((item) => item.id === qId);
    if (!q) return;
    if (chosenId === q.correct) {
      const next = { ...bandAnswers, [qId]: true };
      setBandAnswers(next);
      if (Object.keys(next).length === BAND_QUESTIONS.length) {
        triggerCrystalCheck('soundBand');
        setBandMsg({
          tone: 'success',
          text: `${getRandomPraise()} Em đã hoàn thành xuất sắc Ban nhạc khoa học!`,
        });
      } else {
        soundEngine.playSuccess();
        setBandMsg({ tone: 'success', text: q.explain });
      }
    } else {
      soundEngine.playGentleHint();
      setBandMsg({
        tone: 'hint',
        text: `${getRandomEncourage()} Hãy thử bấm lại nhạc cụ để quan sát sự rung động nhé!`,
      });
    }
  };

  return (
    <div className="space-y-6 pb-12">
      <ConfettiBurst active={showConfetti} />

      {/* World Banner Header */}
      <div className="rounded-3xl bg-white border border-sky-200 overflow-hidden shadow-sm">
        <div className="grid grid-cols-1 md:grid-cols-12 items-stretch">
          <div className="md:col-span-8 p-6 flex flex-col justify-between gap-4">
            <div className="space-y-1.5">
              <div className="flex flex-wrap items-center gap-2 text-xs font-semibold text-sky-800">
                <button
                  type="button"
                  onClick={() => {
                    soundEngine.playClick();
                    onNavigate('challenges');
                  }}
                  className="inline-flex items-center gap-1 hover:underline cursor-pointer"
                >
                  <ArrowLeft className="w-3.5 h-3.5" />
                  3 Thử thách
                </button>
                <span aria-hidden="true">/</span>
                <span>Thử thách 2 · Chủ đề Âm thanh</span>
              </div>
              <h1 className="font-display font-extrabold text-2xl sm:text-3xl text-slate-900">
                Thành phố Âm thanh
              </h1>
              <p className="text-sm text-slate-600">
                Trở thành Dũng sĩ bảo vệ đôi tai và khám phá bí mật rung động trong Ban nhạc khoa học.
              </p>
            </div>

            <div className="flex flex-wrap gap-2">
              {[
                { id: 1 as const, label: '1. Dũng sĩ bảo vệ đôi tai', done: state.tasks.soundNoiseHero },
                { id: 2 as const, label: '2. Ban nhạc khoa học', done: state.tasks.soundBand },
              ].map((t) => (
                <button
                  key={t.id}
                  type="button"
                  onClick={() => {
                    soundEngine.playClick();
                    setActiveTab(t.id);
                  }}
                  className={`inline-flex items-center gap-2 rounded-xl px-4 py-2.5 text-sm font-bold border transition-all cursor-pointer whitespace-nowrap shrink-0 ${
                    activeTab === t.id
                      ? 'bg-sky-600 border-sky-700 text-white shadow-sm'
                      : 'bg-sky-50 border-sky-200 text-slate-700 hover:bg-sky-100'
                  }`}
                >
                  {t.done && <CheckCircle2 className="w-4 h-4 text-emerald-300" />}
                  {t.label}
                </button>
              ))}
            </div>
          </div>

          <div className="md:col-span-4 relative min-h-[160px] bg-sky-950 flex items-center justify-center p-5">
            <SafeImage
              src={ASSETS.soundCity}
              alt="Thành phố Âm thanh"
              className="absolute inset-0 w-full h-full object-cover opacity-55"
              fallbackTitle="Thành phố Âm thanh"
            />
            <div className="relative z-10 flex flex-col items-center text-center text-white">
              <EnergyCrystalSvg
                topic="sound"
                restored={crystalUnlocked}
                size={66}
                className={crystalUnlocked ? 'animate-float' : 'opacity-80'}
              />
              <span className="font-display font-bold text-sm mt-1">
                {crystalUnlocked ? 'Đã nhận Pha lê Âm thanh!' : 'Pha lê Âm thanh đang chờ'}
              </span>
            </div>
          </div>
        </div>
      </div>

      {/* TAB 1: DŨNG SĨ BẢO VỆ ĐÔI TAI */}
      {activeTab === 1 && (
        <div className="space-y-5">
          <EnerSpeechCard message={noiseMsg.text} tone={noiseMsg.tone} />

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
            {/* Interactive Animated Sound City Canvas */}
            <div className="lg:col-span-6 rounded-3xl bg-white border border-slate-200/90 p-5 shadow-sm space-y-4">
              <div className="flex items-center justify-between gap-2">
                <div className="flex items-center gap-2">
                  <ShieldCheck className="w-5 h-5 text-sky-600" />
                  <h2 className="font-display font-bold text-lg text-slate-900">
                    Bản đồ Thành phố Âm thanh
                  </h2>
                </div>
                <span
                  className={`font-mono-num text-sm font-bold ${
                    decibelLevel <= 55 ? 'text-emerald-700' : 'text-orange-700'
                  }`}
                >
                  Độ ồn: {decibelLevel} dB · {decibelLevel <= 55 ? 'Yên bình' : 'Cần giảm ồn'}
                </span>
              </div>

              {/* Dynamic SVG City reflecting choices A, B, C, E */}
              <div className="rounded-2xl overflow-hidden border border-sky-200 bg-sky-50">
                <svg viewBox="0 0 540 300" className="w-full h-auto block" role="img" aria-label="Thành phố có trường học, bệnh viện, đường cao tốc, nhà ở và cây xanh">
                  <rect width="540" height="175" fill={decibelLevel <= 55 ? '#BAE6FD' : '#E2E8F0'} />
                  <rect x="0" y="170" width="540" height="130" fill="#BBF7D0" />

                  {/* School (left) */}
                  <g transform="translate(24, 96)">
                    <rect x="0" y="24" width="110" height="66" rx="6" fill="#FEF08A" stroke="#CA8A04" strokeWidth="2" />
                    <polygon points="-6,24 55,-6 116,24" fill="#EA580C" />
                    <rect x="44" y="54" width="22" height="36" fill="#92400E" />
                    <text x="55" y="45" textAnchor="middle" fontSize="11" fontWeight="800" fill="#854D0E">
                      TRƯỜNG HỌC
                    </text>
                  </g>

                  {/* Hospital (center-left) */}
                  <g transform="translate(155, 84)">
                    <rect x="0" y="16" width="112" height="86" rx="6" fill="#FFFFFF" stroke="#0284C7" strokeWidth="2" />
                    <rect x="48" y="24" width="16" height="5" fill="#DC2626" />
                    <rect x="53.5" y="18.5" width="5" height="16" fill="#DC2626" />
                    <text x="56" y="56" textAnchor="middle" fontSize="11" fontWeight="800" fill="#0369A1">
                      BỆNH VIỆN
                    </text>
                  </g>

                  {/* Residential House (right) */}
                  <g transform="translate(390, 96)">
                    <rect x="0" y="24" width="110" height="66" rx="6" fill="#FFEDD5" stroke="#EA580C" strokeWidth="2" />
                    <polygon points="-6,24 55,-4 116,24" fill="#0284C7" />
                    <text x="55" y="52" textAnchor="middle" fontSize="11" fontWeight="800" fill="#9A3412">
                      KHU DÂN CƯ
                    </text>
                  </g>

                  {/* Option E: Lush Green Trees around houses */}
                  {selectedNoise.includes('E') && (
                    <g>
                      {[365, 512, 138, 286].map((tx, idx) => (
                        <g key={idx} transform={`translate(${tx}, 148)`}>
                          <rect x="-4" y="14" width="8" height="24" fill="#78350F" />
                          <circle cx="0" cy="8" r="18" fill="#16A34A" />
                          <circle cx="-8" cy="2" r="10" fill="#22C55E" />
                        </g>
                      ))}
                    </g>
                  )}

                  {/* Option C: Acoustic Sound Barrier along highway */}
                  {selectedNoise.includes('C') && (
                    <g>
                      <rect x="20" y="190" width="500" height="22" rx="4" fill="#38BDF8" fillOpacity="0.85" stroke="#0284C7" strokeWidth="2" />
                      <text x="270" y="205" textAnchor="middle" fontSize="10" fontWeight="800" fill="#082F49">
                        TẤM CÁCH ÂM NGĂN ĐƯỜNG CAO TỐC
                      </text>
                    </g>
                  )}

                  {/* Highway */}
                  <rect x="0" y="216" width="540" height="58" fill="#475569" />
                  <line x1="15" y1="245" x2="525" y2="245" stroke="#FDE047" strokeWidth="3" strokeDasharray="16 12" />

                  {/* Car & Motorbike on highway */}
                  <g transform="translate(88, 224)">
                    <rect x="0" y="10" width="66" height="22" rx="6" fill="#EF4444" />
                    <rect x="12" y="2" width="38" height="12" rx="4" fill="#FCA5A5" />
                    <circle cx="15" cy="33" r="6" fill="#0F172A" />
                    <circle cx="52" cy="33" r="6" fill="#0F172A" />
                    {/* Option A: Muffler installed vs noisy exhaust */}
                    {selectedNoise.includes('A') ? (
                      <rect x="-12" y="22" width="12" height="6" rx="2" fill="#10B981" />
                    ) : (
                      <text x="-28" y="24" fontSize="11" fontWeight="800" fill="#FEF08A">
                        BRỪM!
                      </text>
                    )}
                  </g>

                  {/* Option B: No Honking Sign near School/Hospital */}
                  {selectedNoise.includes('B') && (
                    <g transform="translate(278, 136)">
                      <rect x="-2" y="16" width="4" height="32" fill="#475569" />
                      <circle cx="0" cy="0" r="16" fill="#FFFFFF" stroke="#DC2626" strokeWidth="3.5" />
                      <line x1="-10" y1="-10" x2="10" y2="10" stroke="#DC2626" strokeWidth="3" />
                      <text x="0" y="4" textAnchor="middle" fontSize="9" fontWeight="800" fill="#0F172A">
                        CÒI
                      </text>
                    </g>
                  )}

                  {/* Happy resident face when peaceful */}
                  <g transform="translate(495, 42)">
                    <circle cx="0" cy="0" r="24" fill={decibelLevel <= 55 ? '#FDE047' : '#FCA5A5'} stroke="#0F172A" strokeWidth="2" />
                    <circle cx="-8" cy="-5" r="3" fill="#0F172A" />
                    <circle cx="8" cy="-5" r="3" fill="#0F172A" />
                    {decibelLevel <= 55 ? (
                      <path d="M-9 6 Q0 15 9 6" fill="none" stroke="#0F172A" strokeWidth="2.5" strokeLinecap="round" />
                    ) : (
                      <path d="M-8 11 Q0 4 8 11" fill="none" stroke="#0F172A" strokeWidth="2.5" strokeLinecap="round" />
                    )}
                  </g>
                </svg>
              </div>

              {/* Noise bar */}
              <div className="space-y-1.5">
                <div className="flex justify-between text-xs font-bold text-slate-600">
                  <span>Yên tĩnh (45 dB)</span>
                  <span>Ồn ào (95 dB)</span>
                </div>
                <div className="h-3 rounded-full bg-slate-200 overflow-hidden">
                  <div
                    className={`h-full transition-all duration-300 ${
                      decibelLevel <= 55 ? 'bg-emerald-500' : decibelLevel <= 75 ? 'bg-amber-500' : 'bg-orange-600'
                    }`}
                    style={{ width: `${Math.min(100, ((decibelLevel - 35) / 60) * 100)}%` }}
                  />
                </div>
              </div>
            </div>

            {/* Right: 5 Selectable Choices */}
            <div className="lg:col-span-6 rounded-3xl bg-white border border-slate-200/90 p-5 sm:p-6 shadow-sm space-y-4">
              <div>
                <p className="text-xs font-bold text-sky-700">Chọn tất cả đáp án đúng (4 việc làm)</p>
                <h3 className="font-display font-bold text-lg text-slate-900 mt-0.5">
                  Những việc làm nào có tác dụng giảm ô nhiễm tiếng ồn?
                </h3>
              </div>

              <div className="space-y-2.5">
                {NOISE_PROTECTION_OPTIONS.map((opt) => {
                  const checked = selectedNoise.includes(opt.id);
                  return (
                    <button
                      key={opt.id}
                      type="button"
                      onClick={() => handleToggleNoiseOption(opt.id)}
                      className={`w-full rounded-2xl border-2 p-4 text-left transition-all cursor-pointer flex items-start gap-3 ${
                        checked
                          ? 'bg-emerald-50 border-emerald-500 text-emerald-950'
                          : 'bg-slate-50 border-slate-200 text-slate-800 hover:bg-sky-50 hover:border-sky-400'
                      }`}
                    >
                      <span
                        className={`w-7 h-7 rounded-lg flex items-center justify-center font-display font-extrabold text-sm shrink-0 ${
                          checked ? 'bg-emerald-600 text-white' : 'bg-white border border-slate-300 text-slate-700'
                        }`}
                      >
                        {opt.id}
                      </span>
                      <span className="text-sm font-semibold leading-snug flex-1">{opt.label}</span>
                      {checked && <CheckCircle2 className="w-5 h-5 text-emerald-600 shrink-0" />}
                    </button>
                  );
                })}
              </div>

              {state.tasks.soundNoiseHero && (
                <button
                  type="button"
                  onClick={() => {
                    soundEngine.playClick();
                    setActiveTab(2);
                  }}
                  className="btn-3d btn-3d-blue w-full inline-flex items-center justify-center gap-2 rounded-2xl px-5 py-3 font-display font-bold text-sm cursor-pointer"
                >
                  Sang Trò chơi 2: Ban nhạc khoa học
                  <ArrowRight className="w-4 h-4" />
                </button>
              )}
            </div>
          </div>
        </div>
      )}

      {/* TAB 2: BAN NHẠC KHOA HỌC */}
      {activeTab === 2 && (
        <div className="space-y-5">
          <EnerSpeechCard message={bandMsg.text} tone={bandMsg.tone} />

          {/* Interactive 3D Musical Stage */}
          <div className="rounded-3xl bg-white border border-slate-200/90 p-5 sm:p-6 shadow-sm space-y-5">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <div className="flex items-center gap-2">
                <Music className="w-5 h-5 text-sky-600" />
                <h2 className="font-display font-bold text-xl text-slate-900">
                  Sân khấu Ban nhạc khoa học (Bấm để chơi & xem rung động)
                </h2>
              </div>
              <span className="text-xs font-semibold text-slate-500">
                Đã thử: {playedInstruments.length}/3 nhạc cụ
              </span>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
              {/* DRUM */}
              <button
                type="button"
                onClick={() => handlePlayInstrument('drum')}
                className={`rounded-3xl border-2 p-5 text-center transition-all cursor-pointer flex flex-col items-center gap-3 ${
                  vibratingInst === 'drum'
                    ? 'bg-sky-50 border-sky-500 shadow-md'
                    : 'bg-slate-50 border-slate-200 hover:border-sky-400 hover:bg-white'
                }`}
              >
                <div className={vibratingInst === 'drum' ? 'animate-vibrate' : ''}>
                  <svg width="110" height="96" viewBox="0 0 110 96" fill="none">
                    <ellipse cx="55" cy="70" rx="40" ry="15" fill="#B91C1C" />
                    <rect x="15" y="34" width="80" height="36" fill="#DC2626" />
                    <path d="M22 36L38 68L55 36L72 68L88 36" stroke="#FDE047" strokeWidth="3" />
                    <ellipse cx="55" cy="34" rx="40" ry="15" fill="#FEF3C7" stroke="#991B1B" strokeWidth="3" />
                    <line x1="20" y1="10" x2="52" y2="30" stroke="#78350F" strokeWidth="4" strokeLinecap="round" />
                    <circle cx="53" cy="31" r="5" fill="#F59E0B" />
                  </svg>
                </div>
                <div>
                  <h3 className="font-display font-bold text-lg text-slate-900">Chiếc Trống</h3>
                  <p className="text-xs text-slate-600 mt-0.5">Gõ lên mặt trống → Mặt trống rung động</p>
                </div>
                <span className="inline-flex items-center gap-1 text-xs font-bold text-sky-700">
                  <Volume2 className="w-4 h-4" />
                  Bấm để gõ trống
                </span>
              </button>

              {/* GUITAR */}
              <button
                type="button"
                onClick={() => handlePlayInstrument('guitar')}
                className={`rounded-3xl border-2 p-5 text-center transition-all cursor-pointer flex flex-col items-center gap-3 ${
                  vibratingInst === 'guitar'
                    ? 'bg-sky-50 border-sky-500 shadow-md'
                    : 'bg-slate-50 border-slate-200 hover:border-sky-400 hover:bg-white'
                }`}
              >
                <div className={vibratingInst === 'guitar' ? 'animate-vibrate' : ''}>
                  <svg width="110" height="96" viewBox="0 0 110 96" fill="none">
                    <rect x="49" y="6" width="12" height="44" rx="3" fill="#78350F" />
                    <rect x="46" y="4" width="18" height="12" rx="3" fill="#451A03" />
                    <circle cx="55" cy="64" r="24" fill="#D97706" stroke="#92400E" strokeWidth="3" />
                    <circle cx="55" cy="54" r="10" fill="#451A03" />
                    <line x1="52" y1="14" x2="52" y2="80" stroke="#FEF3C7" strokeWidth="1.5" />
                    <line x1="55" y1="14" x2="55" y2="80" stroke="#FEF3C7" strokeWidth="1.5" />
                    <line x1="58" y1="14" x2="58" y2="80" stroke="#FEF3C7" strokeWidth="1.5" />
                  </svg>
                </div>
                <div>
                  <h3 className="font-display font-bold text-lg text-slate-900">Đàn Ghi-ta</h3>
                  <p className="text-xs text-slate-600 mt-0.5">Gảy dây đàn → Dây đàn rung động</p>
                </div>
                <span className="inline-flex items-center gap-1 text-xs font-bold text-sky-700">
                  <Volume2 className="w-4 h-4" />
                  Bấm để gảy đàn
                </span>
              </button>

              {/* BELL */}
              <button
                type="button"
                onClick={() => handlePlayInstrument('bell')}
                className={`rounded-3xl border-2 p-5 text-center transition-all cursor-pointer flex flex-col items-center gap-3 ${
                  vibratingInst === 'bell'
                    ? 'bg-sky-50 border-sky-500 shadow-md'
                    : 'bg-slate-50 border-slate-200 hover:border-sky-400 hover:bg-white'
                }`}
              >
                <div className={vibratingInst === 'bell' ? 'animate-vibrate' : ''}>
                  <svg width="110" height="96" viewBox="0 0 110 96" fill="none">
                    <circle cx="55" cy="18" r="7" stroke="#B45309" strokeWidth="4" />
                    <path d="M32 68C32 40 38 24 55 24C72 24 78 40 78 68L86 76H24L32 68Z" fill="#F59E0B" stroke="#B45309" strokeWidth="3" />
                    <circle cx="55" cy="80" r="8" fill="#92400E" />
                  </svg>
                </div>
                <div>
                  <h3 className="font-display font-bold text-lg text-slate-900">Chiếc Chuông</h3>
                  <p className="text-xs text-slate-600 mt-0.5">Lắc chuông → Thành chuông rung động</p>
                </div>
                <span className="inline-flex items-center gap-1 text-xs font-bold text-sky-700">
                  <Bell className="w-4 h-4" />
                  Bấm để rung chuông
                </span>
              </button>
            </div>

            {/* Live Sound Wave Visualizer Bar */}
            <div className="rounded-2xl bg-slate-900 px-5 py-4 flex items-center justify-between gap-4 text-white">
              <span className="text-xs font-bold text-sky-300 shrink-0">
                Máy đo rung động âm thanh
              </span>
              <div className="flex-1 flex items-center justify-center gap-1.5 h-8">
                {Array.from({ length: 18 }).map((_, i) => {
                  const activeHeight = vibratingInst
                    ? 10 + Math.abs(Math.sin(i * 0.9 + (vibratingInst === 'drum' ? 0 : vibratingInst === 'guitar' ? 2 : 4))) * 22
                    : 4;
                  return (
                    <span
                      key={i}
                      className="w-1.5 rounded-full bg-sky-400 transition-all duration-150"
                      style={{ height: `${activeHeight}px` }}
                    />
                  );
                })}
              </div>
              <span className="text-xs font-mono-num text-slate-300 shrink-0">
                {vibratingInst ? 'ĐANG RUNG ĐỘNG' : 'YÊN LẶNG'}
              </span>
            </div>
          </div>

          {/* 3 Reinforcement Questions */}
          <div className="rounded-3xl bg-white border border-slate-200/90 p-5 sm:p-6 shadow-sm space-y-5">
            <h3 className="font-display font-bold text-xl text-slate-900">
              Câu hỏi củng cố kiến thức Âm thanh
            </h3>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
              {BAND_QUESTIONS.map((q) => {
                const isDone = Boolean(bandAnswers[q.id]);
                return (
                  <div
                    key={q.id}
                    className={`rounded-2xl border p-4 space-y-3 ${
                      isDone ? 'bg-emerald-50/60 border-emerald-300' : 'bg-slate-50 border-slate-200'
                    }`}
                  >
                    <h4 className="font-display font-bold text-sm text-slate-900 leading-snug">
                      {q.question}
                    </h4>
                    <div className="space-y-2">
                      {q.options.map((opt) => {
                        const isRightChosen = isDone && opt.id === q.correct;
                        return (
                          <button
                            key={opt.id}
                            type="button"
                            onClick={() => handleBandQuestionAnswer(q.id, opt.id)}
                            className={`w-full rounded-xl border p-3 text-left text-xs sm:text-sm font-medium transition-all cursor-pointer ${
                              isRightChosen
                                ? 'bg-emerald-600 border-emerald-700 text-white font-bold'
                                : 'bg-white border-slate-200 text-slate-700 hover:border-sky-400'
                            }`}
                          >
                            {opt.text}
                          </button>
                        );
                      })}
                    </div>
                  </div>
                );
              })}
            </div>

            {crystalUnlocked && (
              <div className="rounded-2xl bg-sky-50 border border-sky-300 p-4 flex flex-wrap items-center justify-between gap-4">
                <div className="flex items-center gap-2 text-sky-950 font-display font-bold">
                  <Sparkles className="w-5 h-5 text-sky-600" />
                  Chúc mừng! Em đã khôi phục Viên pha lê Âm thanh!
                </div>
                <button
                  type="button"
                  onClick={() => {
                    soundEngine.playClick();
                    onNavigate('heat');
                  }}
                  className="btn-3d btn-3d-heat inline-flex items-center gap-2 rounded-xl px-5 py-2.5 font-display font-bold text-sm cursor-pointer"
                >
                  Tiếp tục: Phòng thí nghiệm Nhiệt
                  <ArrowRight className="w-4 h-4" />
                </button>
              </div>
            )}
          </div>
        </div>
      )}
    </div>
  );
};
