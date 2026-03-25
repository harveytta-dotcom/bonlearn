export interface Badge {
  id: string;
  name: string;
  description: string;
  icon: string; // emoji
  module: 'general' | 'math' | 'vietnamese' | 'english' | 'focus';
  condition: BadgeCondition;
}

export interface BadgeCondition {
  type: 'streak' | 'points' | 'correct_count' | 'sessions' | 'perfect_score' | 'speed' | 'mastery';
  threshold: number;
  category?: string;
}

export interface EarnedBadge {
  badgeId: string;
  earnedDate: string;
}

export interface LevelInfo {
  level: number;
  name: string;
  minPoints: number;
  maxPoints: number;
}

export const LEVELS: LevelInfo[] = [
  { level: 1, name: 'Người mới bắt đầu', minPoints: 0, maxPoints: 99 },
  { level: 2, name: 'Học trò chăm chỉ', minPoints: 100, maxPoints: 299 },
  { level: 3, name: 'Ngôi sao nhỏ', minPoints: 300, maxPoints: 599 },
  { level: 4, name: 'Nhà thám hiểm', minPoints: 600, maxPoints: 999 },
  { level: 5, name: 'Chiến binh tri thức', minPoints: 1000, maxPoints: 1499 },
  { level: 6, name: 'Người hùng học tập', minPoints: 1500, maxPoints: 2199 },
  { level: 7, name: 'Phù thủy thông minh', minPoints: 2200, maxPoints: 2999 },
  { level: 8, name: 'Hiệp sĩ trí tuệ', minPoints: 3000, maxPoints: 3999 },
  { level: 9, name: 'Thiên tài nhí', minPoints: 4000, maxPoints: 5499 },
  { level: 10, name: 'Vua học giỏi', minPoints: 5500, maxPoints: 7499 },
  { level: 11, name: 'Siêu sao', minPoints: 7500, maxPoints: 9999 },
  { level: 12, name: 'Nhà vô địch', minPoints: 10000, maxPoints: 13499 },
  { level: 13, name: 'Huyền thoại', minPoints: 13500, maxPoints: 17999 },
  { level: 14, name: 'Bậc thầy', minPoints: 18000, maxPoints: 22999 },
  { level: 15, name: 'Thần đồng', minPoints: 23000, maxPoints: 28999 },
  { level: 16, name: 'Trạng nguyên', minPoints: 29000, maxPoints: 34999 },
  { level: 17, name: 'Tiến sĩ nhí', minPoints: 35000, maxPoints: 40999 },
  { level: 18, name: 'Giáo sư tí hon', minPoints: 41000, maxPoints: 46999 },
  { level: 19, name: 'Nhà thông thái', minPoints: 47000, maxPoints: 49999 },
  { level: 20, name: 'Đại Sư', minPoints: 50000, maxPoints: Infinity },
];

