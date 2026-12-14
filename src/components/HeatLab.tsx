import React, { useEffect, useState } from 'react';
import {
  AlertTriangle,
  ArrowLeft,
  ArrowRight,
  CheckCircle2,
  Flame,
  Play,
  RotateCcw,
  Sparkles,
  Thermometer,
} from 'lucide-react';
import {
  ASSETS,
  CLASSIFY_OBJECTS,
  getRandomEncourage,
  getRandomPraise,
  SortableObjectItem,
} from '../data/curriculum';
import { AppProgressState, ScreenId } from '../store/useAppState';
import { soundEngine } from '../utils/audio';
import {
  ConfettiBurst,
  EnerSpeechCard,
  EnergyCrystalSvg,
  ObjectIllustrationSvg,
  SafeImage,
} from './VisualAssets';

interface HeatLabProps {
  state: AppProgressState;
  onCompleteTask: (task: 'heatClassify' | 'heatMeltingRace') => void;
  onNavigate: (screen: ScreenId) => void;
}

const HEAT_CONCLUSIONS = [
  {
    id: 'c1',
    question: '1. Nước đá trong cốc nào tan nhanh hơn?',
    options: [
      { id: 'al', text: 'Nước đá trong cốc nhôm tan nhanh hơn.' },
      { id: 'pl', text: 'Nước đá trong cốc nhựa tan nhanh hơn.' },
      { id: 'eq', text: 'Hai cốc tan nhanh bằng nhau.' },
    ],
    correct: 'al',
  },
  {
    id: 'c2',
    question: '2. Vật liệu nào dẫn nhiệt tốt hơn?',
    options: [
      { id: 'pl', text: 'Nhựa dẫn nhiệt tốt hơn nhôm.' },
      { id: 'al', text: 'Nhôm dẫn nhiệt tốt hơn nhựa.' },
    ],
    correct: 'al',
  },
  {
    id: 'c3',
    question: '3. Qua thí nghiệm, em rút ra kết luận gì?',
    options: [
      { id: 'ok', text: 'Nhôm dẫn nhiệt tốt hơn nhựa nên truyền nhiệt từ nước nóng vào nước đá nhanh hơn.' },
      { id: 'no', text: 'Mọi vật liệu đều dẫn nhiệt giống hệt nhau.' },
    ],
    correct: 'ok',
  },
];

