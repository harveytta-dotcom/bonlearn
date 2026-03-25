import { UserProgress, ModuleProgress } from '@/types/progress';
import { EarnedBadge } from '@/types/gamification';
import { Module } from '@/types/questions';

const STORAGE_KEY = 'edu_grade3_progress';
const BADGES_KEY = 'edu_grade3_badges';

function createDefaultModuleProgress(module: Module): ModuleProgress {
  return {
    module,
    level: 1,
    totalPoints: 0,
    questionsAttempted: 0,
    questionsCorrect: 0,
    sessionsCompleted: 0,
    categoriesProgress: {},
  };
}

export function getDefaultProgress(): UserProgress {
  return {
    name: 'Bon',
    avatarId: 1,
    totalPoints: 0,
    currentLevel: 1,
    modules: {
      math: createDefaultModuleProgress('math'),
      vietnamese: createDefaultModuleProgress('vietnamese'),
      english: createDefaultModuleProgress('english'),
      focus: createDefaultModuleProgress('focus'),
    },
    streakDays: 0,
    lastActiveDate: '',
    sessionsHistory: [],
    dailyChallengeCompleted: {},
  };
}

export function loadProgress(): UserProgress {
  if (typeof window === 'undefined') return getDefaultProgress();
  try {
    const data = localStorage.getItem(STORAGE_KEY);
    if (!data) return getDefaultProgress();
    return JSON.parse(data) as UserProgress;
  } catch {
    return getDefaultProgress();
  }
}

export function saveProgress(progress: UserProgress): void {
  if (typeof window === 'undefined') return;
  localStorage.setItem(STORAGE_KEY, JSON.stringify(progress));
}

export function loadBadges(): EarnedBadge[] {
  if (typeof window === 'undefined') return [];
  try {
    const data = localStorage.getItem(BADGES_KEY);
    if (!data) return [];
    return JSON.parse(data) as EarnedBadge[];
  } catch {
    return [];
  }
}

export function saveBadges(badges: EarnedBadge[]): void {
  if (typeof window === 'undefined') return;
  localStorage.setItem(BADGES_KEY, JSON.stringify(badges));
}

export function resetProgress(): void {
  if (typeof window === 'undefined') return;
  localStorage.removeItem(STORAGE_KEY);
  localStorage.removeItem(BADGES_KEY);
}
