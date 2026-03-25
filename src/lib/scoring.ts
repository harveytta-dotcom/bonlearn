import { Difficulty } from '@/types/questions';

const POINTS_BY_DIFFICULTY: Record<Difficulty, number> = {
  1: 10,
  2: 20,
  3: 30,
};

const SPEED_BONUS = 5;
const NO_HINT_BONUS = 3;
const PERFECT_SCORE_BONUS = 50;
const DAILY_CHALLENGE_BONUS = 30;

export function calculateQuestionPoints(
  difficulty: Difficulty,
  isCorrect: boolean,
  timeSpent: number,
  timeLimit: number,
  usedHint: boolean
): number {
  if (!isCorrect) return 0;

  let points = POINTS_BY_DIFFICULTY[difficulty];

  // Speed bonus: answered in less than 50% of time limit
  if (timeSpent < timeLimit * 0.5) {
    points += SPEED_BONUS;
  }

  // No hint bonus
  if (!usedHint) {
    points += NO_HINT_BONUS;
  }

  return points;
}

export function calculateSessionPoints(
  correct: number,
  total: number,
  basePoints: number,
  streakDays: number,
  isDailyChallenge: boolean
): number {
  let points = basePoints;

  // Perfect score bonus
  if (correct === total && total >= 10) {
    points += PERFECT_SCORE_BONUS;
  }

  // Daily challenge bonus
  if (isDailyChallenge) {
    points += DAILY_CHALLENGE_BONUS;
  }

  // Streak bonus
  points += streakDays * 2;

  return points;
}

export function getAccuracyPercent(correct: number, total: number): number {
  if (total === 0) return 0;
  return Math.round((correct / total) * 100);
}

export function getStarRating(accuracy: number): number {
  if (accuracy >= 90) return 3;
  if (accuracy >= 70) return 2;
  if (accuracy >= 50) return 1;
  return 0;
}
