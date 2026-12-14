import { useState } from 'react';
import { Music, Star, Volume2, VolumeX } from 'lucide-react';
import { ChallengesHub } from './components/ChallengesHub';
import { HeatLab } from './components/HeatLab';
import { HomeScreen } from './components/HomeScreen';
import { HonorsScreen } from './components/HonorsScreen';
import { LightKingdom } from './components/LightKingdom';
import { MindMapScreen } from './components/MindMapScreen';
import { QuizArena } from './components/QuizArena';
import { SoundCity } from './components/SoundCity';
import { TeacherModeModal } from './components/TeacherModeModal';
import { calculateMetrics, ScreenId, useAppState } from './store/useAppState';
import { soundEngine } from './utils/audio';

export default function App() {
  const {
    state,
    updateStudentInfo,
    addWarmupShare,
    markMindMapVisited,
    completeMindMapFill,
    completeTask,
    recordQuizAnswer,
    markQuizCompleted,
    resetQuizOnly,
    saveCurrentAttemptToHistory,
    updateTeacherSettings,
    resetStudentProgress,
    exportHistoryToCsv,
  } = useAppState();

  const [screen, setScreen] = useState<ScreenId>('home');
  const [teacherOpen, setTeacherOpen] = useState(false);
  const [sfxOn, setSfxOn] = useState(true);
  const [musicOn, setMusicOn] = useState(false);

  const metrics = calculateMetrics(state);

  const navigate = (next: ScreenId) => {
    soundEngine.stopSpeaking();
    setScreen(next);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleToggleSfx = () => {
    const next = !sfxOn;
    setSfxOn(next);
    soundEngine.setSfxEnabled(next);
    if (next) soundEngine.playClick();
  };

  const handleToggleMusic = () => {
    const next = soundEngine.toggleMusic(!musicOn);
    setMusicOn(next);
  };

  const navLinks: { id: ScreenId; label: string; activeMatch: ScreenId[] }[] = [
    { id: 'home', label: 'Trang chủ', activeMatch: ['home'] },
    { id: 'mindmap', label: 'Sơ đồ tư duy', activeMatch: ['mindmap'] },
    { id: 'challenges', label: 'Thử thách', activeMatch: ['challenges', 'light', 'sound', 'heat'] },
    { id: 'quiz', label: 'Đấu trường', activeMatch: ['quiz'] },
    { id: 'honors', label: 'Vinh danh', activeMatch: ['honors'] },
  ];

  return (
    <div
      className={`min-h-screen flex flex-col bg-[#F5F7FB] text-slate-900 ${
        state.teacherSettings.projectionMode ? 'projection-mode' : ''
      }`}
    >
      {/* STRICT 3-ZONE TOP BAR CONTRACT */}
      <header className="sticky top-0 z-40 bg-white/95 backdrop-blur-sm border-b border-slate-200/90 no-print">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 h-16 flex items-center justify-between gap-8">
          {/* Zone 1: Single-line Brand Wordmark */}
          <button
            type="button"
            onClick={() => {
              soundEngine.playClick();
              navigate('home');
            }}
            className="font-display font-extrabold text-lg sm:text-xl tracking-tight text-slate-900 hover:text-sky-700 transition-colors cursor-pointer whitespace-nowrap shrink-0"
          >
            Biệt Đội Năng Lượng
          </button>

          {/* Zone 2: 5 Concise Single-Line Navigation Links */}
          <nav
            aria-label="Điều hướng chính"
            className="hidden md:flex items-center gap-6 text-sm font-semibold text-slate-600"
          >
            {navLinks.map((link) => {
              const isActive = link.activeMatch.includes(screen);
              return (
                <button
                  key={link.id}
                  type="button"
                  onClick={() => {
                    soundEngine.playClick();
                    navigate(link.id);
                  }}
                  className={`py-1 border-b-2 transition-colors cursor-pointer whitespace-nowrap shrink-0 ${
                    isActive
                      ? 'border-amber-500 text-slate-950 font-bold'
                      : 'border-transparent hover:text-slate-900 hover:border-slate-300'
                  }`}
                >
                  {link.label}
                </button>
              );
            })}
          </nav>

          {/* Zone 3: 1 Primary Action */}
          <div className="shrink-0">
            <button
              type="button"
              onClick={() => {
                soundEngine.playClick();
                setTeacherOpen(true);
              }}
              className="rounded-xl bg-slate-900 hover:bg-slate-800 text-white px-4 py-2 text-xs sm:text-sm font-bold transition-colors cursor-pointer whitespace-nowrap shrink-0"
            >
              Chế độ giáo viên
            </button>
          </div>
        </div>
      </header>

      {/* Mobile Compact Navigation Row + Audio/Stars Workspace Bar */}
      <div className="max-w-7xl w-full mx-auto px-4 sm:px-6 pt-4 no-print">
        <div className="flex flex-wrap items-center justify-between gap-3">
          {/* Mobile-only quick nav */}
          <div className="flex md:hidden items-center gap-1.5 overflow-x-auto pb-1">
            {navLinks.map((link) => {
              const isActive = link.activeMatch.includes(screen);
              return (
                <button
                  key={link.id}
                  type="button"
                  onClick={() => {
                    soundEngine.playClick();
                    navigate(link.id);
                  }}
                  className={`px-3 py-1.5 rounded-xl text-xs font-bold whitespace-nowrap shrink-0 cursor-pointer ${
                    isActive
                      ? 'bg-slate-900 text-white'
                      : 'bg-white border border-slate-200 text-slate-700'
                  }`}
                >
                  {link.label}
                </button>
              );
            })}
          </div>

          {/* Student progress summary & Audio controls */}
          <div className="flex flex-wrap items-center justify-between md:justify-end gap-3 w-full md:w-auto ml-auto text-xs text-slate-600">
            <div className="flex items-center gap-2 font-medium">
              <span className="inline-flex items-center gap-1 font-mono-num font-bold text-amber-700">
                <Star className="w-4 h-4 fill-amber-400 text-amber-500" />
                {metrics.starsEarned} sao
              </span>
              <span aria-hidden="true">·</span>
              <span className="font-mono-num font-semibold text-slate-700">
                {metrics.crystals.count}/3 pha lê
              </span>
              {state.studentName.trim() && (
                <>
                  <span aria-hidden="true">·</span>
                  <span className="font-semibold text-sky-800 truncate max-w-[150px]">
                    {state.studentName.trim()}
                  </span>
                </>
              )}
            </div>

            <div className="flex items-center gap-1.5">
              <button
                type="button"
                onClick={handleToggleMusic}
                className={`inline-flex items-center gap-1.5 rounded-xl border px-3 py-1.5 font-bold transition-colors cursor-pointer whitespace-nowrap shrink-0 ${
                  musicOn
                    ? 'bg-sky-50 border-sky-300 text-sky-800'
                    : 'bg-white border-slate-200 text-slate-600 hover:text-slate-900'
                }`}
                title="Bật hoặc tắt nhạc nền vui tươi"
              >
                <Music className="w-3.5 h-3.5" />
                Nhạc nền: {musicOn ? 'Bật' : 'Tắt'}
              </button>

              <button
                type="button"
                onClick={handleToggleSfx}
                className={`inline-flex items-center gap-1.5 rounded-xl border px-3 py-1.5 font-bold transition-colors cursor-pointer whitespace-nowrap shrink-0 ${
                  sfxOn
                    ? 'bg-amber-50 border-amber-300 text-amber-900'
                    : 'bg-white border-slate-200 text-slate-500'
                }`}
                title="Bật hoặc tắt âm thanh tương tác"
              >
                {sfxOn ? <Volume2 className="w-3.5 h-3.5" /> : <VolumeX className="w-3.5 h-3.5" />}
                Âm thanh: {sfxOn ? 'Bật' : 'Tắt'}
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* MAIN CONTENT VIEWPORT */}
      <main className="max-w-7xl w-full mx-auto px-4 sm:px-6 pt-5 flex-1">
        {screen === 'home' && (
          <HomeScreen
            state={state}
            onNavigate={navigate}
            onUpdateStudent={updateStudentInfo}
            onShareWarmup={addWarmupShare}
          />
        )}

        {screen === 'mindmap' && (
          <MindMapScreen
            state={state}
            onVisitNode={markMindMapVisited}
            onCompleteFill={completeMindMapFill}
            onNavigate={navigate}
          />
        )}

        {screen === 'challenges' && (
          <ChallengesHub state={state} onNavigate={navigate} />
        )}

        {screen === 'light' && (
          <LightKingdom
            state={state}
            onCompleteTask={completeTask}
            onNavigate={navigate}
          />
        )}

        {screen === 'sound' && (
          <SoundCity
            state={state}
            onCompleteTask={completeTask}
            onNavigate={navigate}
          />
        )}

        {screen === 'heat' && (
          <HeatLab
            state={state}
            onCompleteTask={completeTask}
            onNavigate={navigate}
          />
        )}

        {screen === 'quiz' && (
          <QuizArena
            state={state}
            onRecordAnswer={recordQuizAnswer}
            onCompleteQuiz={markQuizCompleted}
            onResetQuiz={resetQuizOnly}
            onToggleTimer={(enabled) => updateTeacherSettings({ timerEnabled: enabled })}
            onNavigate={navigate}
          />
        )}

        {screen === 'honors' && (
          <HonorsScreen
            state={state}
            onSaveResult={saveCurrentAttemptToHistory}
            onResetAll={() => resetStudentProgress(true)}
            onNavigate={navigate}
          />
        )}
      </main>

      {/* QUIET FOOTER */}
      <footer className="border-t border-slate-200/80 bg-white mt-auto no-print">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 py-4 flex flex-wrap items-center justify-between gap-3 text-xs text-slate-500">
          <span>
            Biệt Đội Nhí Khám Phá Năng Lượng · Khoa học lớp 4 – Bài 14: Ôn tập chủ đề Năng lượng
          </span>
          <button
            type="button"
            onClick={() => {
              soundEngine.playClick();
              resetStudentProgress(true);
              navigate('home');
            }}
            className="text-slate-600 hover:text-slate-900 underline underline-offset-4 cursor-pointer"
          >
            Xóa tiến trình hiện tại & bắt đầu lại
          </button>
        </div>
      </footer>

      {/* TEACHER MODE MODAL */}
      <TeacherModeModal
        open={teacherOpen}
        onClose={() => setTeacherOpen(false)}
        state={state}
        onUpdateSettings={updateTeacherSettings}
        onNavigate={navigate}
        onResetProgress={resetStudentProgress}
        onExportCsv={exportHistoryToCsv}
      />
    </div>
  );
}
