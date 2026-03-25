import { Module } from './questions';

export interface SessionResult {
  id: string;
  module: Module;
  category: string;
  date: string; // ISO string
  totalQuestions: number;
  correctAnswers: number;
  timeSpentSeconds: number;
  pointsEarned: number;
  difficulty: number;
}

export interface ModuleProgress {
  module: Module;
  level: number;
  totalPoints: number;
  questionsAttempted: number;
  questionsCorrect: number;
  sessionsCompleted: number;
  categoriesProgress: Record<string, CategoryProgress>;
}

export interface CategoryProgress {
  category: string;
  questionsAttempted: number;
  questionsCorrect: number;
  bestScore: number;
  lastAttempted: string;
  mastered: boolean; // >85% accuracy
}

export interface UserProgress {
  name: string;
  avatarId: number;
  totalPoints: number;
  currentLevel: number;
  modules: Record<Module, ModuleProgress>;
  streakDays: number;
  lastActiveDate: string;
  sessionsHistory: SessionResult[];
  dailyChallengeCompleted: Record<string, boolean>; // date -> completed
}
