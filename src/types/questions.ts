export type QuestionFormat = 'multiple_choice' | 'short_answer' | 'fill_in_blank' | 'ordering' | 'matching';
export type Difficulty = 1 | 2 | 3;
export type Module = 'math' | 'vietnamese' | 'english' | 'focus';

export interface Question {
  id: string;
  module: Module;
  category: string;
  subcategory?: string;
  difficulty: Difficulty;
  format: QuestionFormat;
  question: string;
  options?: string[];
  correctAnswer: string | string[];
  explanation?: string;
  hint?: string;
  imageUrl?: string;
  tags?: string[];
  contestType?: string; // IMAS, Kangaroo, SASMO, SEAMO, AMC8
}

export interface QuestionBank {
  module: Module;
  category: string;
  questions: Question[];
}
