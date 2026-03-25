'use client';

import { useState, useEffect, useCallback } from 'react';
import { ALL_BADGES, EarnedBadge, Badge } from '@/types/gamification';
import { UserProgress } from '@/types/progress';
import { loadBadges, saveBadges } from '@/lib/storage';

export function useAchievements() {
  const [earnedBadges, setEarnedBadges] = useState<EarnedBadge[]>([]);

  useEffect(() => {
    setEarnedBadges(loadBadges());
  }, []);

  const checkAndAward = useCallback((progress: UserProgress): Badge[] => {
    const currentBadges = loadBadges();
    const earnedIds = new Set(currentBadges.map(b => b.badgeId));
    const newBadges: Badge[] = [];

    for (const badge of ALL_BADGES) {
      if (earnedIds.has(badge.id)) continue;

      const { condition } = badge;
      let earned = false;

      switch (condition.type) {
        case 'streak':
          earned = progress.streakDays >= condition.threshold;
          break;
        case 'points':
          earned = progress.totalPoints >= condition.threshold;
          break;
        case 'correct_count': {
          if (condition.category) {
            // Sum across all modules for this category
            let total = 0;
            for (const mod of Object.values(progress.modules)) {
              const cat = mod.categoriesProgress[condition.category];
              if (cat) total += cat.questionsCorrect;
            }
            earned = total >= condition.threshold;
          } else {
            const total = Object.values(progress.modules).reduce((s, m) => s + m.questionsCorrect, 0);
            earned = total >= condition.threshold;
          }
          break;
        }
        case 'sessions': {
          const total = Object.values(progress.modules).reduce((s, m) => s + m.sessionsCompleted, 0);
          earned = total >= condition.threshold;
          break;
        }
        case 'perfect_score': {
          const perfectCount = progress.sessionsHistory.filter(
            s => s.correctAnswers === s.totalQuestions && s.totalQuestions >= 10
          ).length;
          earned = perfectCount >= condition.threshold;
          break;
        }
      }

      if (earned) {
        newBadges.push(badge);
        currentBadges.push({ badgeId: badge.id, earnedDate: new Date().toISOString() });
      }
    }

    if (newBadges.length > 0) {
      saveBadges(currentBadges);
      setEarnedBadges(currentBadges);
    }

    return newBadges;
  }, []);

  const hasBadge = useCallback((badgeId: string) => {
    return earnedBadges.some(b => b.badgeId === badgeId);
  }, [earnedBadges]);

  return { earnedBadges, checkAndAward, hasBadge, allBadges: ALL_BADGES };
}
