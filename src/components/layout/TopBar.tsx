'use client';

import { useProgress } from '@/hooks/useProgress';
import { LEVELS } from '@/types/gamification';

export default function TopBar() {
  const { progress } = useProgress();
  const levelInfo = LEVELS.find(l => l.level === progress.currentLevel) || LEVELS[0];
  const nextLevel = LEVELS.find(l => l.level === progress.currentLevel + 1);
  const progressToNext = nextLevel
    ? ((progress.totalPoints - levelInfo.minPoints) / (nextLevel.minPoints - levelInfo.minPoints)) * 100
    : 100;

  return (
    <header className="fixed top-0 left-20 lg:left-56 right-0 h-16 bg-white/80 backdrop-blur-md border-b border-gray-100 z-30 flex items-center justify-between px-6">
      <div className="flex items-center gap-4">
        <div className="flex items-center gap-2">
          <span className="text-2xl">⭐</span>
          <span className="font-bold text-lg text-yellow-600">{progress.totalPoints.toLocaleString()}</span>
        </div>
        <div className="hidden sm:flex items-center gap-2">
          <div className="w-32 h-2 bg-gray-200 rounded-full overflow-hidden">
            <div
              className="h-full bg-gradient-to-r from-blue-400 to-blue-600 rounded-full transition-all duration-500"
              style={{ width: `${Math.min(progressToNext, 100)}%` }}
            />
          </div>
          <span className="text-xs text-gray-500">Lv.{progress.currentLevel}</span>
        </div>
      </div>
      <div className="flex items-center gap-4">
        {progress.streakDays > 0 && (
          <div className="flex items-center gap-1 bg-orange-50 px-3 py-1 rounded-full">
            <span>🔥</span>
            <span className="font-semibold text-orange-600 text-sm">{progress.streakDays}</span>
          </div>
        )}
        <div className="flex items-center gap-2 bg-purple-50 px-3 py-1.5 rounded-full">
          <span className="text-sm">{levelInfo.name}</span>
        </div>
      </div>
    </header>
  );
}
