import { useEffect, useState } from 'react';
import { TopicKey } from '../data/curriculum';

export type ScreenId = 'home' | 'mindmap' | 'challenges' | 'light' | 'sound' | 'heat' | 'quiz' | 'honors';

export interface WarmupShare {
  id: string;
  studentName: string;
  studentClass: string;
  message: string;
  createdAt: string;
}

export interface QuizAnswerRecord {
  questionId: number;
  topic: TopicKey;
  firstAttemptCorrect: boolean;
  latestCorrect: boolean;
  pointsAwarded: number;
  attempts: number;
}

export interface SavedAttemptSummary {
  id: string;
  studentName: string;
  studentClass: string;
  completedAt: string;
  quizScore: number;
  quizCorrectFirstTry: number;
  totalQuestions: number;
  starsEarned: number;
  crystalsRestored: TopicKey[];
  rankTitle: string;
}

export interface TeacherSettings {
  timerEnabled: boolean;
  timerSecondsPerQuestion: number;
  projectionMode: boolean;
  enabledMissions: {
    mindmap: boolean;
    light: boolean;
    sound: boolean;
    heat: boolean;
    quiz: boolean;
  };
}

export interface AppProgressState {
  studentName: string;
  studentClass: string;
  warmupAnswer: string;
  warmupShares: WarmupShare[];
  mindMapVisited: string[];
  mindMapFillCompleted: boolean;
  tasks: {
    lightClassify: boolean;
    lightPuppet: boolean;
    lightHouseShadow: boolean;
    soundNoiseHero: boolean;
    soundBand: boolean;
    heatClassify: boolean;
    heatMeltingRace: boolean;
  };
  quizRecords: Record<number, QuizAnswerRecord>;
  quizCompleted: boolean;
  savedHistory: SavedAttemptSummary[];
  teacherSettings: TeacherSettings;
}

const STORAGE_KEY = 'biet_doi_nang_luong_v1';

export const DEFAULT_APP_STATE: AppProgressState = {
  studentName: '',
  studentClass: '',
  warmupAnswer: '',
  warmupShares: [
    {
      id: 'sample-1',
      studentName: 'Minh Khôi',
      studentClass: '4A',
      message: 'Em thích nhất là thí nghiệm bóng con rối và xem đá tan trong cốc nhôm!',
      createdAt: 'Hôm nay',
    },
  ],
  mindMapVisited: [],
  mindMapFillCompleted: false,
  tasks: {
    lightClassify: false,
    lightPuppet: false,
    lightHouseShadow: false,
    soundNoiseHero: false,
    soundBand: false,
    heatClassify: false,
    heatMeltingRace: false,
  },
  quizRecords: {},
  quizCompleted: false,
  savedHistory: [],
  teacherSettings: {
    timerEnabled: false,
    timerSecondsPerQuestion: 25,
    projectionMode: false,
    enabledMissions: {
      mindmap: true,
      light: true,
      sound: true,
      heat: true,
      quiz: true,
    },
  },
};

function loadInitialState(): AppProgressState {
  if (typeof window === 'undefined') return DEFAULT_APP_STATE;
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) return DEFAULT_APP_STATE;
    const parsed = JSON.parse(raw) as Partial<AppProgressState>;
    return {
      ...DEFAULT_APP_STATE,
      ...parsed,
      tasks: {
        ...DEFAULT_APP_STATE.tasks,
        ...(parsed.tasks || {}),
      },
      teacherSettings: {
        ...DEFAULT_APP_STATE.teacherSettings,
        ...(parsed.teacherSettings || {}),
        enabledMissions: {
          ...DEFAULT_APP_STATE.teacherSettings.enabledMissions,
          ...(parsed.teacherSettings?.enabledMissions || {}),
        },
      },
    };
  } catch {
    return DEFAULT_APP_STATE;
  }
}

export function getCrystalsStatus(tasks: AppProgressState['tasks']) {
  const light = tasks.lightClassify && tasks.lightPuppet && tasks.lightHouseShadow;
  const sound = tasks.soundNoiseHero && tasks.soundBand;
  const heat = tasks.heatClassify && tasks.heatMeltingRace;
  const restored: TopicKey[] = [];
  if (light) restored.push('light');
  if (sound) restored.push('sound');
  if (heat) restored.push('heat');
  return { light, sound, heat, restored, count: restored.length };
}

