import React, { useEffect, useState } from 'react';
import {
  Award,
  BookOpen,
  CheckCircle2,
  Home,
  Printer,
  RotateCcw,
  Save,
  Sparkles,
  Star,
} from 'lucide-react';
import { ASSETS } from '../data/curriculum';
import { AppProgressState, calculateMetrics, ScreenId } from '../store/useAppState';
import { soundEngine } from '../utils/audio';
import { ConfettiBurst, EnergyCrystalSvg, SafeImage } from './VisualAssets';

interface HonorsScreenProps {
  state: AppProgressState;
  onSaveResult: () => void;
  onResetAll: () => void;
  onNavigate: (screen: ScreenId) => void;
}

export const HonorsScreen: React.FC<HonorsScreenProps> = ({
  state,
  onSaveResult,
  onResetAll,
  onNavigate,
}) => {
  const [savedNotice, setSavedNotice] = useState(false);
  const [showConfetti, setShowConfetti] = useState(false);

  const metrics = calculateMetrics(state);
  const allThreeRestored = metrics.crystals.count === 3;

  useEffect(() => {
    if (metrics.totalScore >= 80 || allThreeRestored) {
      setShowConfetti(true);
      soundEngine.playCrystalFanfare();
      const t = window.setTimeout(() => setShowConfetti(false), 4500);
      return () => window.clearTimeout(t);
    }
  }, [allThreeRestored, metrics.totalScore]);

  // Compute personalized topics to review based on incomplete tasks or wrong quiz topics
  const reviewSuggestions: { topic: string; tip: string; target: ScreenId }[] = [];
  const wrongByTopic = {
    light: Object.values(state.quizRecords).some((r) => r.topic === 'light' && !r.firstAttemptCorrect),
    sound: Object.values(state.quizRecords).some((r) => r.topic === 'sound' && !r.firstAttemptCorrect),
    heat: Object.values(state.quizRecords).some((r) => r.topic === 'heat' && !r.firstAttemptCorrect),
  };

  if (!metrics.crystals.light || wrongByTopic.light) {
    reviewSuggestions.push({
      topic: 'Ánh sáng',
      tip: 'Ôn lại vật phát sáng – vật được chiếu sáng, sự truyền thẳng ánh sáng và cách thay đổi kích thước, hướng của bóng.',
      target: 'light',
    });
  }
  if (!metrics.crystals.sound || wrongByTopic.sound) {
    reviewSuggestions.push({
      topic: 'Âm thanh',
      tip: 'Ôn lại đặc điểm rung động của vật phát ra âm thanh, 3 môi trường truyền âm và biện pháp giảm ô nhiễm tiếng ồn.',
      target: 'sound',
    });
  }
  if (!metrics.crystals.heat || wrongByTopic.heat) {
    reviewSuggestions.push({
      topic: 'Nhiệt',
      tip: 'Ôn lại nhiệt kế, chiều truyền nhiệt từ vật nóng sang vật lạnh và ứng dụng vật dẫn nhiệt tốt – kém.',
      target: 'heat',
    });
  }

  const handleSave = () => {
    soundEngine.playSuccess();
    onSaveResult();
    setSavedNotice(true);
    window.setTimeout(() => setSavedNotice(false), 3200);
  };

  const handlePrint = () => {
    soundEngine.playClick();
    window.print();
  };

  const displayName = state.studentName.trim() || 'Nhà khoa học nhí';
  const displayClass = state.studentClass.trim() || 'Lớp 4';
  const todayStr = new Date().toLocaleDateString('vi-VN', {
    day: '2-digit',
    month: '2-digit',
    year: 'numeric',
  });

  return (
    <div className="space-y-8 pb-12">
      <ConfettiBurst active={showConfetti} />

      {/* CELEBRATION HEADER & 3 MERGING CRYSTALS */}
      <section className="rounded-3xl bg-white border border-slate-200/90 p-6 sm:p-8 shadow-sm text-center space-y-6 no-print">
        <div className="space-y-2">
          <p className="text-xs font-bold text-amber-700">
            Màn hình 7 · Vinh danh Nhà khoa học nhí
          </p>
          <h1 className="font-display font-extrabold text-3xl sm:text-4xl text-slate-900">
            {metrics.rankTitle}
          </h1>
          <p className="text-sm sm:text-base text-slate-600">
            {allThreeRestored
              ? 'Ba viên pha lê Ánh sáng – Âm thanh – Nhiệt đã hợp nhất, thắp sáng toàn bộ Thành phố Năng Lượng!'
              : `Em đã khôi phục ${metrics.crystals.count}/3 viên pha lê. Tiếp tục hoàn thành các thử thách để hợp nhất cả ba viên pha lê nhé!`}
          </p>
        </div>

        {/* 3 Crystals Merging Visual */}
        <div className="flex items-center justify-center gap-4 sm:gap-8 py-2">
          <div className="flex flex-col items-center">
            <EnergyCrystalSvg
              topic="light"
              restored={metrics.crystals.light}
              size={72}
              className={metrics.crystals.light ? 'animate-float' : 'opacity-60'}
            />
            <span className="font-display font-bold text-xs sm:text-sm text-amber-800 mt-1">
              Huy hiệu Ánh sáng
            </span>
          </div>

          <div className="flex flex-col items-center -mt-4">
            <EnergyCrystalSvg
              topic="sound"
              restored={metrics.crystals.sound}
              size={84}
              className={metrics.crystals.sound ? 'animate-float' : 'opacity-60'}
            />
            <span className="font-display font-bold text-xs sm:text-sm text-sky-800 mt-1">
              Huy hiệu Âm thanh
            </span>
          </div>

          <div className="flex flex-col items-center">
            <EnergyCrystalSvg
              topic="heat"
              restored={metrics.crystals.heat}
              size={72}
              className={metrics.crystals.heat ? 'animate-float' : 'opacity-60'}
            />
            <span className="font-display font-bold text-xs sm:text-sm text-orange-800 mt-1">
              Huy hiệu Nhiệt
            </span>
          </div>
        </div>

        {/* 4 Summary Metrics */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 max-w-4xl mx-auto">
          <div className="rounded-2xl bg-slate-50 border border-slate-200 p-4">
            <span className="text-xs font-semibold text-slate-500">Tổng điểm hành trình</span>
            <p className="font-mono-num font-extrabold text-2xl text-slate-900 mt-1">
              {metrics.totalScore} / {metrics.maxPossible}
            </p>
            <span className="text-xs font-bold text-emerald-700 font-mono-num">{metrics.percent}%</span>
          </div>

          <div className="rounded-2xl bg-slate-50 border border-slate-200 p-4">
            <span className="text-xs font-semibold text-slate-500">Đấu trường (đúng lần đầu)</span>
            <p className="font-mono-num font-extrabold text-2xl text-sky-700 mt-1">
              {metrics.quizFirstTryCorrect} / 12 câu
            </p>
            <span className="text-xs text-slate-500 font-mono-num">{metrics.quizScore} / 120 điểm</span>
          </div>

          <div className="rounded-2xl bg-slate-50 border border-slate-200 p-4">
            <span className="text-xs font-semibold text-slate-500">Nhiệm vụ hoàn thành</span>
            <p className="font-mono-num font-extrabold text-2xl text-amber-700 mt-1">
              {metrics.completedTaskCount} / {metrics.totalTaskCount}
            </p>
            <span className="text-xs text-slate-500">
              {state.mindMapFillCompleted ? 'Đã xong sơ đồ tư duy' : 'Chưa ghép sơ đồ tư duy'}
            </span>
          </div>

          <div className="rounded-2xl bg-slate-50 border border-slate-200 p-4">
            <span className="text-xs font-semibold text-slate-500">Ngôi sao thu thập</span>
            <p className="font-mono-num font-extrabold text-2xl text-orange-600 mt-1 inline-flex items-center gap-1.5">
              <Star className="w-6 h-6 fill-amber-400 text-amber-500" />
              {metrics.starsEarned}
            </p>
            <span className="block text-xs text-slate-500">{metrics.crystals.count}/3 viên pha lê</span>
          </div>
        </div>
      </section>

      {/* ELECTRONIC CERTIFICATE (Printable) */}
      <section
        id="certificate-card"
        className="rounded-3xl bg-white border-4 border-double border-amber-500 p-6 sm:p-10 shadow-md max-w-4xl mx-auto relative overflow-hidden"
      >
        <div className="text-center space-y-5 relative z-10">
          <div className="flex items-center justify-center gap-3">
            <div className="w-14 h-14 rounded-2xl overflow-hidden border-2 border-amber-300 shadow-xs">
              <SafeImage
                src={ASSETS.robotEner}
                alt="Robot ENER"
                className="w-full h-full object-cover"
                fallbackTitle="ENER"
              />
            </div>
            <div className="text-left">
              <p className="text-xs font-bold text-amber-700">BIỆT ĐỘI NHÍ KHÁM PHÁ NĂNG LƯỢNG</p>
              <p className="text-xs text-slate-500">Khoa học lớp 4 – Bài 14: Ôn tập chủ đề Năng lượng</p>
            </div>
          </div>

          <div className="space-y-2 pt-2">
            <h2 className="font-display font-extrabold text-2xl sm:text-4xl text-amber-800 tracking-tight">
              CHỨNG NHẬN NHÀ KHOA HỌC NHÍ
            </h2>
            <p className="text-sm text-slate-600">Trân trọng trao tặng cho bạn</p>
          </div>

          <div className="py-2 border-b-2 border-amber-200 max-w-md mx-auto">
            <p className="font-display font-extrabold text-2xl sm:text-3xl text-slate-900">
              {displayName}
            </p>
            <p className="text-sm font-semibold text-slate-600 mt-1">Lớp: {displayClass}</p>
          </div>

          <p className="text-sm sm:text-base text-slate-700 max-w-2xl mx-auto leading-relaxed">
            Đã hoàn thành hành trình khám phá và ôn tập chủ đề <strong>Năng lượng – Khoa học lớp 4</strong>{' '}
            (Ánh sáng – Âm thanh – Nhiệt), đạt danh hiệu{' '}
            <strong className="text-amber-800">{metrics.rankTitle}</strong> với tổng điểm{' '}
            <strong className="font-mono-num">{metrics.totalScore}/{metrics.maxPossible}</strong> và{' '}
            <strong className="font-mono-num">{metrics.starsEarned}</strong> ngôi sao khoa học.
          </p>

          {/* 3 Earned Badge Stamps */}
          <div className="flex flex-wrap items-center justify-center gap-6 pt-2">
            {[
              { name: 'Ánh sáng', done: metrics.crystals.light, color: 'text-amber-700' },
              { name: 'Âm thanh', done: metrics.crystals.sound, color: 'text-sky-700' },
              { name: 'Nhiệt', done: metrics.crystals.heat, color: 'text-orange-700' },
            ].map((b) => (
              <div key={b.name} className="inline-flex items-center gap-1.5 text-sm font-bold">
                <Award className={`w-5 h-5 ${b.done ? b.color : 'text-slate-300'}`} />
                <span className={b.done ? b.color : 'text-slate-400'}>
                  Huy hiệu {b.name} {b.done ? '✓' : ''}
                </span>
              </div>
            ))}
          </div>

          <div className="flex flex-wrap items-center justify-between gap-4 pt-6 text-xs text-slate-500 border-t border-slate-100">
            <span>Ngày cấp: {todayStr}</span>
            <span className="font-display font-bold text-sky-800">
              Người đồng hành: Robot Năng Lượng ENER
            </span>
          </div>
        </div>
      </section>

      {/* CERTIFICATE ACTION BUTTONS */}
      <div className="flex flex-wrap items-center justify-center gap-3 no-print">
        <button
          type="button"
          onClick={handlePrint}
          className="btn-3d btn-3d-amber inline-flex items-center gap-2 rounded-2xl px-5 py-3 font-display font-bold text-sm cursor-pointer whitespace-nowrap"
        >
          <Printer className="w-4 h-4" />
          In giấy chứng nhận
        </button>

        <button
          type="button"
          onClick={handleSave}
          className="btn-3d btn-3d-emerald inline-flex items-center gap-2 rounded-2xl px-5 py-3 font-display font-bold text-sm cursor-pointer whitespace-nowrap"
        >
          <Save className="w-4 h-4" />
          Lưu kết quả
        </button>

        <button
          type="button"
          onClick={() => {
            soundEngine.playClick();
            onResetAll();
            onNavigate('home');
          }}
          className="btn-3d btn-3d-slate inline-flex items-center gap-2 rounded-2xl px-5 py-3 font-bold text-sm cursor-pointer whitespace-nowrap"
        >
          <RotateCcw className="w-4 h-4" />
          Chơi lại từ đầu
        </button>

        <button
          type="button"
          onClick={() => {
            soundEngine.playClick();
            onNavigate('home');
          }}
          className="btn-3d btn-3d-blue inline-flex items-center gap-2 rounded-2xl px-5 py-3 font-display font-bold text-sm cursor-pointer whitespace-nowrap"
        >
          <Home className="w-4 h-4" />
          Quay về trang chủ
        </button>
      </div>

      {savedNotice && (
        <p className="text-center text-sm font-bold text-emerald-700 no-print">
          Đã lưu kết quả của {displayName} trên thiết bị! Giáo viên có thể xem và xuất CSV trong Chế độ giáo viên.
        </p>
      )}

      {/* PERSONALIZED REVIEW RECOMMENDATIONS */}
      <section className="rounded-3xl bg-white border border-slate-200/90 p-6 shadow-sm space-y-4 max-w-4xl mx-auto no-print">
        <div className="flex items-center gap-2.5">
          <BookOpen className="w-5 h-5 text-sky-600" />
          <h3 className="font-display font-bold text-lg text-slate-900">
            Gợi ý kiến thức em nên ôn tập thêm
          </h3>
        </div>

        {reviewSuggestions.length === 0 ? (
          <div className="rounded-2xl bg-emerald-50 border border-emerald-200 p-4 flex items-center gap-3 text-emerald-900">
            <CheckCircle2 className="w-6 h-6 text-emerald-600 shrink-0" />
            <p className="text-sm sm:text-base font-medium">
              Xuất sắc! Em đã nắm vững toàn bộ kiến thức về Ánh sáng, Âm thanh và Nhiệt trong Bài 14. Hãy phát huy tinh thần nhà khoa học nhí nhé!
            </p>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            {reviewSuggestions.map((item) => (
              <div
                key={item.topic}
                className="rounded-2xl bg-slate-50 border border-slate-200 p-4 flex flex-col justify-between gap-3"
              >
                <div className="space-y-1">
                  <h4 className="font-display font-bold text-base text-slate-900">{item.topic}</h4>
                  <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">{item.tip}</p>
                </div>
                <button
                  type="button"
                  onClick={() => {
                    soundEngine.playClick();
                    onNavigate(item.target);
                  }}
                  className="inline-flex items-center gap-1.5 text-xs font-bold text-sky-700 hover:text-sky-900 cursor-pointer"
                >
                  <Sparkles className="w-3.5 h-3.5" />
                  Ôn lại phần {item.topic} →
                </button>
              </div>
            ))}
          </div>
        )}
      </section>
    </div>
  );
};