export const HeatLab: React.FC<HeatLabProps> = ({
  state,
  onCompleteTask,
  onNavigate,
}) => {
  const [activeTab, setActiveTab] = useState<1 | 2>(1);
  const [showConfetti, setShowConfetti] = useState(false);

  // --- GAME 1: CLASSIFY HEAT CONDUCTORS ---
  const [placedHeat, setPlacedHeat] = useState<Record<string, 'good' | 'poor'>>(() =>
    state.tasks.heatClassify
      ? Object.fromEntries(CLASSIFY_OBJECTS.map((o) => [o.id, o.heatGroup]))
      : {}
  );
  const [selectedObjId, setSelectedObjId] = useState<SortableObjectItem['id'] | null>(null);
  const [classifyMsg, setClassifyMsg] = useState<{ tone: 'default' | 'success' | 'hint'; text: string }>({
    tone: 'default',
    text: 'Kéo thả (hoặc chạm chọn vật) để phân loại 4 đồ vật thành Vật dẫn nhiệt tốt và Vật dẫn nhiệt kém nhé!',
  });

  // --- GAME 2: VIRTUAL MELTING ICE RACE (5 STEPS) ---
  // step 0: empty basin, 1: cups placed, 2: equal ice added, 3: hot water poured, 4: racing, 5: finished
  const [expStep, setExpStep] = useState<number>(state.tasks.heatMeltingRace ? 5 : 0);
  const [elapsedSec, setElapsedSec] = useState<number>(state.tasks.heatMeltingRace ? 60 : 0);
  const [alMelt, setAlMelt] = useState<number>(state.tasks.heatMeltingRace ? 100 : 0);
  const [plMelt, setPlMelt] = useState<number>(state.tasks.heatMeltingRace ? 38 : 0);
  const [conclusionAnswers, setConclusionAnswers] = useState<Record<string, boolean>>((): Record<string, boolean> =>
    state.tasks.heatMeltingRace ? { c1: true, c2: true, c3: true } : {}
  );
  const [expMsg, setExpMsg] = useState<{ tone: 'default' | 'success' | 'hint'; text: string }>({
    tone: 'default',
    text: 'Hãy lần lượt thực hiện từng bước của thí nghiệm ảo “Cuộc đua tan chảy” để so sánh tính dẫn nhiệt của nhôm và nhựa!',
  });

  const crystalUnlocked = state.tasks.heatClassify && state.tasks.heatMeltingRace;

  const triggerCrystalCheck = (justCompleted: 'heatClassify' | 'heatMeltingRace') => {
    onCompleteTask(justCompleted);
    const nextClassify = justCompleted === 'heatClassify' || state.tasks.heatClassify;
    const nextRace = justCompleted === 'heatMeltingRace' || state.tasks.heatMeltingRace;
    if (nextClassify && nextRace) {
      soundEngine.playCrystalFanfare();
      setShowConfetti(true);
      window.setTimeout(() => setShowConfetti(false), 4800);
    } else {
      soundEngine.playSuccess();
    }
  };

  // Run melting race simulation loop when expStep === 4
  useEffect(() => {
    if (expStep !== 4) return;
    const timer = window.setInterval(() => {
      setElapsedSec((prev) => {
        const nextSec = prev + 1;
        // Aluminum melts ~2.6x faster than plastic
        const nextAl = Math.min(100, Math.round((nextSec / 40) * 100));
        const nextPl = Math.min(100, Math.round((nextSec / 105) * 100));
        setAlMelt(nextAl);
        setPlMelt(nextPl);

        if (nextAl >= 100) {
          window.clearInterval(timer);
          setExpStep(5);
          soundEngine.playSuccess();
          setExpMsg({
            tone: 'success',
            text: 'Quan sát kìa! Nước đá trong CỐC NHÔM đã tan hoàn toàn (100%) trong khi cốc nhựa mới tan khoảng 38%! Hãy trả lời 3 câu hỏi rút ra kết luận nhé.',
          });
        }
        return nextSec;
      });
    }, 115);

    return () => window.clearInterval(timer);
  }, [expStep]);

  const handleDropHeat = (objId: SortableObjectItem['id'], targetGroup: 'good' | 'poor') => {
    const obj = CLASSIFY_OBJECTS.find((o) => o.id === objId);
    if (!obj) return;
    if (obj.heatGroup === targetGroup) {
      const next = { ...placedHeat, [objId]: targetGroup };
      setPlacedHeat(next);
      setSelectedObjId(null);
      if (Object.keys(next).length === CLASSIFY_OBJECTS.length) {
        triggerCrystalCheck('heatClassify');
        setClassifyMsg({
          tone: 'success',
          text: `${getRandomPraise()} Em đã phân loại chính xác! Chỉ có xoong nhôm (kim loại) là vật dẫn nhiệt tốt.`,
        });
      } else {
        soundEngine.playSuccess();
        setClassifyMsg({
          tone: 'success',
          text: `${getRandomPraise()} ${obj.heatExplain}`,
        });
      }
    } else {
      soundEngine.playGentleHint();
      setClassifyMsg({
        tone: 'hint',
        text: `${getRandomEncourage()} Gợi ý: Kim loại như nhôm, đồng, sắt dẫn nhiệt tốt; còn gỗ, thủy tinh, giấy dẫn nhiệt kém nhé!`,
      });
    }
  };

  const handleExperimentAction = (stepToRun: number) => {
    soundEngine.playClick();
    if (stepToRun === 1) {
      setExpStep(1);
      setExpMsg({
        tone: 'default',
        text: 'Bước 1 xong! Em đã đặt cốc nhôm và cốc nhựa vào chậu thí nghiệm. Tiếp theo hãy cho nước đá bằng nhau vào hai cốc.',
      });
    } else if (stepToRun === 2) {
      setExpStep(2);
      setExpMsg({
        tone: 'default',
        text: 'Bước 2 xong! Mỗi cốc đều có lượng nước đá bằng nhau (3 viên). Tiếp theo hãy rót nước nóng từ phích vào chậu nhé!',
      });
    } else if (stepToRun === 3) {
      setExpStep(3);
      setExpMsg({
        tone: 'default',
        text: 'Bước 3 xong! Nước nóng (75°C) bao quanh đều cả hai cốc. Bấm nút “Bắt đầu thí nghiệm” để xem cuộc đua tan chảy!',
      });
    } else if (stepToRun === 4) {
      setElapsedSec(0);
      setAlMelt(0);
      setPlMelt(0);
      setExpStep(4);
      setExpMsg({
        tone: 'default',
        text: 'Thí nghiệm đang diễn ra... Hãy quan sát mũi tên truyền nhiệt và tốc độ tan chảy của đá trong hai cốc!',
      });
    }
  };

  const resetExperiment = () => {
    soundEngine.playClick();
    setExpStep(0);
    setElapsedSec(0);
    setAlMelt(0);
    setPlMelt(0);
    setExpMsg({
      tone: 'default',
      text: 'Đã dọn sạch bàn thí nghiệm! Em hãy bắt đầu lại từ Bước 1 nhé.',
    });
  };

  const handleConclusionAnswer = (qId: string, chosenId: string) => {
    const q = HEAT_CONCLUSIONS.find((item) => item.id === qId);
    if (!q) return;
    if (chosenId === q.correct) {
      const next = { ...conclusionAnswers, [qId]: true };
      setConclusionAnswers(next);
      if (Object.keys(next).length === HEAT_CONCLUSIONS.length) {
        triggerCrystalCheck('heatMeltingRace');
        setExpMsg({
          tone: 'success',
          text: `${getRandomPraise()} Kết luận chính xác: Nhôm dẫn nhiệt tốt hơn nhựa!`,
        });
      } else {
        soundEngine.playSuccess();
        setExpMsg({ tone: 'success', text: getRandomPraise() });
      }
    } else {
      soundEngine.playGentleHint();
      setExpMsg({
        tone: 'hint',
        text: `${getRandomEncourage()} Em hãy nhìn lại mức nước đá đã tan ở cốc nhôm (100%) so với cốc nhựa (38%) nhé!`,
      });
    }
  };

  // Scale ice cubes visually by remaining %
  const alIceScale = Math.max(0, 1 - alMelt / 100);
  const plIceScale = Math.max(0, 1 - plMelt / 100);

  return (
    <div className="space-y-6 pb-12">
      <ConfettiBurst active={showConfetti} />

      {/* World Banner Header */}
      <div className="rounded-3xl bg-white border border-orange-200 overflow-hidden shadow-sm">
        <div className="grid grid-cols-1 md:grid-cols-12 items-stretch">
          <div className="md:col-span-8 p-6 flex flex-col justify-between gap-4">
            <div className="space-y-1.5">
              <div className="flex flex-wrap items-center gap-2 text-xs font-semibold text-orange-800">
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
                <span>Thử thách 3 · Chủ đề Nhiệt</span>
              </div>
              <h1 className="font-display font-extrabold text-2xl sm:text-3xl text-slate-900">
                Phòng thí nghiệm Nhiệt
              </h1>
              <p className="text-sm text-slate-600">
                Phân loại vật dẫn nhiệt tốt – kém và tự tay thực hiện thí nghiệm ảo “Cuộc đua tan chảy”.
              </p>
            </div>

            <div className="flex flex-wrap gap-2">
              {[
                { id: 1 as const, label: '1. Nhà khoa học phân loại', done: state.tasks.heatClassify },
                { id: 2 as const, label: '2. Thí nghiệm: Cuộc đua tan chảy', done: state.tasks.heatMeltingRace },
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
                      ? 'bg-orange-600 border-orange-700 text-white shadow-sm'
                      : 'bg-orange-50 border-orange-200 text-slate-700 hover:bg-orange-100'
                  }`}
                >
                  {t.done && <CheckCircle2 className="w-4 h-4 text-emerald-300" />}
                  {t.label}
                </button>
              ))}
            </div>
          </div>

          <div className="md:col-span-4 relative min-h-[160px] bg-orange-950 flex items-center justify-center p-5">
            <SafeImage
              src={ASSETS.heatLab}
              alt="Phòng thí nghiệm Nhiệt"
              className="absolute inset-0 w-full h-full object-cover opacity-55"
              fallbackTitle="Phòng thí nghiệm Nhiệt"
            />
            <div className="relative z-10 flex flex-col items-center text-center text-white">
              <EnergyCrystalSvg
                topic="heat"
                restored={crystalUnlocked}
                size={66}
                className={crystalUnlocked ? 'animate-float' : 'opacity-80'}
              />
              <span className="font-display font-bold text-sm mt-1">
                {crystalUnlocked ? 'Đã nhận Pha lê Nhiệt!' : 'Pha lê Nhiệt đang chờ'}
              </span>
            </div>
          </div>
        </div>
      </div>

      {/* TAB 1: NHÀ KHOA HỌC PHÂN LOẠI */}
      {activeTab === 1 && (
        <div className="space-y-5">
          <EnerSpeechCard message={classifyMsg.text} tone={classifyMsg.tone} />

          <div className="rounded-3xl bg-white border border-slate-200/90 p-5 sm:p-6 shadow-sm space-y-6">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <div>
                <h2 className="font-display font-bold text-xl text-slate-900">
                  Trò chơi 1: Nhà khoa học phân loại
                </h2>
                <p className="text-sm text-slate-600">
                  Cùng 4 đồ vật quen thuộc, lần này em hãy phân loại theo khả năng DẪN NHIỆT nhé!
                </p>
              </div>
              <button
                type="button"
                onClick={() => {
                  soundEngine.playClick();
                  setPlacedHeat({});
                  setSelectedObjId(null);
                }}
                className="inline-flex items-center gap-1.5 text-xs font-bold text-slate-600 hover:text-slate-900 px-3 py-1.5 rounded-xl border border-slate-200 cursor-pointer whitespace-nowrap shrink-0"
              >
                <RotateCcw className="w-3.5 h-3.5" />
                Xếp lại
              </button>
            </div>

            <div className="grid grid-cols-2 sm:grid-cols-4 gap-3.5">
              {CLASSIFY_OBJECTS.map((item) => {
                const isPlaced = Boolean(placedHeat[item.id]);
                const isSelected = selectedObjId === item.id;
                return (
                  <button
                    key={item.id}
                    type="button"
                    disabled={isPlaced}
                    draggable={!isPlaced}
                    onDragStart={(e) => {
                      e.dataTransfer.setData('text/plain', item.id);
                      setSelectedObjId(item.id);
                    }}
                    onClick={() => {
                      if (isPlaced) return;
                      soundEngine.playClick();
                      setSelectedObjId(isSelected ? null : item.id);
                    }}
                    className={`rounded-2xl border-2 p-4 flex flex-col items-center text-center transition-all ${
                      isPlaced
                        ? 'bg-slate-50 border-slate-200 opacity-45 cursor-default'
                        : isSelected
                        ? 'bg-orange-50 border-orange-500 shadow-md -translate-y-1 cursor-pointer'
                        : 'bg-white border-slate-200 hover:border-orange-400 hover:shadow-sm cursor-grab'
                    }`}
                  >
                    <ObjectIllustrationSvg id={item.id} size={70} />
                    <span className="font-display font-bold text-sm text-slate-900 mt-2">
                      {item.name}
                    </span>
                    <span className="text-xs text-slate-500 mt-0.5">{item.shortDesc}</span>
                  </button>
                );
              })}
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
              {[
                {
                  group: 'good' as const,
                  title: 'Vật dẫn nhiệt tốt',
                  hint: 'Truyền nhiệt nhanh (thường là kim loại như nhôm, đồng, sắt)',
                  accent: 'border-orange-400 bg-orange-50/70',
                },
                {
                  group: 'poor' as const,
                  title: 'Vật dẫn nhiệt kém',
                  hint: 'Truyền nhiệt chậm (như gỗ, nhựa, giấy, thủy tinh, vải)',
                  accent: 'border-sky-400 bg-sky-50/60',
                },
              ].map((bin) => {
                const itemsInBin = CLASSIFY_OBJECTS.filter((o) => placedHeat[o.id] === bin.group);
                return (
                  <div
                    key={bin.group}
                    onDragOver={(e) => e.preventDefault()}
                    onDrop={(e) => {
                      e.preventDefault();
                      const id = e.dataTransfer.getData('text/plain') as SortableObjectItem['id'];
                      if (id && !placedHeat[id]) handleDropHeat(id, bin.group);
                    }}
                    onClick={() => {
                      if (selectedObjId && !placedHeat[selectedObjId]) {
                        handleDropHeat(selectedObjId, bin.group);
                      }
                    }}
                    className={`rounded-2xl border-2 border-dashed p-5 min-h-[180px] transition-all ${bin.accent} ${
                      selectedObjId ? 'ring-2 ring-orange-400 cursor-pointer' : ''
                    }`}
                  >
                    <h3 className="font-display font-bold text-lg text-slate-900">{bin.title}</h3>
                    <p className="text-xs text-slate-600 mt-0.5 mb-4">{bin.hint}</p>

                    {itemsInBin.length === 0 ? (
                      <div className="rounded-xl bg-white/70 border border-slate-200/80 py-6 text-center text-xs font-semibold text-slate-500">
                        {selectedObjId ? 'Chạm vào đây để thả vật đã chọn' : 'Kéo đồ vật thả vào nhóm này'}
                      </div>
                    ) : (
                      <div className="flex flex-wrap gap-2.5">
                        {itemsInBin.map((obj) => (
                          <div
                            key={obj.id}
                            className="inline-flex items-center gap-2 rounded-xl bg-white border border-emerald-300 px-3 py-2 shadow-xs"
                          >
                            <ObjectIllustrationSvg id={obj.id} size={34} />
                            <span className="text-sm font-bold text-emerald-900">{obj.name}</span>
                            <CheckCircle2 className="w-4 h-4 text-emerald-600" />
                          </div>
                        ))}
                      </div>
                    )}
                  </div>
                );
              })}
            </div>

            {state.tasks.heatClassify && (
              <div className="flex justify-end">
                <button
                  type="button"
                  onClick={() => {
                    soundEngine.playClick();
                    setActiveTab(2);
                  }}
                  className="btn-3d btn-3d-heat inline-flex items-center gap-2 rounded-2xl px-6 py-3 font-display font-bold text-sm cursor-pointer"
                >
                  Sang Thí nghiệm ảo: Cuộc đua tan chảy
                  <ArrowRight className="w-4 h-4" />
                </button>
              </div>
            )}
          </div>
        </div>
      )}

      {/* TAB 2: THÍ NGHIỆM ẢO CUỘC ĐUA TAN CHẢY */}
      {activeTab === 2 && (
        <div className="space-y-5">
          <EnerSpeechCard message={expMsg.text} tone={expMsg.tone} />

          {/* Safety Warning Banner */}
          <div className="rounded-2xl bg-amber-50 border border-amber-300 px-5 py-3.5 flex items-start gap-3">
            <AlertTriangle className="w-5 h-5 text-amber-700 shrink-0 mt-0.5" />
            <p className="text-sm text-amber-950 leading-relaxed">
              <strong>Lưu ý an toàn:</strong> Khi thực hiện thí nghiệm thật với nước nóng, học sinh cần có sự hướng dẫn và giám sát của giáo viên hoặc người lớn.
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
            {/* LEFT: Interactive Virtual Lab Bench SVG */}
            <div className="lg:col-span-7 rounded-3xl bg-white border border-slate-200/90 p-5 shadow-sm space-y-4">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <div className="flex items-center gap-2">
                  <Thermometer className="w-5 h-5 text-orange-600" />
                  <h2 className="font-display font-bold text-lg text-slate-900">
                    Bàn thí nghiệm ảo: Cốc nhôm vs. Cốc nhựa
                  </h2>
                </div>
                <div className="flex items-center gap-3">
                  <span className="font-mono-num text-sm font-bold text-orange-800">
                    Thời gian: {elapsedSec} giây
                  </span>
                  <button
                    type="button"
                    onClick={resetExperiment}
                    className="inline-flex items-center gap-1 text-xs font-bold text-slate-600 hover:text-slate-900 px-2.5 py-1.5 rounded-lg border border-slate-200 cursor-pointer"
                  >
                    <RotateCcw className="w-3.5 h-3.5" />
                    Làm lại
                  </button>
                </div>
              </div>

              {/* Lab Bench SVG */}
              <div className="rounded-2xl overflow-hidden border border-orange-200 bg-gradient-to-b from-orange-50 to-amber-50">
                <svg viewBox="0 0 580 310" className="w-full h-auto block" role="img" aria-label="Thí nghiệm cốc nhôm và cốc nhựa trong chậu nước nóng">
                  {/* Lab Table */}
                  <rect x="0" y="255" width="580" height="55" fill="#D97706" opacity="0.22" />
                  <line x1="0" y1="255" x2="580" y2="255" stroke="#B45309" strokeWidth="3" />

                  {/* Thermos Flask on the Right */}
                  <g transform={expStep === 3 ? 'translate(462, 65) rotate(-26)' : 'translate(485, 118)'}>
                    <rect x="0" y="24" width="52" height="110" rx="10" fill="#DC2626" stroke="#991B1B" strokeWidth="2.5" />
                    <rect x="8" y="8" width="36" height="20" rx="5" fill="#E2E8F0" stroke="#94A3B8" strokeWidth="2" />
                    <path d="M52 44H64C68 44 70 48 70 52V92C70 96 68 100 64 100H52" fill="none" stroke="#991B1B" strokeWidth="5" />
                    <text x="26" y="85" textAnchor="middle" fontSize="10" fontWeight="800" fill="#FFFFFF">
                      PHÍCH
                    </text>
                    <text x="26" y="99" textAnchor="middle" fontSize="9" fontWeight="700" fill="#FEE2E2">
                      75°C
                    </text>
                  </g>

                  {/* Basin (Chậu thí nghiệm) */}
                  <path d="M58 148 L82 254 L418 254 L442 148 Z" fill="#E0F2FE" fillOpacity="0.45" stroke="#0284C7" strokeWidth="4" strokeLinejoin="round" />

                  {/* Hot Water inside Basin (Step >= 3) */}
                  {expStep >= 3 && (
                    <g>
                      <path d="M68 184 L84 252 L416 252 L432 184 Z" fill="#FB923C" fillOpacity="0.52" />
                      {/* Gentle steam lines */}
                      <path d="M115 170 Q110 154 118 140" stroke="#EA580C" strokeWidth="2.5" fill="none" className="animate-steam" />
                      <path d="M250 168 Q258 150 248 134" stroke="#EA580C" strokeWidth="2.5" fill="none" className="animate-steam" />
                      <path d="M385 170 Q392 152 382 138" stroke="#EA580C" strokeWidth="2.5" fill="none" className="animate-steam" />
                      <text x="250" y="244" textAnchor="middle" fontSize="11" fontWeight="800" fill="#9A3412">
                        NƯỚC NÓNG (75°C) TRONG CHẬU
                      </text>
                    </g>
                  )}

                  {/* ALUMINUM CUP (Left inside basin when Step >= 1) */}
                  <g transform={expStep >= 1 ? 'translate(120, 126)' : 'translate(22, 42) scale(0.75)'}>
                    {/* Cup body */}
                    <path d="M8 0 H102 L94 108 H16 Z" fill="url(#alGrad)" stroke="#64748B" strokeWidth="3" />
                    <defs>
                      <linearGradient id="alGrad" x1="0" y1="0" x2="1" y2="0">
                        <stop offset="0%" stopColor="#94A3B8" />
                        <stop offset="45%" stopColor="#F8FAFC" />
                        <stop offset="100%" stopColor="#94A3B8" />
                      </linearGradient>
                    </defs>
                    {/* Melted water rising inside aluminum cup */}
                    {expStep >= 2 && alMelt > 0 && (
                      <path
                        d={`M${16 - alMelt * 0.04} ${106 - alMelt * 0.42} H${94 + alMelt * 0.04} L93 106 H17 Z`}
                        fill="#38BDF8"
                        fillOpacity="0.65"
                      />
                    )}
                    {/* Ice Cubes inside Aluminum Cup */}
                    {expStep >= 2 && alIceScale > 0.04 && (
                      <g transform={`translate(55, ${92 - alIceScale * 14}) scale(${alIceScale.toFixed(2)})`}>
                        <rect x="-26" y="-12" width="24" height="22" rx="4" fill="#E0F2FE" stroke="#0284C7" strokeWidth="2" />
                        <rect x="2" y="-14" width="24" height="22" rx="4" fill="#BAE6FD" stroke="#0284C7" strokeWidth="2" />
                        <rect x="-12" y="-32" width="24" height="22" rx="4" fill="#F0F9FF" stroke="#0284C7" strokeWidth="2" />
                      </g>
                    )}
                    {/* Fast heat conduction arrows */}
                    {expStep >= 4 && (
                      <g fill="#DC2626">
                        <polygon points="-14,72 4,72 0,66 10,75 0,84 4,78 -14,78" />
                        <polygon points="124,72 106,72 110,66 100,75 110,84 106,78 124,78" />
                      </g>
                    )}
                    <text x="55" y="-10" textAnchor="middle" fontSize="13" fontWeight="800" fill="#1E293B">
                      CỐC NHÔM
                    </text>
                  </g>

                  {/* PLASTIC CUP (Right inside basin when Step >= 1) */}
                  <g transform={expStep >= 1 ? 'translate(274, 126)' : 'translate(130, 42) scale(0.75)'}>
                    <path d="M8 0 H102 L94 108 H16 Z" fill="#60A5FA" fillOpacity="0.88" stroke="#1D4ED8" strokeWidth="3" />
                    {/* Melted water inside plastic cup */}
                    {expStep >= 2 && plMelt > 0 && (
                      <path
                        d={`M${16 - plMelt * 0.04} ${106 - plMelt * 0.42} H${94 + plMelt * 0.04} L93 106 H17 Z`}
                        fill="#BAE6FD"
                        fillOpacity="0.72"
                      />
                    )}
                    {/* Ice Cubes inside Plastic Cup */}
                    {expStep >= 2 && plIceScale > 0.04 && (
                      <g transform={`translate(55, ${92 - plIceScale * 14}) scale(${plIceScale.toFixed(2)})`}>
                        <rect x="-26" y="-12" width="24" height="22" rx="4" fill="#E0F2FE" stroke="#0284C7" strokeWidth="2" />
                        <rect x="2" y="-14" width="24" height="22" rx="4" fill="#BAE6FD" stroke="#0284C7" strokeWidth="2" />
                        <rect x="-12" y="-32" width="24" height="22" rx="4" fill="#F0F9FF" stroke="#0284C7" strokeWidth="2" />
                      </g>
                    )}
                    {/* Slow heat conduction indicator */}
                    {expStep >= 4 && (
                      <text x="55" y="128" textAnchor="middle" fontSize="10" fontWeight="700" fill="#1E3A8A">
                        Truyền nhiệt chậm
                      </text>
                    )}
                    <text x="55" y="-10" textAnchor="middle" fontSize="13" fontWeight="800" fill="#1D4ED8">
                      CỐC NHỰA
                    </text>
                  </g>
                </svg>
              </div>

              {/* Live Melting Progress Meters */}
              <div className="grid grid-cols-2 gap-4">
                <div className="rounded-2xl bg-slate-50 border border-slate-200 p-3.5 space-y-1.5">
                  <div className="flex items-center justify-between text-xs font-bold">
                    <span className="text-slate-800">Cốc nhôm (đá đã tan)</span>
                    <span className="font-mono-num text-orange-700">{alMelt}%</span>
                  </div>
                  <div className="h-2.5 rounded-full bg-slate-200 overflow-hidden">
                    <div
                      className="h-full bg-orange-500 transition-all duration-150"
                      style={{ width: `${alMelt}%` }}
                    />
                  </div>
                </div>
                <div className="rounded-2xl bg-slate-50 border border-slate-200 p-3.5 space-y-1.5">
                  <div className="flex items-center justify-between text-xs font-bold">
                    <span className="text-slate-800">Cốc nhựa (đá đã tan)</span>
                    <span className="font-mono-num text-sky-700">{plMelt}%</span>
                  </div>
                  <div className="h-2.5 rounded-full bg-slate-200 overflow-hidden">
                    <div
                      className="h-full bg-sky-500 transition-all duration-150"
                      style={{ width: `${plMelt}%` }}
                    />
                  </div>
                </div>
              </div>
            </div>

            {/* RIGHT: 5-Step Experiment Controls & Conclusions */}
            <div className="lg:col-span-5 rounded-3xl bg-white border border-slate-200/90 p-5 sm:p-6 shadow-sm space-y-5">
              <div className="space-y-3">
                <div className="flex items-center gap-2">
                  <Flame className="w-5 h-5 text-orange-600" />
                  <h3 className="font-display font-bold text-lg text-slate-900">
                    Các bước tiến hành thí nghiệm
                  </h3>
                </div>

                <div className="space-y-2">
                  {[
                    { step: 1, label: 'Bước 1: Đặt cốc nhôm và cốc nhựa vào chậu' },
                    { step: 2, label: 'Bước 2: Cho lượng nước đá bằng nhau vào hai cốc' },
                    { step: 3, label: 'Bước 3: Rót nước nóng vào chậu ngang mức hai cốc' },
                    { step: 4, label: 'Bước 4: Bấm “Bắt đầu thí nghiệm” và quan sát' },
                  ].map((item) => {
                    const isDone = expStep >= item.step;
                    const isNext = expStep === item.step - 1;
                    return (
                      <button
                        key={item.step}
                        type="button"
                        disabled={!isNext}
                        onClick={() => handleExperimentAction(item.step)}
                        className={`w-full rounded-2xl px-4 py-3 text-left text-sm font-bold border transition-all flex items-center justify-between gap-2 ${
                          isDone
                            ? 'bg-emerald-50 border-emerald-300 text-emerald-900'
                            : isNext
                            ? 'btn-3d btn-3d-heat border-transparent cursor-pointer'
                            : 'bg-slate-50 border-slate-200 text-slate-400 cursor-not-allowed'
                        }`}
                      >
                        <span className="leading-snug">{item.label}</span>
                        {isDone ? (
                          <CheckCircle2 className="w-5 h-5 text-emerald-600 shrink-0" />
                        ) : isNext && item.step === 4 ? (
                          <Play className="w-4 h-4 fill-current shrink-0" />
                        ) : null}
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Conclusion Questions (Unlocked once experiment finishes) */}
              {expStep >= 5 && (
                <div className="space-y-4 pt-4 border-t border-slate-200">
                  <h4 className="font-display font-bold text-base text-slate-900">
                    Bước 5: Quan sát và rút ra kết luận
                  </h4>
                  <div className="space-y-3">
                    {HEAT_CONCLUSIONS.map((q) => {
                      const isSolved = Boolean(conclusionAnswers[q.id]);
                      return (
                        <div key={q.id} className="rounded-2xl bg-slate-50 border border-slate-200 p-3.5 space-y-2">
                          <p className="text-xs sm:text-sm font-bold text-slate-900">{q.question}</p>
                          <div className="space-y-1.5">
                            {q.options.map((opt) => {
                              const pickedRight = isSolved && opt.id === q.correct;
                              return (
                                <button
                                  key={opt.id}
                                  type="button"
                                  onClick={() => handleConclusionAnswer(q.id, opt.id)}
                                  className={`w-full rounded-xl border px-3 py-2 text-left text-xs sm:text-sm font-medium transition-colors cursor-pointer ${
                                    pickedRight
                                      ? 'bg-emerald-600 border-emerald-700 text-white font-bold'
                                      : 'bg-white border-slate-200 text-slate-700 hover:border-orange-400'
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
                </div>
              )}

              {crystalUnlocked && (
                <div className="rounded-2xl bg-orange-50 border border-orange-300 p-4 space-y-3">
                  <div className="flex items-center gap-2 text-orange-950 font-display font-bold text-sm">
                    <Sparkles className="w-5 h-5 text-orange-600 shrink-0" />
                    Chúc mừng! Em đã khôi phục Viên pha lê Nhiệt!
                  </div>
                  <button
                    type="button"
                    onClick={() => {
                      soundEngine.playClick();
                      onNavigate('quiz');
                    }}
                    className="btn-3d btn-3d-emerald w-full inline-flex items-center justify-center gap-2 rounded-xl px-4 py-3 font-display font-bold text-sm cursor-pointer"
                  >
                    Tiến vào Đấu trường tri thức (12 câu)
                    <ArrowRight className="w-4 h-4" />
                  </button>
                </div>
              )}
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
