import React, { useState } from 'react';
import {
  BookOpen,
  CheckCircle2,
  Clock,
  Download,
  ExternalLink,
  Monitor,
  RotateCcw,
  Shield,
  Sliders,
  Trash2,
  Users,
  X,
} from 'lucide-react';
import {
  ARENA_QUESTIONS,
  CLASSIFY_OBJECTS,
  LESSON_PLAN_TIMELINE,
  NOISE_PROTECTION_OPTIONS,
} from '../data/curriculum';
import { AppProgressState, ScreenId, TeacherSettings } from '../store/useAppState';
import { soundEngine } from '../utils/audio';

interface TeacherModeModalProps {
  open: boolean;
  onClose: () => void;
  state: AppProgressState;
  onUpdateSettings: (patch: Partial<TeacherSettings>) => void;
  onNavigate: (screen: ScreenId) => void;
  onResetProgress: (keepHistory: boolean) => void;
  onExportCsv: () => void;
}

export const TeacherModeModal: React.FC<TeacherModeModalProps> = ({
  open,
  onClose,
  state,
  onUpdateSettings,
  onNavigate,
  onResetProgress,
  onExportCsv,
}) => {
  const [activeTab, setActiveTab] = useState<'controls' | 'lesson' | 'answers' | 'results'>('controls');
  const [confirmReset, setConfirmReset] = useState(false);

  if (!open) return null;

  const settings = state.teacherSettings;

  const toggleMission = (key: keyof TeacherSettings['enabledMissions']) => {
    soundEngine.playClick();
    onUpdateSettings({
      enabledMissions: {
        ...settings.enabledMissions,
        [key]: !settings.enabledMissions[key],
      },
    });
  };

  return (
    <div
      className="fixed inset-0 z-50 bg-slate-950/65 backdrop-blur-xs flex items-center justify-center p-3 sm:p-5 no-print"
      role="dialog"
      aria-modal="true"
      aria-labelledby="teacher-mode-title"
    >
      <div className="bg-white rounded-3xl max-w-5xl w-full max-h-[90vh] flex flex-col overflow-hidden shadow-2xl border border-slate-200">
        {/* Header */}
        <div className="px-6 py-4 border-b border-slate-200 flex items-center justify-between gap-4 bg-slate-50">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-sky-600 text-white flex items-center justify-center shrink-0">
              <Shield className="w-5 h-5" />
            </div>
            <div>
              <h2 id="teacher-mode-title" className="font-display font-bold text-lg sm:text-xl text-slate-900">
                Chế độ dành cho Giáo viên
              </h2>
              <p className="text-xs text-slate-500">
                Tổ chức tiết dạy Khoa học lớp 4 · Kết quả học sinh được bảo mật cục bộ trên thiết bị
              </p>
            </div>
          </div>

          <button
            type="button"
            onClick={onClose}
            className="p-2 rounded-xl text-slate-500 hover:bg-slate-200/70 hover:text-slate-900 cursor-pointer"
            aria-label="Đóng chế độ giáo viên"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Tabs */}
        <div className="px-6 pt-3 pb-2 border-b border-slate-200 flex flex-wrap gap-2 bg-white">
          {[
            { id: 'controls' as const, label: 'Tổ chức & Cài đặt', icon: <Sliders className="w-4 h-4" /> },
            { id: 'lesson' as const, label: 'Tiến trình 35 phút', icon: <BookOpen className="w-4 h-4" /> },
            { id: 'answers' as const, label: 'Đáp án & Giải thích', icon: <CheckCircle2 className="w-4 h-4" /> },
            { id: 'results' as const, label: `Kết quả trên máy (${state.savedHistory.length})`, icon: <Users className="w-4 h-4" /> },
          ].map((tab) => (
            <button
              key={tab.id}
              type="button"
              onClick={() => {
                soundEngine.playClick();
                setActiveTab(tab.id);
              }}
              className={`inline-flex items-center gap-2 rounded-xl px-4 py-2 text-sm font-bold transition-colors cursor-pointer whitespace-nowrap shrink-0 ${
                activeTab === tab.id
                  ? 'bg-slate-900 text-white'
                  : 'bg-slate-100 text-slate-700 hover:bg-slate-200'
              }`}
            >
              {tab.icon}
              {tab.label}
            </button>
          ))}
        </div>

        {/* Body */}
        <div className="p-6 overflow-y-auto space-y-6 flex-1">
          {/* TAB 1: CONTROLS & SETTINGS */}
          {activeTab === 'controls' && (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {/* Classroom Mode & Timer */}
              <div className="rounded-2xl border border-slate-200 p-5 space-y-4">
                <h3 className="font-display font-bold text-base text-slate-900">
                  Chế độ hiển thị & Thời gian
                </h3>

                {/* Individual vs Class Projection Mode */}
                <div className="space-y-2">
                  <span className="text-xs font-bold text-slate-600">Hình thức tổ chức</span>
                  <div className="grid grid-cols-2 gap-2">
                    <button
                      type="button"
                      onClick={() => {
                        soundEngine.playClick();
                        onUpdateSettings({ projectionMode: false });
                      }}
                      className={`rounded-xl border p-3 text-left text-xs sm:text-sm font-bold cursor-pointer ${
                        !settings.projectionMode
                          ? 'bg-sky-50 border-sky-500 text-sky-900'
                          : 'bg-white border-slate-200 text-slate-600'
                      }`}
                    >
                      Học cá nhân
                      <span className="block font-normal text-xs text-slate-500 mt-0.5">
                        Cỡ chữ tiêu chuẩn
                      </span>
                    </button>
                    <button
                      type="button"
                      onClick={() => {
                        soundEngine.playClick();
                        onUpdateSettings({ projectionMode: true });
                      }}
                      className={`rounded-xl border p-3 text-left text-xs sm:text-sm font-bold cursor-pointer ${
                        settings.projectionMode
                          ? 'bg-sky-50 border-sky-500 text-sky-900'
                          : 'bg-white border-slate-200 text-slate-600'
                      }`}
                    >
                      <span className="inline-flex items-center gap-1">
                        <Monitor className="w-4 h-4" />
                        Trình chiếu cả lớp
                      </span>
                      <span className="block font-normal text-xs text-slate-500 mt-0.5">
                        Phóng lớn chữ cho bảng tương tác
                      </span>
                    </button>
                  </div>
                </div>

                {/* Timer Toggle */}
                <div className="pt-3 border-t border-slate-100 space-y-3">
                  <div className="flex items-center justify-between gap-2">
                    <div className="flex items-center gap-2">
                      <Clock className="w-4 h-4 text-amber-600" />
                      <span className="text-sm font-bold text-slate-800">
                        Giới hạn thời gian Đấu trường
                      </span>
                    </div>
                    <button
                      type="button"
                      onClick={() => {
                        soundEngine.playClick();
                        onUpdateSettings({ timerEnabled: !settings.timerEnabled });
                      }}
                      className={`rounded-xl px-3.5 py-1.5 text-xs font-bold cursor-pointer ${
                        settings.timerEnabled
                          ? 'bg-amber-500 text-slate-950'
                          : 'bg-slate-200 text-slate-700'
                      }`}
                    >
                      {settings.timerEnabled ? 'Đang bật' : 'Đang tắt'}
                    </button>
                  </div>

                  {settings.timerEnabled && (
                    <div className="space-y-1">
                      <div className="flex justify-between text-xs font-semibold text-slate-600">
                        <label htmlFor="teacher-timer-sec">Thời gian mỗi câu hỏi</label>
                        <span className="font-mono-num font-bold text-slate-900">
                          {settings.timerSecondsPerQuestion} giây
                        </span>
                      </div>
                      <input
                        id="teacher-timer-sec"
                        type="range"
                        min={10}
                        max={60}
                        step={5}
                        value={settings.timerSecondsPerQuestion}
                        onChange={(e) =>
                          onUpdateSettings({ timerSecondsPerQuestion: Number(e.target.value) })
                        }
                        className="w-full accent-amber-500 cursor-pointer"
                      />
                    </div>
                  )}
                </div>
              </div>

              {/* Select Missions & Reset */}
              <div className="rounded-2xl border border-slate-200 p-5 space-y-4">
                <h3 className="font-display font-bold text-base text-slate-900">
                  Lựa chọn nhiệm vụ muốn tổ chức
                </h3>
                <div className="space-y-2">
                  {[
                    { key: 'mindmap' as const, label: 'Sơ đồ tư duy tương tác', screen: 'mindmap' as ScreenId },
                    { key: 'light' as const, label: 'Thử thách 1: Vương quốc Ánh sáng', screen: 'light' as ScreenId },
                    { key: 'sound' as const, label: 'Thử thách 2: Thành phố Âm thanh', screen: 'sound' as ScreenId },
                    { key: 'heat' as const, label: 'Thử thách 3: Phòng thí nghiệm Nhiệt', screen: 'heat' as ScreenId },
                    { key: 'quiz' as const, label: 'Đấu trường tri thức (12 câu)', screen: 'quiz' as ScreenId },
                  ].map((m) => (
                    <div
                      key={m.key}
                      className="flex items-center justify-between gap-2 rounded-xl bg-slate-50 border border-slate-200 px-3.5 py-2.5"
                    >
                      <label className="flex items-center gap-2.5 text-sm font-semibold text-slate-800 cursor-pointer">
                        <input
                          type="checkbox"
                          checked={settings.enabledMissions[m.key]}
                          onChange={() => toggleMission(m.key)}
                          className="w-4 h-4 accent-sky-600 rounded"
                        />
                        {m.label}
                      </label>
                      <button
                        type="button"
                        onClick={() => {
                          soundEngine.playClick();
                          onNavigate(m.screen);
                          onClose();
                        }}
                        className="inline-flex items-center gap-1 text-xs font-bold text-sky-700 hover:underline cursor-pointer whitespace-nowrap shrink-0"
                      >
                        Mở ngay
                        <ExternalLink className="w-3.5 h-3.5" />
                      </button>
                    </div>
                  ))}
                </div>

                {/* Reset Progress for New Session */}
                <div className="pt-3 border-t border-slate-200 space-y-2">
                  {!confirmReset ? (
                    <button
                      type="button"
                      onClick={() => setConfirmReset(true)}
                      className="inline-flex items-center gap-2 rounded-xl bg-orange-50 border border-orange-300 px-4 py-2.5 text-xs sm:text-sm font-bold text-orange-900 hover:bg-orange-100 cursor-pointer"
                    >
                      <RotateCcw className="w-4 h-4" />
                      Đặt lại tiến trình cho lượt chơi mới
                    </button>
                  ) : (
                    <div className="rounded-xl bg-orange-50 border border-orange-300 p-3 space-y-2">
                      <p className="text-xs font-bold text-orange-950">
                        Chọn kiểu đặt lại dữ liệu:
                      </p>
                      <div className="flex flex-wrap gap-2">
                        <button
                          type="button"
                          onClick={() => {
                            soundEngine.playClick();
                            onResetProgress(true);
                            setConfirmReset(false);
                          }}
                          className="rounded-lg bg-orange-600 text-white px-3 py-1.5 text-xs font-bold cursor-pointer"
                        >
                          Làm mới lượt hiện tại (giữ lịch sử)
                        </button>
                        <button
                          type="button"
                          onClick={() => {
                            soundEngine.playClick();
                            onResetProgress(false);
                            setConfirmReset(false);
                          }}
                          className="inline-flex items-center gap-1 rounded-lg bg-slate-800 text-white px-3 py-1.5 text-xs font-bold cursor-pointer"
                        >
                          <Trash2 className="w-3.5 h-3.5" />
                          Xóa toàn bộ dữ liệu máy
                        </button>
                        <button
                          type="button"
                          onClick={() => setConfirmReset(false)}
                          className="rounded-lg bg-white border border-slate-300 px-3 py-1.5 text-xs font-bold text-slate-700 cursor-pointer"
                        >
                          Hủy
                        </button>
                      </div>
                    </div>
                  )}
                </div>
              </div>
            </div>
          )}

          {/* TAB 2: 35-MIN LESSON PLAN PREVIEW */}
          {activeTab === 'lesson' && (
            <div className="space-y-4">
              <p className="text-sm text-slate-600">
                Gợi ý tổ chức tiết ôn tập Bài 14: Ôn tập chủ đề Năng lượng (Khoa học lớp 4, trang 51–52) trong 35 phút:
              </p>
              <div className="overflow-x-auto rounded-2xl border border-slate-200">
                <table className="w-full text-left text-sm">
                  <thead className="bg-slate-50 border-b border-slate-200 text-xs font-bold text-slate-600">
                    <tr>
                      <th className="px-4 py-3">Hoạt động</th>
                      <th className="px-4 py-3">Nội dung trên ứng dụng</th>
                      <th className="px-4 py-3">Thời gian</th>
                      <th className="px-4 py-3 text-right">Đi tới</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-100">
                    {LESSON_PLAN_TIMELINE.map((row) => (
                      <tr key={row.activity} className="hover:bg-slate-50/70">
                        <td className="px-4 py-3 font-bold text-slate-900">{row.activity}</td>
                        <td className="px-4 py-3 text-slate-700">{row.content}</td>
                        <td className="px-4 py-3 font-mono-num font-semibold text-sky-700">{row.duration}</td>
                        <td className="px-4 py-3 text-right">
                          <button
                            type="button"
                            onClick={() => {
                              soundEngine.playClick();
                              onNavigate(row.screen);
                              onClose();
                            }}
                            className="text-xs font-bold text-sky-700 hover:underline cursor-pointer"
                          >
                            Trình chiếu →
                          </button>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          )}

          {/* TAB 3: COMPLETE ANSWER KEY & EXPLANATIONS */}
          {activeTab === 'answers' && (
            <div className="space-y-6">
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                <div className="rounded-2xl bg-amber-50/80 border border-amber-200 p-4 space-y-2 text-xs sm:text-sm">
                  <h4 className="font-display font-bold text-amber-900">Thử thách 1 – Ánh sáng</h4>
                  <p>
                    <strong>Phân loại:</strong> Cho ánh sáng truyền qua: Tấm kính trong. Cản ánh sáng: Quyển sách, xoong nhôm, cánh cửa gỗ.
                  </p>
                  <p>
                    <strong>Sân khấu bóng:</strong> Di chuyển con rối ra xa đèn, về gần màn chiếu để bóng nhỏ lại.
                  </p>
                  <p>
                    <strong>Bí mật chiếc bóng:</strong> Buổi sáng Mặt Trời ở phía Đông → bóng ngôi nhà đổ về phía Tây.
                  </p>
                </div>

                <div className="rounded-2xl bg-sky-50/80 border border-sky-200 p-4 space-y-2 text-xs sm:text-sm">
                  <h4 className="font-display font-bold text-sky-900">Thử thách 2 – Âm thanh</h4>
                  <p>
                    <strong>Giảm ô nhiễm tiếng ồn:</strong> Chọn đúng{' '}
                    {NOISE_PROTECTION_OPTIONS.filter((o) => o.isCorrect)
                      .map((o) => o.id)
                      .join(', ')}{' '}
                    (loại phương án D).
                  </p>
                  <p>
                    <strong>Ban nhạc khoa học:</strong> Vật phát ra âm thanh đều rung động; âm thanh giúp giao tiếp, học tập, báo hiệu; bảo vệ tai bằng cách tránh tiếng ồn lớn.
                  </p>
                </div>

                <div className="rounded-2xl bg-orange-50/80 border border-orange-200 p-4 space-y-2 text-xs sm:text-sm">
                  <h4 className="font-display font-bold text-orange-900">Thử thách 3 – Nhiệt</h4>
                  <p>
                    <strong>Phân loại dẫn nhiệt:</strong> Tốt:{' '}
                    {CLASSIFY_OBJECTS.filter((o) => o.heatGroup === 'good')
                      .map((o) => o.name)
                      .join(', ')}
                    . Kém:{' '}
                    {CLASSIFY_OBJECTS.filter((o) => o.heatGroup === 'poor')
                      .map((o) => o.name)
                      .join(', ')}
                    .
                  </p>
                  <p>
                    <strong>Thí nghiệm tan chảy:</strong> Nước đá trong cốc nhôm tan nhanh hơn cốc nhựa → Nhôm dẫn nhiệt tốt hơn nhựa.
                  </p>
                </div>
              </div>

              <div className="space-y-2.5">
                <h4 className="font-display font-bold text-base text-slate-900">
                  Đáp án 12 câu hỏi Đấu trường tri thức
                </h4>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                  {ARENA_QUESTIONS.map((q) => {
                    const correctOpt = q.options.find((o) => o.id === q.correctId);
                    return (
                      <div key={q.id} className="rounded-2xl bg-slate-50 border border-slate-200 p-3.5 text-xs sm:text-sm space-y-1">
                        <p className="font-bold text-slate-900">
                          Câu {q.id}: {q.question}
                        </p>
                        <p className="font-bold text-emerald-700">
                          Đáp án {q.correctId}: {correctOpt?.text}
                        </p>
                        <p className="text-slate-600">{q.explanation}</p>
                      </div>
                    );
                  })}
                </div>
              </div>
            </div>
          )}

          {/* TAB 4: SAVED RESULTS & CSV EXPORT */}
          {activeTab === 'results' && (
            <div className="space-y-4">
              <div className="flex flex-wrap items-center justify-between gap-3">
                <p className="text-sm text-slate-600">
                  Danh sách kết quả học sinh đã bấm “Lưu kết quả” trên thiết bị này (không công khai ra bên ngoài):
                </p>
                <button
                  type="button"
                  disabled={state.savedHistory.length === 0}
                  onClick={() => {
                    soundEngine.playClick();
                    onExportCsv();
                  }}
                  className="btn-3d btn-3d-emerald inline-flex items-center gap-2 rounded-xl px-4 py-2 text-xs sm:text-sm font-bold disabled:opacity-45 cursor-pointer whitespace-nowrap shrink-0"
                >
                  <Download className="w-4 h-4" />
                  Xuất kết quả (.CSV)
                </button>
              </div>

              {state.savedHistory.length === 0 ? (
                <div className="rounded-2xl bg-slate-50 border border-slate-200 p-8 text-center text-sm text-slate-500">
                  Chưa có kết quả nào được lưu. Khi học sinh bấm “Lưu kết quả” ở màn hình Vinh danh, bản ghi sẽ hiển thị tại đây.
                </div>
              ) : (
                <div className="overflow-x-auto rounded-2xl border border-slate-200">
                  <table className="w-full text-left text-xs sm:text-sm">
                    <thead className="bg-slate-50 border-b border-slate-200 font-bold text-slate-600">
                      <tr>
                        <th className="px-4 py-3">Học sinh</th>
                        <th className="px-4 py-3">Lớp</th>
                        <th className="px-4 py-3">Đấu trường</th>
                        <th className="px-4 py-3">Sao</th>
                        <th className="px-4 py-3">Xếp hạng</th>
                        <th className="px-4 py-3">Thời gian</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-slate-100">
                      {state.savedHistory.map((item) => (
                        <tr key={item.id}>
                          <td className="px-4 py-3 font-bold text-slate-900">{item.studentName}</td>
                          <td className="px-4 py-3 text-slate-700">{item.studentClass}</td>
                          <td className="px-4 py-3 font-mono-num font-bold text-emerald-700">
                            {item.quizScore}/120 ({item.quizCorrectFirstTry}/12)
                          </td>
                          <td className="px-4 py-3 font-mono-num font-bold text-amber-700">
                            {item.starsEarned}
                          </td>
                          <td className="px-4 py-3 text-slate-700">{item.rankTitle}</td>
                          <td className="px-4 py-3 font-mono-num text-xs text-slate-500">
                            {item.completedAt}
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              )}
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
