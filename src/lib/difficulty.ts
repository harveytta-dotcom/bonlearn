import { Difficulty } from '@/types/questions';
import { CategoryProgress } from '@/types/progress';

export function getRecommendedDifficulty(progress?: CategoryProgress): Difficulty {
  if (!progress || progress.questionsAttempted < 5) return 1;

  const accuracy = progress.questionsCorrect / progress.questionsAttempted;

  if (accuracy >= 0.85) return 3;
  if (accuracy >= 0.6) return 2;
  return 1;
}

export function getDifficultyLabel(difficulty: Difficulty): string {
  const labels: Record<Difficulty, string> = {
    1: 'Dễ',
    2: 'Trung bình',
    3: 'Khó',
  };
  return labels[difficulty];
}

export function getDifficultyColor(difficulty: Difficulty): string {
  const colors: Record<Difficulty, string> = {
    1: 'text-green-500',
    2: 'text-yellow-500',
    3: 'text-red-500',
  };
  return colors[difficulty];
}