export function calculateMetrics(state: AppProgressState) {
  const crystals = getCrystalsStatus(state.tasks);
  const completedTaskCount = Object.values(state.tasks).filter(Boolean).length;
  const totalTaskCount = Object.keys(state.tasks).length; // 7 interactive tasks
  const mindMapBonusStar = state.mindMapFillCompleted ? 1 : 0;

  const quizValues = Object.values(state.quizRecords);
  const quizScore = quizValues.reduce((sum, r) => sum + r.pointsAwarded, 0);
  const quizFirstTryCorrect = quizValues.filter((r) => r.firstAttemptCorrect).length;
  const quizLatestCorrect = quizValues.filter((r) => r.latestCorrect).length;

  // Stars: 1 star per sub-task (7) + 1 mind map star + 1 crystal bonus each (3) + up to 12 quiz stars
  const starsEarned = completedTaskCount + mindMapBonusStar + crystals.count + Math.floor(quizScore / 10);

  // Overall percentage for Honors ranking:
  // If user played Quiz, combine Quiz score (120 pts) + Mission completion (80 pts -> 10 per task + 10 mindmap) = 200 pts max
  // Or if they only completed Quiz, still reflects cleanly!
  const missionScore = completedTaskCount * 10 + (state.mindMapFillCompleted ? 10 : 0); // max 80
  const totalScore = quizScore + missionScore; // max 200
  const maxPossible = 200;
  const percent = Math.round((totalScore / maxPossible) * 100);

  let rankTitle = 'Nhà khoa học nhí chăm chỉ – Hãy tiếp tục khám phá!';
  if (percent >= 90) {
    rankTitle = 'Nhà khoa học nhí xuất sắc';
  } else if (percent >= 70) {
    rankTitle = 'Nhà khoa học nhí tài năng';
  } else if (percent >= 50) {
    rankTitle = 'Nhà khoa học nhí triển vọng';
  }

  return {
    crystals,
    completedTaskCount,
    totalTaskCount,
    quizScore,
    quizFirstTryCorrect,
    quizLatestCorrect,
    missionScore,
    totalScore,
    maxPossible,
    percent,
    starsEarned,
    rankTitle,
  };
}

