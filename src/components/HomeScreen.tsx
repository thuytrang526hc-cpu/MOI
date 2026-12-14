import React, { useEffect, useState } from 'react';
import {
  Award,
  BookOpen,
  Compass,
  HelpCircle,
  Loader2,
  MessageCircle,
  Play,
  Send,
  Sparkles,
  Volume2,
  VolumeX,
  X,
} from 'lucide-react';
import { ASSETS } from '../data/curriculum';
import { AppProgressState, calculateMetrics, ScreenId } from '../store/useAppState';
import { NarrationState, soundEngine } from '../utils/audio';
import { EnergyCrystalSvg, SafeImage } from './VisualAssets';

interface HomeScreenProps {
  state: AppProgressState;
  onNavigate: (screen: ScreenId) => void;
  onUpdateStudent: (name: string, studentClass: string) => void;
  onShareWarmup: (message: string) => void;
}

export const HomeScreen: React.FC<HomeScreenProps> = ({
  state,
  onNavigate,
  onUpdateStudent,
  onShareWarmup,
}) => {
  const [showGuide, setShowGuide] = useState(false);
  const [warmupDraft, setWarmupDraft] = useState(state.warmupAnswer);
  const [sharedFeedback, setSharedFeedback] = useState(false);
  const [narration, setNarration] = useState<NarrationState>(() => soundEngine.getNarrationState());

  useEffect(() => {
    return soundEngine.subscribeNarration(setNarration);
  }, []);

  const metrics = calculateMetrics(state);
  const enerClipId = 'home-ener-greeting';
  const isEnerLoading = narration.activeId === enerClipId && narration.status === 'loading';
  const isEnerPlaying = narration.activeId === enerClipId && narration.status === 'playing';

  const enerGreeting =
    'Xin chào các nhà khoa học nhí! Thành phố Năng Lượng đang cần sự giúp đỡ của các bạn. Hãy cùng mình khám phá những điều kỳ diệu của ánh sáng, âm thanh và nhiệt nhé!';

  const handleWarmupSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!warmupDraft.trim()) return;
    soundEngine.playSuccess();
    onShareWarmup(warmupDraft);
    setSharedFeedback(true);
    window.setTimeout(() => setSharedFeedback(false), 3000);
  };

  return (
    <div className="space-y-8 pb-12">
      {/* HERO SECTION: 2-column balanced adventure lab showcase */}
      <section className="rounded-3xl bg-white border border-slate-200/90 shadow-sm overflow-hidden">
        <div className="grid grid-cols-1 lg:grid-cols-12 items-stretch">
          {/* Left Story & Identity Column */}
          <div className="lg:col-span-7 p-6 sm:p-8 lg:p-10 flex flex-col justify-between gap-6">
            <div className="space-y-4">
              <div className="flex flex-wrap items-center gap-2 text-sm font-medium text-slate-600">
                <span className="font-semibold text-sky-700">Khoa học lớp 4</span>
                <span aria-hidden="true">·</span>
                <span>Bài 14: Ôn tập chủ đề Năng lượng</span>
                <span aria-hidden="true">·</span>
                <span>Ánh sáng – Âm thanh – Nhiệt</span>
              </div>

              <h1 className="font-display font-extrabold text-3xl sm:text-4xl lg:text-[42px] leading-[1.15] tracking-tight text-slate-900 text-balance">
                BIỆT ĐỘI NHÍ KHÁM PHÁ NĂNG LƯỢNG
              </h1>

              <p className="text-base sm:text-lg font-medium text-amber-700">
                Khám phá khoa học – Chinh phục tri thức – Tỏa sáng mỗi ngày!
              </p>

              {/* Robot ENER Welcome Bubble */}
              <div className="flex items-start gap-4 rounded-2xl bg-sky-50/90 border border-sky-200/80 p-4">
                <div className="w-16 h-16 sm:w-20 sm:h-20 rounded-2xl overflow-hidden border-2 border-white shadow-sm shrink-0 animate-float">
                  <SafeImage
                    src={ASSETS.robotEner}
                    alt="Robot Năng Lượng ENER đang vẫy tay chào"
                    className="w-full h-full object-cover"
                    fallbackTitle="ENER"
                  />
                </div>
                <div className="flex-1 min-w-0">
                  <div className="flex items-center justify-between gap-2 mb-1">
                    <span className="font-display font-bold text-sky-900">Robot Năng Lượng ENER</span>
                    <button
                      type="button"
                      onClick={() =>
                        soundEngine.speakVietnamese(enerGreeting, {
                          id: enerClipId,
                          persona: 'ener',
                        })
                      }
                      className="inline-flex items-center gap-1.5 text-xs font-semibold text-sky-700 hover:text-sky-950 px-2.5 py-1 rounded-lg bg-white border border-sky-200 hover:bg-sky-100 transition-colors cursor-pointer whitespace-nowrap shrink-0"
                    >
                      {isEnerLoading ? (
                        <Loader2 className="w-3.5 h-3.5 animate-spin" />
                      ) : isEnerPlaying ? (
                        <VolumeX className="w-3.5 h-3.5" />
                      ) : (
                        <Volume2 className="w-3.5 h-3.5" />
                      )}
                      {isEnerLoading
                        ? 'Đang chuẩn bị...'
                        : isEnerPlaying
                        ? 'Dừng đọc'
                        : 'Nghe ENER chào'}
                    </button>
                  </div>
                  <p className="text-sm sm:text-[15px] text-slate-700 leading-relaxed">
                    “{enerGreeting}”
                  </p>
                </div>
              </div>
            </div>

            {/* Optional Student Identity Input */}
            <div className="space-y-3 pt-2 border-t border-slate-100">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <span className="text-sm font-semibold text-slate-700">
                  Thẻ thành viên Biệt đội (không bắt buộc)
                </span>
                <span className="text-xs text-slate-500">
                  Lưu riêng trên máy, không yêu cầu đăng nhập
                </span>
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                <div className="sm:col-span-2">
                  <label htmlFor="student-name" className="sr-only">
                    Họ và tên học sinh
                  </label>
                  <input
                    id="student-name"
                    type="text"
                    value={state.studentName}
                    onChange={(e) => onUpdateStudent(e.target.value, state.studentClass)}
                    placeholder="Nhập tên của em (ví dụ: Nguyễn Minh An)"
                    className="w-full rounded-xl border border-slate-300 bg-white px-4 py-2.5 text-sm sm:text-base text-slate-900 placeholder:text-slate-400 focus:border-sky-500 focus:outline-none focus:ring-2 focus:ring-sky-200"
                  />
                </div>
                <div>
                  <label htmlFor="student-class" className="sr-only">
                    Lớp học
                  </label>
                  <input
                    id="student-class"
                    type="text"
                    value={state.studentClass}
                    onChange={(e) => onUpdateStudent(state.studentName, e.target.value)}
                    placeholder="Lớp (ví dụ: 4A)"
                    className="w-full rounded-xl border border-slate-300 bg-white px-4 py-2.5 text-sm sm:text-base text-slate-900 placeholder:text-slate-400 focus:border-sky-500 focus:outline-none focus:ring-2 focus:ring-sky-200"
                  />
                </div>
              </div>
            </div>

            {/* 5 Primary Action Buttons */}
            <div className="flex flex-wrap items-center gap-3 pt-1">
              <button
                type="button"
                onClick={() => {
                  soundEngine.playClick();
                  onNavigate('mindmap');
                }}
                className="btn-3d btn-3d-amber inline-flex items-center gap-2 rounded-2xl px-6 py-3.5 font-display font-bold text-base cursor-pointer whitespace-nowrap shrink-0"
              >
                <Play className="w-5 h-5 fill-current" />
                Bắt đầu hành trình
              </button>

              <button
                type="button"
                onClick={() => {
                  soundEngine.playClick();
                  onNavigate('mindmap');
                }}
                className="btn-3d btn-3d-slate inline-flex items-center gap-2 rounded-2xl px-4 py-3 font-semibold text-sm cursor-pointer whitespace-nowrap shrink-0"
              >
                <BookOpen className="w-4 h-4 text-sky-600" />
                Ôn tập kiến thức
              </button>

              <button
                type="button"
                onClick={() => {
                  soundEngine.playClick();
                  onNavigate('challenges');
                }}
                className="btn-3d btn-3d-blue inline-flex items-center gap-2 rounded-2xl px-4 py-3 font-semibold text-sm cursor-pointer whitespace-nowrap shrink-0"
              >
                <Compass className="w-4 h-4" />
                Thử thách khoa học
              </button>

              <button
                type="button"
                onClick={() => {
                  soundEngine.playClick();
                  setShowGuide(true);
                }}
                className="btn-3d btn-3d-slate inline-flex items-center gap-2 rounded-2xl px-4 py-3 font-semibold text-sm cursor-pointer whitespace-nowrap shrink-0"
              >
                <HelpCircle className="w-4 h-4 text-amber-600" />
                Hướng dẫn
              </button>

              <button
                type="button"
                onClick={() => {
                  soundEngine.playClick();
                  onNavigate('honors');
                }}
                className="btn-3d btn-3d-slate inline-flex items-center gap-2 rounded-2xl px-4 py-3 font-semibold text-sm cursor-pointer whitespace-nowrap shrink-0"
              >
                <Award className="w-4 h-4 text-emerald-600" />
                Kết quả của em
              </button>
            </div>
          </div>

          {/* Right Hero Visual & 3 Crystals Pedestal */}
          <div className="lg:col-span-5 relative bg-slate-900 min-h-[340px] flex flex-col justify-end">
            <SafeImage
              src={ASSETS.heroCity}
              alt="Phòng thí nghiệm Thành phố Năng Lượng cùng ba viên pha lê"
              className="absolute inset-0 w-full h-full object-cover"
              fallbackTitle="Thành phố Năng Lượng"
              fallbackGradient="from-sky-900 via-blue-800 to-amber-700"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-slate-950/90 via-slate-950/35 to-transparent" />

            <div className="relative z-10 p-6 space-y-4 text-white">
              <div>
                <p className="text-xs font-semibold text-amber-300 tracking-wide">
                  Nhiệm vụ khôi phục 3 viên pha lê
                </p>
                <h2 className="font-display font-bold text-xl mt-0.5">
                  Trạng thái Thành phố Năng Lượng
                </h2>
              </div>

              <div className="grid grid-cols-3 gap-3">
                {[
                  {
                    key: 'light' as const,
                    name: 'Ánh sáng',
                    restored: metrics.crystals.light,
                    target: 'light' as ScreenId,
                  },
                  {
                    key: 'sound' as const,
                    name: 'Âm thanh',
                    restored: metrics.crystals.sound,
                    target: 'sound' as ScreenId,
                  },
                  {
                    key: 'heat' as const,
                    name: 'Nhiệt',
                    restored: metrics.crystals.heat,
                    target: 'heat' as ScreenId,
                  },
                ].map((crystal) => (
                  <button
                    key={crystal.key}
                    type="button"
                    onClick={() => {
                      soundEngine.playClick();
                      onNavigate(crystal.target);
                    }}
                    className="group flex flex-col items-center rounded-2xl bg-slate-900/75 hover:bg-slate-900/90 backdrop-blur-sm border border-white/15 p-3 transition-transform hover:-translate-y-1 cursor-pointer"
                  >
                    <EnergyCrystalSvg
                      topic={crystal.key}
                      restored={crystal.restored}
                      size={48}
                      className={crystal.restored ? 'animate-float' : 'opacity-75'}
                    />
                    <span className="font-display font-bold text-xs sm:text-sm mt-1.5 text-white">
                      {crystal.name}
                    </span>
                    <span
                      className={`text-[11px] mt-0.5 ${
                        crystal.restored ? 'text-emerald-300 font-semibold' : 'text-slate-300'
                      }`}
                    >
                      {crystal.restored ? 'Đã khôi phục' : 'Chờ khám phá'}
                    </span>
                  </button>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* WARM-UP QUESTION & CLASSROOM SHARING SECTION */}
      <section className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        <div className="lg:col-span-7 rounded-3xl bg-white border border-slate-200/90 p-6 sm:p-7 shadow-sm space-y-4">
          <div className="flex items-start gap-3">
            <div className="w-10 h-10 rounded-xl bg-amber-100 text-amber-700 flex items-center justify-center shrink-0">
              <Sparkles className="w-5 h-5" />
            </div>
            <div>
              <p className="text-xs font-semibold text-amber-700">Hoạt động khởi động · 3 phút</p>
              <h2 className="font-display font-bold text-xl text-slate-900 mt-0.5">
                Em đã học được những gì từ chủ đề Năng lượng? Điều gì làm em thích nhất?
              </h2>
            </div>
          </div>

          <form onSubmit={handleWarmupSubmit} className="space-y-3">
            <label htmlFor="warmup-input" className="sr-only">
              Câu trả lời khởi động của em
            </label>
            <textarea
              id="warmup-input"
              rows={3}
              value={warmupDraft}
              onChange={(e) => setWarmupDraft(e.target.value)}
              placeholder="Ví dụ: Em biết ánh sáng truyền theo đường thẳng, âm thanh phát ra khi vật rung động và nhôm dẫn nhiệt tốt hơn nhựa..."
              className="w-full rounded-2xl border border-slate-300 bg-slate-50/70 px-4 py-3 text-sm sm:text-base text-slate-900 placeholder:text-slate-400 focus:bg-white focus:border-amber-500 focus:outline-none focus:ring-2 focus:ring-amber-200"
            />
            <div className="flex flex-wrap items-center justify-between gap-3">
              <p className="text-xs text-slate-500">
                Em có thể viết vài dòng ngắn hoặc chia sẻ trực tiếp cùng thầy cô và các bạn.
              </p>
              <button
                type="submit"
                className="btn-3d btn-3d-emerald inline-flex items-center gap-2 rounded-xl px-5 py-2.5 text-sm font-bold cursor-pointer whitespace-nowrap shrink-0"
              >
                <Send className="w-4 h-4" />
                Chia sẻ cùng lớp
              </button>
            </div>
            {sharedFeedback && (
              <p className="text-sm font-semibold text-emerald-700">
                Tuyệt vời! Chia sẻ của em đã được ghim lên Bảng Khoa học của lớp.
              </p>
            )}
          </form>
        </div>

        {/* Classroom Shared Thoughts Board */}
        <div className="lg:col-span-5 rounded-3xl bg-white border border-slate-200/90 p-6 sm:p-7 shadow-sm space-y-4">
          <div className="flex items-center justify-between gap-2">
            <div className="flex items-center gap-2.5">
              <MessageCircle className="w-5 h-5 text-sky-600" />
              <h3 className="font-display font-bold text-lg text-slate-900">
                Góc chia sẻ của lớp
              </h3>
            </div>
            <span className="text-xs text-slate-500 font-mono-num">
              {state.warmupShares.length} chia sẻ
            </span>
          </div>

          <div className="space-y-3 max-h-[220px] overflow-y-auto pr-1">
            {state.warmupShares.map((item) => (
              <div
                key={item.id}
                className="rounded-2xl bg-slate-50 border border-slate-200/80 p-3.5 space-y-1"
              >
                <div className="flex items-center justify-between gap-2 text-xs text-slate-500">
                  <span className="font-bold text-slate-800">
                    {item.studentName} · {item.studentClass}
                  </span>
                  <span>{item.createdAt}</span>
                </div>
                <p className="text-sm text-slate-700 leading-relaxed">{item.message}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 3 WORLDS QUICK PREVIEW STRIP */}
      <section className="space-y-4">
        <div className="flex flex-wrap items-end justify-between gap-2">
          <div>
            <h2 className="font-display font-bold text-2xl text-slate-900">
              Ba vùng đất Năng lượng đang chờ em
            </h2>
            <p className="text-sm text-slate-600 mt-1">
              Hoàn thành các trò chơi và thí nghiệm mô phỏng để thắp sáng cả ba viên pha lê.
            </p>
          </div>
          <button
            type="button"
            onClick={() => {
              soundEngine.playClick();
              onNavigate('quiz');
            }}
            className="text-sm font-bold text-sky-700 hover:text-sky-900 underline underline-offset-4 cursor-pointer whitespace-nowrap shrink-0"
          >
            Tới ngay Đấu trường tri thức →
          </button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {[
            {
              id: 'light' as ScreenId,
              topic: 'light' as const,
              title: 'Vương quốc Ánh sáng',
              desc: 'Phân loại vật cho ánh sáng truyền qua, điều khiển sân khấu bóng Rùa và Thỏ, giải mã hướng bóng ngôi nhà.',
              img: ASSETS.lightKingdom,
              btnClass: 'btn-3d-amber',
              done: metrics.crystals.light,
              countText: `${[state.tasks.lightClassify, state.tasks.lightPuppet, state.tasks.lightHouseShadow].filter(Boolean).length}/3 nhiệm vụ`,
            },
            {
              id: 'sound' as ScreenId,
              topic: 'sound' as const,
              title: 'Thành phố Âm thanh',
              desc: 'Làm dũng sĩ giảm ô nhiễm tiếng ồn cho trường học, bệnh viện và chơi nhạc cụ quan sát sự rung động.',
              img: ASSETS.soundCity,
              btnClass: 'btn-3d-blue',
              done: metrics.crystals.sound,
              countText: `${[state.tasks.soundNoiseHero, state.tasks.soundBand].filter(Boolean).length}/2 nhiệm vụ`,
            },
            {
              id: 'heat' as ScreenId,
              topic: 'heat' as const,
              title: 'Phòng thí nghiệm Nhiệt',
              desc: 'Phân loại vật dẫn nhiệt tốt – kém và thực hành thí nghiệm ảo cuộc đua tan chảy giữa cốc nhôm và cốc nhựa.',
              img: ASSETS.heatLab,
              btnClass: 'btn-3d-heat',
              done: metrics.crystals.heat,
              countText: `${[state.tasks.heatClassify, state.tasks.heatMeltingRace].filter(Boolean).length}/2 nhiệm vụ`,
            },
          ].map((world) => (
            <article
              key={world.id}
              className="rounded-3xl bg-white border border-slate-200/90 overflow-hidden shadow-sm flex flex-col"
            >
              <div className="aspect-[16/9] relative bg-slate-100 overflow-hidden">
                <SafeImage
                  src={world.img}
                  alt={world.title}
                  className="w-full h-full object-cover transition-transform duration-300 hover:scale-105"
                  fallbackTitle={world.title}
                />
              </div>
              <div className="p-5 flex-1 flex flex-col justify-between gap-4">
                <div className="space-y-2">
                  <div className="flex items-center justify-between gap-2 text-xs text-slate-500">
                    <span className="font-mono-num font-semibold">{world.countText}</span>
                    <span className={world.done ? 'font-bold text-emerald-700' : 'text-slate-500'}>
                      {world.done ? 'Đã nhận pha lê' : 'Chưa hoàn thành'}
                    </span>
                  </div>
                  <h3 className="font-display font-bold text-xl text-slate-900">{world.title}</h3>
                  <p className="text-sm text-slate-600 leading-relaxed">{world.desc}</p>
                </div>

                <button
                  type="button"
                  onClick={() => {
                    soundEngine.playClick();
                    onNavigate(world.id);
                  }}
                  className={`btn-3d ${world.btnClass} w-full rounded-2xl py-3 px-4 font-display font-bold text-sm cursor-pointer whitespace-nowrap`}
                >
                  {world.done ? 'Khám phá lại' : 'Khám phá ngay'}
                </button>
              </div>
            </article>
          ))}
        </div>
      </section>

      {/* GUIDE MODAL */}
      {showGuide && (
        <div
          className="fixed inset-0 z-50 bg-slate-950/60 backdrop-blur-xs flex items-center justify-center p-4"
          role="dialog"
          aria-modal="true"
          aria-labelledby="guide-modal-title"
        >
          <div className="bg-white rounded-3xl max-w-2xl w-full p-6 sm:p-8 shadow-xl space-y-5 max-h-[90vh] overflow-y-auto">
            <div className="flex items-start justify-between gap-4">
              <div>
                <h2 id="guide-modal-title" className="font-display font-bold text-2xl text-slate-900">
                  Hướng dẫn tham gia Biệt đội Năng lượng
                </h2>
                <p className="text-sm text-slate-600 mt-1">
                  Hành trình gồm 4 chặng thú vị, kéo dài khoảng 30–35 phút.
                </p>
              </div>
              <button
                type="button"
                onClick={() => setShowGuide(false)}
                className="p-2 rounded-xl text-slate-500 hover:bg-slate-100 hover:text-slate-900 cursor-pointer"
                aria-label="Đóng hướng dẫn"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <ol className="space-y-3 text-sm sm:text-base text-slate-700">
              <li className="rounded-2xl bg-slate-50 p-4 border border-slate-200/80">
                <strong className="text-slate-900">Chặng 1 – Sơ đồ tư duy:</strong> Bấm vào từng nhánh Ánh sáng, Âm thanh, Nhiệt để nghe thuyết minh và ghép từ khóa hoàn thành sơ đồ.
              </li>
              <li className="rounded-2xl bg-amber-50/70 p-4 border border-amber-200/80">
                <strong className="text-amber-900">Chặng 2 – Chinh phục 3 Viên pha lê:</strong> Kéo thả (hoặc chạm để chọn trên máy tính bảng) phân loại vật, điều khiển con rối tạo bóng, bảo vệ đôi tai và làm thí nghiệm tan chảy nước đá.
              </li>
              <li className="rounded-2xl bg-sky-50/70 p-4 border border-sky-200/80">
                <strong className="text-sky-900">Chặng 3 – Đấu trường tri thức:</strong> Trả lời 12 câu hỏi trắc nghiệm (10 điểm cho mỗi câu đúng ngay lần đầu, tối đa 120 điểm). Em được xem giải thích và làm lại câu chưa đúng.
              </li>
              <li className="rounded-2xl bg-emerald-50/70 p-4 border border-emerald-200/80">
                <strong className="text-emerald-900">Chặng 4 – Vinh danh & Chứng nhận:</strong> Hợp nhất 3 viên pha lê, nhận xếp hạng và in Giấy chứng nhận Nhà khoa học nhí.
              </li>
            </ol>

            <div className="flex justify-end">
              <button
                type="button"
                onClick={() => {
                  soundEngine.playClick();
                  setShowGuide(false);
                }}
                className="btn-3d btn-3d-blue rounded-xl px-6 py-2.5 font-display font-bold text-sm cursor-pointer"
              >
                Em đã sẵn sàng!
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
