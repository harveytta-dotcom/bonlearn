import { Question, Difficulty } from '@/types/questions';

export function selectQuestions(
  bank: Question[],
  count: number,
  difficulty?: Difficulty,
  category?: string
): Question[] {
  let filtered = [...bank];

  if (difficulty) {
    filtered = filtered.filter(q => q.difficulty === difficulty);
  }

  if (category) {
    filtered = filtered.filter(q => q.category === category);
  }

  // Shuffle using Fisher-Yates
  for (let i = filtered.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [filtered[i], filtered[j]] = [filtered[j], filtered[i]];
  }

  return filtered.slice(0, count);
}

export function shuffleArray<T>(array: T[]): T[] {
  const shuffled = [...array];
  for (let i = shuffled.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [shuffled[i], shuffled[j]] = [shuffled[j], shuffled[i]];
  }
  return shuffled;
}

const LETTER_TO_INDEX: Record<string, number> = { A: 0, B: 1, C: 2, D: 3 };

export function letterToIndex(letter: string): number {
  return LETTER_TO_INDEX[letter.toUpperCase()] ?? 0;
}
