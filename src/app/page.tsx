'use client';

import Link from 'next/link';
import Card from '@/components/ui/Card';
import { useProgress } from '@/hooks/useProgress';
import { LEVELS } from '@/types/gamification';

const modules = [
  {
    href: '/focus',
    icon: '🎯',
    title: 'Rèn Tập Trung',
    description: 'Schulte, Lật thẻ, Tìm quy luật',
    color: 'from-purple-400 to-purple-600',
    bgLight: 'bg-purple-50',
  },
  {
    href: '/math',
    icon: '🔢',
    title: 'Toán Tư Duy',
    description: 'Số học, Hình học, Logic, Quy luật',
    color: 'from-blue-400 to-blue-600',
    bgLight: 'bg-blue-50',
  },
  {
    href: '/vietnamese',
    icon: '📖',
    title: 'Tiếng Việt',
    description: 'Đọc hiểu, Từ vựng, Ngữ pháp',
    color: 'from-green-400 to-green-600',
    bgLight: 'bg-green-50',
  },
  {
    href: '/english',
    icon: '🔤',
    title: 'Tiếng Anh',
    description: 'Vocabulary, Reading, Grammar',
    color: 'from-orange-400 to-orange-600',
    bgLight: 'bg-orange-50',
  },
];

export default function Dashboard() {
  const { progress, getModuleProgress } = useProgress();
  const levelInfo = LEVELS.find(l => l.level === progress.currentLevel) || LEVELS[0];

  return (
    <div className="max-w-4xl mx-auto">
      {/* Welcome Section */}
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-gray-800 mb-2">
          Xin chào, {progress.name}! 👋
        </h1>
        <p className="text-gray-500">
          {levelInfo.name} - Level {progress.currentLevel}
        </p>
      </div>

      {/* Quick Stats */}
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 mb-8">
        <Card className="text-center">
          <div className="text-2xl mb-1">⭐</div>
          <div className="text-xl font-bold text-yellow-600">{progress.totalPoints.toLocaleString()}</div>
          <div className="text-xs text-gray-400">Tổng điểm</div>
        </Card>
        <Card className="text-center">
          <div className="text-2xl mb-1">🔥</div>
          <div className="text-xl font-bold text-orange-600">{progress.streakDays}</div>
          <div className="text-xs text-gray-400">Ngày liên tục</div>
        </Card>
        <Card className="text-center">
          <div className="text-2xl mb-1">✅</div>
          <div className="text-xl font-bold text-green-600">
            {Object.values(progress.modules).reduce((s, m) => s + m.questionsCorrect, 0)}
          </div>
          <div className="text-xs text-gray-400">Câu đúng</div>
        </Card>
        <Card className="text-center">
          <div className="text-2xl mb-1">📚</div>
          <div className="text-xl font-bold text-blue-600">
            {Object.values(progress.modules).reduce((s, m) => s + m.sessionsCompleted, 0)}
          </div>
          <div className="text-xs text-gray-400">Buổi học</div>
        </Card>
      </div>

      {/* Module Cards */}
      <h2 className="text-xl font-bold text-gray-700 mb-4">Chọn môn học</h2>
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-5 mb-8">
        {modules.map((mod) => {
          const moduleKey = mod.href.slice(1) as 'math' | 'vietnamese' | 'english' | 'focus';
          const modProgress = getModuleProgress(moduleKey);
          const accuracy = modProgress.questionsAttempted > 0
            ? Math.round((modProgress.questionsCorrect / modProgress.questionsAttempted) * 100)
            : 0;

          return (
            <Link key={mod.href} href={mod.href}>
              <Card hoverable className="overflow-hidden">
                <div className="flex items-start gap-4">
                  <div className={`w-14 h-14 rounded-2xl ${mod.bgLight} flex items-center justify-center text-3xl shrink-0`}>
                    {mod.icon}
                  </div>
                  <div className="flex-1 min-w-0">
                    <h3 className="font-bold text-gray-800 text-lg">{mod.title}</h3>
                    <p className="text-sm text-gray-400 mb-3">{mod.description}</p>
                    <div className="flex items-center gap-3 text-xs text-gray-500">
                      <span>{modProgress.sessionsCompleted} buổi</span>
                      <span>•</span>
                      <span>{accuracy}% đúng</span>
                      <span>•</span>
                      <span>{modProgress.totalPoints} điểm</span>
                    </div>
                    {modProgress.questionsAttempted > 0 && (
                      <div className="mt-2 w-full h-1.5 bg-gray-100 rounded-full overflow-hidden">
                        <div
                          className={`h-full rounded-full bg-gradient-to-r ${mod.color}`}
                          style={{ width: `${Math.min(accuracy, 100)}%` }}
                        />
                      </div>
                    )}
                  </div>
                </div>
              </Card>
            </Link>
          );
        })}
      </div>

      {/* Daily Tip */}
      <Card className="bg-gradient-to-r from-indigo-50 to-purple-50 border-indigo-100">
        <div className="flex items-center gap-3">
          <span className="text-3xl">💡</span>
          <div>
            <h3 className="font-semibold text-indigo-800">Mẹo học tập</h3>
            <p className="text-sm text-indigo-600">
              Học đều đặn mỗi ngày 15-20 phút sẽ hiệu quả hơn học dồn một lần. Hãy giữ streak nhé!
            </p>
          </div>
        </div>
      </Card>
    </div>
  );
}
