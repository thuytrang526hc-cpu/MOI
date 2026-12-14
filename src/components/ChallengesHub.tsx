import React from 'react';
import { ArrowRight, CheckCircle2, Circle } from 'lucide-react';
import { ASSETS } from '../data/curriculum';
import { AppProgressState, calculateMetrics, ScreenId } from '../store/useAppState';
import { soundEngine } from '../utils/audio';
import { EnerSpeechCard, EnergyCrystalSvg, SafeImage } from './VisualAssets';

interface ChallengesHubProps {
  state: AppProgressState;
  onNavigate: (screen: ScreenId) => void;
}

export const ChallengesHub: React.FC<ChallengesHubProps> = ({ state, onNavigate }) => {
  const metrics = calculateMetrics(state);

  const worlds = [
    {
      id: 'light' as ScreenId,
      topic: 'light' as const,
      title: 'Thử thách 1: Vương quốc Ánh sáng',
      subtitle: 'Khôi phục Viên pha lê Ánh sáng',
      img: ASSETS.lightKingdom,
      restored: metrics.crystals.light,
      border: 'border-amber-300',
      btnClass: 'btn-3d-amber',
      enabled: state.teacherSettings.enabledMissions.light,
      items: [
        { label: 'Trò chơi: Ai phân loại giỏi?', done: state.tasks.lightClassify },
        { label: 'Trò chơi: Sân khấu bóng kỳ diệu', done: state.tasks.lightPuppet },
        { label: 'Trò chơi: Bí mật chiếc bóng', done: state.tasks.lightHouseShadow },
      ],
    },
    {
      id: 'sound' as ScreenId,
      topic: 'sound' as const,
      title: 'Thử thách 2: Thành phố Âm thanh',
      subtitle: 'Khôi phục Viên pha lê Âm thanh',
      img: ASSETS.soundCity,
      restored: metrics.crystals.sound,
      border: 'border-sky-300',
      btnClass: 'btn-3d-blue',
      enabled: state.teacherSettings.enabledMissions.sound,
      items: [
        { label: 'Trò chơi: Dũng sĩ bảo vệ đôi tai', done: state.tasks.soundNoiseHero },
        { label: 'Trò chơi: Ban nhạc khoa học', done: state.tasks.soundBand },
      ],
    },
    {
      id: 'heat' as ScreenId,
      topic: 'heat' as const,
      title: 'Thử thách 3: Phòng thí nghiệm Nhiệt',
      subtitle: 'Khôi phục Viên pha lê Nhiệt',
      img: ASSETS.heatLab,
      restored: metrics.crystals.heat,
      border: 'border-orange-300',
      btnClass: 'btn-3d-heat',
      enabled: state.teacherSettings.enabledMissions.heat,
      items: [
        { label: 'Trò chơi: Nhà khoa học phân loại', done: state.tasks.heatClassify },
        { label: 'Thí nghiệm ảo: Cuộc đua tan chảy', done: state.tasks.heatMeltingRace },
      ],
    },
  ];

  return (
    <div className="space-y-6 pb-12">
      <div className="rounded-3xl bg-white border border-slate-200/90 p-5 sm:p-6 shadow-sm flex flex-wrap items-center justify-between gap-4">
        <div>
          <p className="text-xs font-semibold text-sky-700">Luyện tập & Thí nghiệm mô phỏng · 15 phút</p>
          <h1 className="font-display font-extrabold text-2xl sm:text-3xl text-slate-900 mt-0.5">
            Chinh phục ba Viên pha lê Năng lượng
          </h1>
        </div>
        <div className="text-sm font-bold text-slate-700 font-mono-num">
          Đã khôi phục: {metrics.crystals.count}/3 pha lê · {metrics.completedTaskCount}/{metrics.totalTaskCount} nhiệm vụ
        </div>
      </div>

      <EnerSpeechCard
        message={
          metrics.crystals.count === 3
            ? 'Tuyệt vời quá! Em đã khôi phục đủ cả 3 viên pha lê Ánh sáng, Âm thanh và Nhiệt! Hãy tiến vào Đấu trường tri thức để ghi thêm 120 điểm nhé!'
            : 'Mỗi vùng đất đang cất giữ một viên pha lê Năng lượng. Em có thể chọn bất kỳ vùng đất nào để bắt đầu khám phá!'
        }
        tone={metrics.crystals.count === 3 ? 'success' : 'default'}
      />

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {worlds
          .filter((w) => w.enabled)
          .map((w) => (
            <div
              key={w.id}
              className={`rounded-3xl bg-white border ${w.border} overflow-hidden shadow-sm flex flex-col`}
            >
              <div className="aspect-[16/9] relative bg-slate-900">
                <SafeImage
                  src={w.img}
                  alt={w.title}
                  className="w-full h-full object-cover"
                  fallbackTitle={w.title}
                />
                <div className="absolute inset-0 bg-gradient-to-t from-slate-950/75 via-transparent to-transparent" />
                <div className="absolute bottom-3 left-4 right-4 flex items-end justify-between text-white">
                  <div>
                    <p className="text-xs text-slate-200">{w.subtitle}</p>
                    <h2 className="font-display font-bold text-lg leading-snug">{w.title}</h2>
                  </div>
                  <EnergyCrystalSvg topic={w.topic} restored={w.restored} size={44} />
                </div>
              </div>

              <div className="p-5 flex-1 flex flex-col justify-between gap-5">
                <ul className="space-y-2.5">
                  {w.items.map((item) => (
                    <li key={item.label} className="flex items-center gap-2.5 text-sm font-medium text-slate-700">
                      {item.done ? (
                        <CheckCircle2 className="w-5 h-5 text-emerald-600 shrink-0" />
                      ) : (
                        <Circle className="w-5 h-5 text-slate-300 shrink-0" />
                      )}
                      <span className={item.done ? 'text-emerald-900 font-semibold' : ''}>{item.label}</span>
                    </li>
                  ))}
                </ul>

                <button
                  type="button"
                  onClick={() => {
                    soundEngine.playClick();
                    onNavigate(w.id);
                  }}
                  className={`btn-3d ${w.btnClass} w-full inline-flex items-center justify-center gap-2 rounded-2xl px-5 py-3 font-display font-bold text-sm cursor-pointer`}
                >
                  {w.restored ? 'Vào chơi lại' : 'Bắt đầu thử thách'}
                  <ArrowRight className="w-4 h-4" />
                </button>
              </div>
            </div>
          ))}
      </div>

      <div className="flex justify-end">
        <button
          type="button"
          onClick={() => {
            soundEngine.playClick();
            onNavigate('quiz');
          }}
          className="btn-3d btn-3d-emerald inline-flex items-center gap-2 rounded-2xl px-6 py-3.5 font-display font-bold text-base cursor-pointer"
        >
          Tiến vào Đấu trường tri thức (12 câu hỏi)
          <ArrowRight className="w-5 h-5" />
        </button>
      </div>
    </div>
  );
};
