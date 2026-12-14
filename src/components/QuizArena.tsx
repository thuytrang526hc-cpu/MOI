import React, { useEffect, useState } from 'react';
import {
  ArrowRight,
  Award,
  CheckCircle2,
  Clock,
  RefreshCw,
  RotateCcw,
  Sparkles,
  Trophy,
} from 'lucide-react';
import {
  ARENA_QUESTIONS,
  getRandomEncourage,
  getRandomPraise,
  QuizQuestion,
  TopicKey,
} from '../data/curriculum';
import { AppProgressState, ScreenId } from '../store/useAppState';
import { soundEngine } from '../utils/audio';
import { ConfettiBurst, EnerSpeechCard } from './VisualAssets';

interface QuizArenaProps {
  state: AppProgressState;
  onRecordAnswer: (questionId: number, topic: TopicKey, isCorrect: boolean) => void;
  onCompleteQuiz: () => void;
  onResetQuiz: () => void;
  onToggleTimer: (enabled: boolean) => void;
  onNavigate: (screen: ScreenId) => void;
}

function shuffleArray<T>(items: T[]): T[] {
  const copy = [...items];
  for (let i = copy.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [copy[i], copy[j]] = [copy[j], copy[i]];
  }
  return copy;
}

interface ShuffledQuizQuestion extends QuizQuestion {
  shuffledOptions: { id: 'A' | 'B' | 'C' | 'D'; text: string; displayLabel: string }[];
}

function buildShuffledDeck(source: QuizQuestion[]): ShuffledQuizQuestion[] {
  const labels = ['A', 'B', 'C', 'D'];
  return shuffleArray(source).map((q) => ({
    ...q,
    shuffledOptions: shuffleArray(q.options).map((opt, idx) => ({
      ...opt,
      displayLabel: labels[idx],
    })),
  }));
}

