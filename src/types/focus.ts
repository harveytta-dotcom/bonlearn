export interface FocusLevel {
  level: number;
  name: string;
  schulteSize: number;
  schulteTarget: number; // target seconds
  memoryPairs: number;
  patternLength: number;
}

export const FOCUS_LEVELS: FocusLevel[] = [
  { level: 1, name: 'Mắt tinh tai thính', schulteSize: 3, schulteTarget: 30, memoryPairs: 6, patternLength: 3 },
  { level: 2, name: 'Người quan sát', schulteSize: 4, schulteTarget: 45, memoryPairs: 8, patternLength: 4 },
  { level: 3, name: 'Tập trung cao', schulteSize: 5, schulteTarget: 60, memoryPairs: 12, patternLength: 5 },
  { level: 4, name: 'Siêu tập trung', schulteSize: 5, schulteTarget: 40, memoryPairs: 15, patternLength: 6 },
  { level: 5, name: 'Bậc thầy tập trung', schulteSize: 7, schulteTarget: 60, memoryPairs: 18, patternLength: 7 },
];

export interface SchulteResult {
  size: number;
  timeSeconds: number;
  errors: number;
  date: string;
}

export interface MemoryResult {
  pairs: number;
  attempts: number;
  perfectMatches: number;
  timeSeconds: number;
  date: string;
}

export interface PatternResult {
  length: number;
  correct: boolean;
  timeSeconds: number;
  date: string;
}