export const ALL_BADGES: Badge[] = [
  // General
  { id: 'streak_3', name: 'Siêng năng', description: 'Học liên tục 3 ngày', icon: '🔥', module: 'general', condition: { type: 'streak', threshold: 3 } },
  { id: 'streak_7', name: 'Kiên trì', description: 'Học liên tục 7 ngày', icon: '💪', module: 'general', condition: { type: 'streak', threshold: 7 } },
  { id: 'streak_30', name: 'Không gì cản nổi', description: 'Học liên tục 30 ngày', icon: '👑', module: 'general', condition: { type: 'streak', threshold: 30 } },
  { id: 'points_1000', name: 'Ngàn điểm', description: 'Đạt 1,000 điểm', icon: '⭐', module: 'general', condition: { type: 'points', threshold: 1000 } },
  { id: 'points_5000', name: 'Năm ngàn', description: 'Đạt 5,000 điểm', icon: '🌟', module: 'general', condition: { type: 'points', threshold: 5000 } },
  { id: 'points_10000', name: 'Vạn điểm', description: 'Đạt 10,000 điểm', icon: '💫', module: 'general', condition: { type: 'points', threshold: 10000 } },
  { id: 'correct_100', name: 'Trăm câu đúng', description: 'Trả lời đúng 100 câu', icon: '✅', module: 'general', condition: { type: 'correct_count', threshold: 100 } },
  { id: 'correct_500', name: 'Năm trăm câu', description: 'Trả lời đúng 500 câu', icon: '🎯', module: 'general', condition: { type: 'correct_count', threshold: 500 } },
  { id: 'sessions_10', name: 'Thường xuyên', description: 'Hoàn thành 10 buổi học', icon: '📚', module: 'general', condition: { type: 'sessions', threshold: 10 } },
  { id: 'perfect_5', name: 'Hoàn hảo', description: 'Đạt 10/10 năm lần', icon: '💎', module: 'general', condition: { type: 'perfect_score', threshold: 5 } },

  // Math
  { id: 'math_star', name: 'Ngôi sao Số học', description: 'Đúng 50 câu Số học', icon: '🔢', module: 'math', condition: { type: 'correct_count', threshold: 50, category: 'arithmetic' } },
  { id: 'math_geo', name: 'Thám hiểm Hình học', description: 'Đúng 50 câu Hình học', icon: '📐', module: 'math', condition: { type: 'correct_count', threshold: 50, category: 'geometry' } },
  { id: 'math_logic', name: 'Bậc thầy Logic', description: 'Đúng 50 câu Logic', icon: '🧩', module: 'math', condition: { type: 'correct_count', threshold: 50, category: 'logic' } },
  { id: 'math_speed', name: 'Nhanh như chớp', description: 'Trả lời đúng trong 30 giây', icon: '⚡', module: 'math', condition: { type: 'speed', threshold: 30 } },

  // Vietnamese
  { id: 'vn_vocab', name: 'Vua Từ vựng', description: 'Đúng 50 câu Từ vựng', icon: '📝', module: 'vietnamese', condition: { type: 'correct_count', threshold: 50, category: 'vocabulary' } },
  { id: 'vn_reading', name: 'Mọt sách', description: 'Đúng 30 bài Đọc hiểu', icon: '📖', module: 'vietnamese', condition: { type: 'correct_count', threshold: 30, category: 'reading' } },
  { id: 'vn_grammar', name: 'Nhà Ngữ pháp', description: 'Đúng 50 câu Ngữ pháp', icon: '✏️', module: 'vietnamese', condition: { type: 'correct_count', threshold: 50, category: 'grammar' } },

  // English
  { id: 'en_word', name: 'Word Collector', description: 'Đúng 50 câu Vocabulary', icon: '🔤', module: 'english', condition: { type: 'correct_count', threshold: 50, category: 'vocabulary' } },
  { id: 'en_sentence', name: 'Sentence Builder', description: 'Đúng 30 câu Sentences', icon: '📋', module: 'english', condition: { type: 'correct_count', threshold: 30, category: 'sentences' } },
  { id: 'en_grammar', name: 'Grammar Guru', description: 'Đúng 50 câu Grammar', icon: '📏', module: 'english', condition: { type: 'correct_count', threshold: 50, category: 'grammar' } },

  // Focus
  { id: 'focus_eye', name: 'Mắt tinh', description: 'Schulte 5x5 dưới 60 giây', icon: '👁️', module: 'focus', condition: { type: 'speed', threshold: 60, category: 'schulte' } },
  { id: 'focus_memory', name: 'Trí nhớ siêu phàm', description: 'Lật 24 thẻ không sai lần nào', icon: '🧠', module: 'focus', condition: { type: 'perfect_score', threshold: 1, category: 'memory' } },
  { id: 'focus_speed', name: 'Tốc độ ánh sáng', description: 'Schulte 5x5 dưới 40 giây', icon: '💨', module: 'focus', condition: { type: 'speed', threshold: 40, category: 'schulte' } },
];