export function useAppState() {
  const [state, setState] = useState<AppProgressState>(loadInitialState);

  useEffect(() => {
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
    } catch {
      // Ignore quota errors
    }
  }, [state]);

  const updateStudentInfo = (studentName: string, studentClass: string) => {
    setState((prev) => ({ ...prev, studentName, studentClass }));
  };

  const setWarmupAnswer = (warmupAnswer: string) => {
    setState((prev) => ({ ...prev, warmupAnswer }));
  };

  const addWarmupShare = (message: string) => {
    const trimmed = message.trim();
    if (!trimmed) return;
    setState((prev) => ({
      ...prev,
      warmupAnswer: trimmed,
      warmupShares: [
        {
          id: `share-${Date.now()}`,
          studentName: prev.studentName.trim() || 'Nhà khoa học nhí',
          studentClass: prev.studentClass.trim() || 'Lớp 4',
          message: trimmed,
          createdAt: new Date().toLocaleTimeString('vi-VN', { hour: '2-digit', minute: '2-digit' }),
        },
        ...prev.warmupShares.slice(0, 14),
      ],
    }));
  };

  const markMindMapVisited = (nodeId: string) => {
    setState((prev) => {
      if (prev.mindMapVisited.includes(nodeId)) return prev;
      return { ...prev, mindMapVisited: [...prev.mindMapVisited, nodeId] };
    });
  };

  const completeMindMapFill = () => {
    setState((prev) => ({ ...prev, mindMapFillCompleted: true }));
  };

  const completeTask = (taskKey: keyof AppProgressState['tasks']) => {
    setState((prev) => {
      if (prev.tasks[taskKey]) return prev;
      return {
        ...prev,
        tasks: {
          ...prev.tasks,
          [taskKey]: true,
        },
      };
    });
  };

  // Never double-adds points if student answers multiple times!
  const recordQuizAnswer = (questionId: number, topic: TopicKey, isCorrect: boolean) => {
    setState((prev) => {
      const existing = prev.quizRecords[questionId];
      if (!existing) {
        return {
          ...prev,
          quizRecords: {
            ...prev.quizRecords,
            [questionId]: {
              questionId,
              topic,
              firstAttemptCorrect: isCorrect,
              latestCorrect: isCorrect,
              pointsAwarded: isCorrect ? 10 : 0,
              attempts: 1,
            },
          },
        };
      }
      return {
        ...prev,
        quizRecords: {
          ...prev.quizRecords,
          [questionId]: {
            ...existing,
            latestCorrect: isCorrect || existing.latestCorrect,
            attempts: existing.attempts + 1,
          },
        },
      };
    });
  };

  const markQuizCompleted = () => {
    setState((prev) => ({ ...prev, quizCompleted: true }));
  };

  const resetQuizOnly = () => {
    setState((prev) => ({
      ...prev,
      quizRecords: {},
      quizCompleted: false,
    }));
  };

  const saveCurrentAttemptToHistory = () => {
    setState((prev) => {
      const m = calculateMetrics(prev);
      const entry: SavedAttemptSummary = {
        id: `attempt-${Date.now()}`,
        studentName: prev.studentName.trim() || 'Nhà khoa học nhí',
        studentClass: prev.studentClass.trim() || 'Lớp 4',
        completedAt: new Date().toLocaleString('vi-VN'),
        quizScore: m.quizScore,
        quizCorrectFirstTry: m.quizFirstTryCorrect,
        totalQuestions: 12,
        starsEarned: m.starsEarned,
        crystalsRestored: m.crystals.restored,
        rankTitle: m.rankTitle,
      };
      return {
        ...prev,
        savedHistory: [entry, ...prev.savedHistory.slice(0, 49)],
      };
    });
  };

  const updateTeacherSettings = (patch: Partial<TeacherSettings>) => {
    setState((prev) => ({
      ...prev,
      teacherSettings: {
        ...prev.teacherSettings,
        ...patch,
      },
    }));
  };

  const resetStudentProgress = (keepHistory = true) => {
    setState((prev) => ({
      ...DEFAULT_APP_STATE,
      teacherSettings: prev.teacherSettings,
      savedHistory: keepHistory ? prev.savedHistory : [],
      warmupShares: keepHistory ? prev.warmupShares : DEFAULT_APP_STATE.warmupShares,
    }));
  };

  const exportHistoryToCsv = () => {
    const headers = [
      'STT',
      'Học sinh',
      'Lớp',
      'Thời gian lưu',
      'Điểm Đấu trường (/120)',
      'Số câu đúng lần đầu (/12)',
      'Số sao thu thập',
      'Pha lê khôi phục',
      'Xếp hạng',
    ];
    const rows = state.savedHistory.map((item, idx) => [
      String(idx + 1),
      item.studentName,
      item.studentClass,
      item.completedAt,
      String(item.quizScore),
      String(item.quizCorrectFirstTry),
      String(item.starsEarned),
      item.crystalsRestored
        .map((c) => (c === 'light' ? 'Ánh sáng' : c === 'sound' ? 'Âm thanh' : 'Nhiệt'))
        .join(' + ') || 'Chưa có',
      item.rankTitle,
    ]);

    const csvContent =
      '\uFEFF' +
      [headers, ...rows]
        .map((row) => row.map((cell) => `"${cell.replace(/"/g, '""')}"`).join(','))
        .join('\n');

    const blob = new Blob([csvContent], { type: 'text/csv;charset=utf-8;' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.setAttribute('download', `ket-qua-biet-doi-nang-luong-${new Date().toISOString().slice(0, 10)}.csv`);
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    URL.revokeObjectURL(url);
  };

  return {
    state,
    updateStudentInfo,
    setWarmupAnswer,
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
  };
}
