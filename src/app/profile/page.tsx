'use client';

import ModuleLayout from '@/components/layout/ModuleLayout';
import Card from '@/components/ui/Card';
import Button from '@/components/ui/Button';
import { useProgress } from '@/hooks/useProgress';
import { useAchievements } from '@/hooks/useAchievements';
import { LEVELS } from '@/types/gamification';
import { getAccuracyPercent } from '@/lib/scoring';
import { resetProgress } from '@/lib/storage';
import { useState } from 'react';

export default function ProfilePage() {
  const { progress } = useProgress();
  const { earnedBadges } = useAchievements();
  const [showReset, setShowReset] = useState(false);
  const levelInfo = LEVELS.find(l => l.level === progress.currentLevel) || LEVELS[0];
  const nextLevel = LEVELS.find(l => l.level === progress.currentLevel + 1);

  const totalCorrect = Object.values(progress.modules).reduce((s, m) => s + m.questionsCorrect, 0);
  const totalAttempted = Object.values(progress.modules).reduce((s, m) => s + m.questionsAttempted, 0);
  const totalSessions = Object.values(progress.modules).reduce((s, m) => s + m.sessionsCompleted, 0);

  const moduleStats = [
    { name: 'Toán', icon: '🔢', mod: progress.modules.math },
    { name: 'Tiếng Việt', icon: '📖', mod: progress.modules.vietnamese },
    { name: 'Tiếng Anh', icon: '🔤', mod: progress.modules.english },
    { name: 'Tập trung', icon: '🎯', mod: progress.modules.focus },
  ];

  return (
    <ModuleLayout title="Hồ sơ" icon="👤" backHref="/">
      <div className="max-w-2xl mx-auto">
        {/* Profile Header */}
        <Card className="text-center mb-6 bg-gradient-to-r from-blue-50 to-purple-50">
          <div className="text-6xl mb-3">👦</div>
          <h2 className="text-2xl font-bold text-gray-800">{progress.name}</h2>
          <div className="text-purple-600 font-semibold">{levelInfo.name} - Level {progress.currentLevel}</div>
          {nextLevel && (
            <div className="mt-3">
              <div className="w-48 mx-auto h-2 bg-gray-200 rounded-full overflow-hidden">
                <div
                  className="h-full bg-gradient-to-r from-blue-400 to-purple-500 rounded-full"
                  style={{
                    width: `${((progress.totalPoints - levelInfo.minPoints) / (nextLevel.minPoints - levelInfo.minPoints)) * 100}%`,
                  }}
                />
              </div>
              <div className="text-xs text-gray-400 mt-1">
                {progress.totalPoints.toLocaleString()} / {nextLevel.minPoints.toLocaleString()} điểm
              </div>
            </div>
          )}
        </Card>

        {/* Overview Stats */}
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 mb-6">
          <Card className="text-center">
            <div className="text-lg font-bold text-yellow-600">{progress.totalPoints.toLocaleString()}</div>
            <div className="text-xs text-gray-400">Tổng điểm</div>
          </Card>
          <Card className="text-center">
            <div className="text-lg font-bold text-green-600">{totalCorrect}</div>
            <div className="text-xs text-gray-400">Câu đúng</div>
          </Card>
          <Card className="text-center">
            <div className="text-lg font-bold text-blue-600">{getAccuracyPercent(totalCorrect, totalAttempted)}%</div>
            <div className="text-xs text-gray-400">Độ chính xác</div>
          </Card>
          <Card className="text-center">
            <div className="text-lg font-bold text-purple-600">{totalSessions}</div>
            <div className="text-xs text-gray-400">Buổi học</div>
          </Card>
        </div>

        {/* Per Module Stats */}
        <h3 className="text-lg font-semibold text-gray-700 mb-3">Thống kê theo môn</h3>
        <div className="space-y-3 mb-6">
          {moduleStats.map(({ name, icon, mod }) => (
            <Card key={name}>
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <span className="text-2xl">{icon}</span>
                  <div>
                    <div className="font-semibold text-gray-800">{name}</div>
                    <div className="text-xs text-gray-400">
                      {mod.sessionsCompleted} buổi • {mod.questionsCorrect}/{mod.questionsAttempted} câu đúng
                    </div>
                  </div>
                </div>
                <div className="text-right">
                  <div className="font-bold text-sm text-blue-600">
                    {getAccuracyPercent(mod.questionsCorrect, mod.questionsAttempted)}%
                  </div>
                  <div className="text-xs text-gray-400">{mod.totalPoints} điểm</div>
                </div>
              </div>
            </Card>
          ))}
        </div>

        {/* Badges Count */}
        <Card className="text-center mb-6">
          <div className="text-2xl mb-1">🏆</div>
          <div className="text-lg font-bold text-yellow-600">{earnedBadges.length} huy hiệu</div>
          <div className="text-xs text-gray-400">đã đạt được</div>
        </Card>

        {/* Reset */}
        <div className="text-center">
          {!showReset ? (
            <button
              onClick={() => setShowReset(true)}
              className="text-sm text-gray-400 hover:text-red-400 transition-colors"
            >
              Đặt lại tiến trình
            </button>
          ) : (
            <Card className="bg-red-50 border-red-200">
              <p className="text-sm text-red-600 mb-3">Bạn có chắc muốn xoá toàn bộ tiến trình?</p>
              <div className="flex gap-3 justify-center">
                <Button variant="danger" size="sm" onClick={() => { resetProgress(); window.location.reload(); }}>
                  Xoá hết
                </Button>
                <Button variant="secondary" size="sm" onClick={() => setShowReset(false)}>
                  Huỷ
                </Button>
              </div>
            </Card>
          )}
        </div>
      </div>
    </ModuleLayout>
  );
}