export const QuizArena: React.FC<QuizArenaProps> = ({
  state,
  onRecordAnswer,
  onCompleteQuiz,
  onResetQuiz,
  onToggleTimer,
  onNavigate,
}) => {
  const [deck, setDeck] = useState<ShuffledQuizQuestion[]>(() => buildShuffledDeck(ARENA_QUESTIONS));
  const [currentIndex, setCurrentIndex] = useState(0);
  const [selectedOptionId, setSelectedOptionId] = useState<string | null>(null);
  const [answeredState, setAnsweredState] = useState<'idle' | 'correct' | 'wrong'>('idle');
  const [feedbackText, setFeedbackText] = useState(
    'Chào mừng em đến với Đấu trường tri thức! Mỗi câu đúng ngay lần đầu được 10 điểm (tối đa 120 điểm).'
  );
  const [isRetryMode, setIsRetryMode] = useState(false);
  const [roundDone, setRoundDone] = useState(false);
  const [showConfetti, setShowConfetti] = useState(false);

  const timerEnabled = state.teacherSettings.timerEnabled;
  const maxSec = state.teacherSettings.timerSecondsPerQuestion || 25;
  const [secondsLeft, setSecondsLeft] = useState(maxSec);

  const currentQ = deck[currentIndex];
  const quizRecords = Object.values(state.quizRecords);
  const currentScore = quizRecords.reduce((sum, r) => sum + r.pointsAwarded, 0);
  const wrongQuestionIds = quizRecords.filter((r) => !r.latestCorrect).map((r) => r.questionId);

  // Countdown timer effect (only when enabled & question is unanswered)
  useEffect(() => {
    setSecondsLeft(maxSec);
  }, [currentIndex, maxSec, timerEnabled, deck]);

  useEffect(() => {
    if (!timerEnabled || answeredState !== 'idle' || roundDone || !currentQ) return;
    if (secondsLeft <= 0) {
      soundEngine.playGentleHint();
      setAnsweredState('wrong');
      onRecordAnswer(currentQ.id, currentQ.topic, false);
      setFeedbackText(
        `Hết giờ câu này rồi! Không sao đâu, em hãy xem giải thích bên dưới rồi sang câu tiếp theo nhé.`
      );
      return;
    }
    const id = window.setTimeout(() => setSecondsLeft((s) => s - 1), 1000);
    return () => window.clearTimeout(id);
  }, [timerEnabled, secondsLeft, answeredState, roundDone, currentQ, onRecordAnswer]);

  const handleSelectOption = (optionId: 'A' | 'B' | 'C' | 'D') => {
    if (answeredState !== 'idle' || !currentQ) return;

    setSelectedOptionId(optionId);
    const isCorrect = optionId === currentQ.correctId;
    onRecordAnswer(currentQ.id, currentQ.topic, isCorrect);

    if (isCorrect) {
      soundEngine.playSuccess();
      setAnsweredState('correct');
      const alreadyHadRecord = Boolean(state.quizRecords[currentQ.id]);
      setFeedbackText(
        alreadyHadRecord
          ? `${getRandomPraise()} Em đã sửa đúng câu này rồi!`
          : `${getRandomPraise()} Em nhận được +10 điểm!`
      );
    } else {
      soundEngine.playGentleHint();
      setAnsweredState('wrong');
      setFeedbackText(
        `${getRandomEncourage()} Em hãy đọc giải thích bên dưới để ghi nhớ, lát nữa em có thể làm lại câu này nhé!`
      );
    }
  };

  const handleNext = () => {
    soundEngine.playClick();
    if (currentIndex + 1 < deck.length) {
      setCurrentIndex((i) => i + 1);
      setSelectedOptionId(null);
      setAnsweredState('idle');
      setFeedbackText('Đọc thật kỹ câu hỏi và chọn đáp án đúng nhất em nhé!');
    } else {
      setRoundDone(true);
      onCompleteQuiz();
      soundEngine.playCrystalFanfare();
      setShowConfetti(true);
      window.setTimeout(() => setShowConfetti(false), 4500);
    }
  };

  const startRetryWrongOnly = () => {
    soundEngine.playClick();
    const missedQuestions = ARENA_QUESTIONS.filter((q) => wrongQuestionIds.includes(q.id));
    if (missedQuestions.length === 0) return;
    setDeck(buildShuffledDeck(missedQuestions));
    setCurrentIndex(0);
    setSelectedOptionId(null);
    setAnsweredState('idle');
    setIsRetryMode(true);
    setRoundDone(false);
    setFeedbackText(
      `Cùng ôn tập lại ${missedQuestions.length} câu chưa đúng nào! (Điểm tối đa đã chốt từ lần đầu để công bằng em nhé).`
    );
  };

  const startBrandNewRound = () => {
    soundEngine.playClick();
    onResetQuiz();
    setDeck(buildShuffledDeck(ARENA_QUESTIONS));
    setCurrentIndex(0);
    setSelectedOptionId(null);
    setAnsweredState('idle');
    setIsRetryMode(false);
    setRoundDone(false);
    setFeedbackText('Bắt đầu lượt đấu mới! Thứ tự câu hỏi và các phương án đã được xáo trộn.');
  };

  const topicLabel = (t: TopicKey) =>
    t === 'light' ? 'Ánh sáng' : t === 'sound' ? 'Âm thanh' : 'Nhiệt';

  return (
    <div className="space-y-6 pb-12">
      <ConfettiBurst active={showConfetti} />

      {/* Top Arena Header */}
      <div className="rounded-3xl bg-white border border-slate-200/90 p-5 sm:p-6 shadow-sm flex flex-wrap items-center justify-between gap-4">
        <div>
          <p className="text-xs font-semibold text-emerald-700">
            Màn hình 6 · Củng cố tổng hợp · 12 câu hỏi
          </p>
          <h1 className="font-display font-extrabold text-2xl sm:text-3xl text-slate-900 mt-0.5">
            Đấu trường tri thức Năng lượng
          </h1>
        </div>

        <div className="flex flex-wrap items-center gap-4">
          {/* Optional Timer Switch (OFF by default) */}
          <button
            type="button"
            onClick={() => {
              soundEngine.playClick();
              onToggleTimer(!timerEnabled);
            }}
            className={`inline-flex items-center gap-2 rounded-xl px-3.5 py-2 text-xs font-bold border transition-colors cursor-pointer whitespace-nowrap shrink-0 ${
              timerEnabled
                ? 'bg-amber-50 border-amber-400 text-amber-900'
                : 'bg-slate-50 border-slate-200 text-slate-600 hover:bg-slate-100'
            }`}
          >
            <Clock className="w-4 h-4" />
            Đồng hồ đếm ngược: {timerEnabled ? 'Đang bật' : 'Đang tắt'}
          </button>

          <div className="text-right">
            <span className="text-xs font-semibold text-slate-500 block">Điểm Đấu trường</span>
            <span className="font-mono-num font-extrabold text-xl text-emerald-700">
              {currentScore} / 120
            </span>
          </div>
        </div>
      </div>

      {!roundDone && currentQ ? (
        <div className="space-y-5">
          {/* Progress Bar */}
          <div className="rounded-2xl bg-white border border-slate-200/90 p-4 shadow-xs space-y-2">
            <div className="flex flex-wrap items-center justify-between gap-2 text-sm">
              <span className="font-bold text-slate-800 font-mono-num">
                {isRetryMode ? 'Luyện lại câu chưa đúng · ' : ''}Câu {currentIndex + 1} / {deck.length}
              </span>
              <div className="flex items-center gap-3 text-xs font-semibold text-slate-600">
                <span>Chủ đề: {topicLabel(currentQ.topic)}</span>
                {timerEnabled && (
                  <span className="font-mono-num font-bold text-amber-800">
                    Còn {secondsLeft}s
                  </span>
                )}
              </div>
            </div>
            <div className="h-3 rounded-full bg-slate-100 overflow-hidden">
              <div
                className="h-full bg-gradient-to-r from-amber-400 via-sky-500 to-emerald-500 transition-all duration-300"
                style={{ width: `${((currentIndex + 1) / deck.length) * 100}%` }}
              />
            </div>
          </div>

          <EnerSpeechCard
            message={feedbackText}
            tone={answeredState === 'correct' ? 'success' : answeredState === 'wrong' ? 'hint' : 'default'}
            compact
          />

          {/* Question Card */}
          <div className="rounded-3xl bg-white border border-slate-200/90 p-6 sm:p-8 shadow-sm space-y-6">
            <h2 className="font-display font-bold text-xl sm:text-2xl text-slate-900 leading-snug">
              {currentQ.question}
            </h2>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-3.5">
              {currentQ.shuffledOptions.map((opt) => {
                const isSelected = selectedOptionId === opt.id;
                const isRightOption = opt.id === currentQ.correctId;
                let styleClass =
                  'bg-slate-50 border-slate-200 text-slate-800 hover:bg-sky-50 hover:border-sky-400';

                if (answeredState !== 'idle') {
                  if (isRightOption) {
                    styleClass = 'bg-emerald-50 border-emerald-500 text-emerald-950 font-bold';
                  } else if (isSelected && !isRightOption) {
                    // Gentle warm amber highlight instead of harsh negative red
                    styleClass = 'bg-amber-50 border-amber-400 text-amber-950';
                  } else {
                    styleClass = 'bg-slate-50 border-slate-200 text-slate-400 opacity-70';
                  }
                }

                return (
                  <button
                    key={opt.id}
                    type="button"
                    disabled={answeredState !== 'idle'}
                    onClick={() => handleSelectOption(opt.id)}
                    className={`rounded-2xl border-2 p-4 sm:p-5 text-left transition-all flex items-start gap-3.5 ${
                      answeredState === 'idle' ? 'cursor-pointer' : 'cursor-default'
                    } ${styleClass}`}
                  >
                    <span
                      className={`w-8 h-8 rounded-xl flex items-center justify-center font-display font-extrabold text-sm shrink-0 ${
                        answeredState !== 'idle' && isRightOption
                          ? 'bg-emerald-600 text-white'
                          : isSelected
                          ? 'bg-amber-500 text-slate-950'
                          : 'bg-white border border-slate-300 text-slate-700'
                      }`}
                    >
                      {opt.displayLabel}
                    </span>
                    <span className="text-base font-semibold leading-snug pt-0.5 flex-1">
                      {opt.text}
                    </span>
                    {answeredState !== 'idle' && isRightOption && (
                      <CheckCircle2 className="w-5 h-5 text-emerald-600 shrink-0 mt-1" />
                    )}
                  </button>
                );
              })}
            </div>

            {/* Pedagogical Explanation Box */}
            {answeredState !== 'idle' && (
              <div className="rounded-2xl bg-sky-50 border border-sky-200 p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                <div className="space-y-1">
                  <span className="text-xs font-bold text-sky-800">Giải thích khoa học</span>
                  <p className="text-sm sm:text-base text-slate-800 leading-relaxed">
                    {currentQ.explanation}
                  </p>
                </div>
                <button
                  type="button"
                  onClick={handleNext}
                  className="btn-3d btn-3d-blue inline-flex items-center justify-center gap-2 rounded-2xl px-6 py-3 font-display font-bold text-sm cursor-pointer whitespace-nowrap shrink-0"
                >
                  {currentIndex + 1 < deck.length ? 'Câu tiếp theo' : 'Xem kết quả Đấu trường'}
                  <ArrowRight className="w-4 h-4" />
                </button>
              </div>
            )}
          </div>
        </div>
      ) : (
        /* ROUND SUMMARY VIEW */
        <div className="rounded-3xl bg-white border border-slate-200/90 p-6 sm:p-10 shadow-sm text-center space-y-6">
          <div className="w-20 h-20 rounded-3xl bg-amber-100 text-amber-600 flex items-center justify-center mx-auto">
            <Trophy className="w-10 h-10" />
          </div>

          <div className="space-y-2 max-w-xl mx-auto">
            <h2 className="font-display font-extrabold text-2xl sm:text-3xl text-slate-900">
              Hoàn thành Đấu trường tri thức!
            </h2>
            <p className="text-base text-slate-600">
              Em đạt <strong className="font-mono-num text-emerald-700">{currentScore} / 120 điểm</strong> (đúng ngay lần đầu{' '}
              <strong className="font-mono-num">{Math.round(currentScore / 10)}/12</strong> câu).
            </p>
          </div>

          <div className="flex flex-wrap items-center justify-center gap-3 pt-2">
            {wrongQuestionIds.length > 0 && (
              <button
                type="button"
                onClick={startRetryWrongOnly}
                className="btn-3d btn-3d-amber inline-flex items-center gap-2 rounded-2xl px-5 py-3 font-display font-bold text-sm cursor-pointer whitespace-nowrap"
              >
                <RefreshCw className="w-4 h-4" />
                Làm lại {wrongQuestionIds.length} câu chưa đúng
              </button>
            )}

            <button
              type="button"
              onClick={startBrandNewRound}
              className="btn-3d btn-3d-slate inline-flex items-center gap-2 rounded-2xl px-5 py-3 font-bold text-sm cursor-pointer whitespace-nowrap"
            >
              <RotateCcw className="w-4 h-4" />
              Đấu lại lượt mới
            </button>

            <button
              type="button"
              onClick={() => {
                soundEngine.playClick();
                onNavigate('honors');
              }}
              className="btn-3d btn-3d-emerald inline-flex items-center gap-2 rounded-2xl px-6 py-3 font-display font-bold text-sm cursor-pointer whitespace-nowrap"
            >
              <Award className="w-4 h-4" />
              Nhận Vinh danh & Chứng nhận
              <Sparkles className="w-4 h-4" />
            </button>
          </div>
        </div>
      )}
    </div>
  );
};
