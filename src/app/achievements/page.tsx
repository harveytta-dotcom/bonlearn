'use client';

import ModuleLayout from '@/components/layout/ModuleLayout';
import Card from '@/components/ui/Card';
import { useAchievements } from '@/hooks/useAchievements';
import { ALL_BADGES } from '@/types/gamification';

export default function AchievementsPage() {
  const { hasBadge, earnedBadges } = useAchievements();

  const grouped = {
    general: ALL_BADGES.filter(b => b.module === 'general'),
    math: ALL_BADGES.filter(b => b.module === 'math'),
    vietnamese: ALL_BADGES.filter(b => b.module === 'vietnamese'),
    english: ALL_BADGES.filter(b => b.module === 'english'),
    focus: ALL_BADGES.filter(b => b.module === 'focus'),
  };

  const sections = [
    { key: 'general', title: 'Chung', icon: '⭐' },
    { key: 'math', title: 'Toán', icon: '🔢' },
    { key: 'vietnamese', title: 'Tiếng Việt', icon: '📖' },
    { key: 'english', title: 'Tiếng Anh', icon: '🔤' },
    { key: 'focus', title: 'Tập trung', icon: '🎯' },
  ] as const;

  return (
    <ModuleLayout title="Thành tích" icon="🏆" backHref="/">
      <div className="max-w-3xl mx-auto">
        <div className="text-center mb-8">
          <div className="text-4xl mb-2">🏆</div>
          <div className="text-lg text-gray-600">
            Đã đạt <span className="font-bold text-yellow-600">{earnedBadges.length}</span> / {ALL_BADGES.length} huy hiệu
          </div>
        </div>

        {sections.map(({ key, title, icon }) => (
          <div key={key} className="mb-8">
            <h2 className="text-lg font-semibold text-gray-700 mb-3 flex items-center gap-2">
              <span>{icon}</span> {title}
            </h2>
            <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
              {grouped[key].map(badge => {
                const earned = hasBadge(badge.id);
                return (
                  <Card
                    key={badge.id}
                    className={`text-center ${earned ? 'bg-yellow-50 border-yellow-200' : 'opacity-50 grayscale'}`}
                  >
                    <div className="text-3xl mb-1">{badge.icon}</div>
                    <div className="font-semibold text-sm text-gray-800">{badge.name}</div>
                    <div className="text-xs text-gray-500">{badge.description}</div>
                    {earned && <div className="text-xs text-yellow-600 mt-1">✅ Đã đạt</div>}
                  </Card>
                );
              })}
            </div>
          </div>
        ))}
      </div>
    </ModuleLayout>
  );
}
