'use client';

import { useState, useEffect, useCallback } from 'react';
import { UserProgress, SessionResult, ModuleProgress } from '@/types/progress';
import { Module } from '@/types/questions';
import { LEVELS } from '@/types/gamification';
import { loadProgress, saveProgress } from '@/lib/storage';

export function useProgress() {
  const [progress, setProgress] = useState<UserProgress>(loadProgress);

  useEffect(() => {
    setProgress(loadProgress());
  }, []);

  const save = useCallback((updated: UserProgress) => {
    // Update level based on points
    const level = LEVELS.findLast(l => updated.totalPoints >= l.minPoints);
    if (level) updated.currentLevel = level.level;

    // Update streak
    const today = new Date().toISOString().split('T')[0];
    if (updated.lastActiveDate) {
      const lastDate = new Date(updated.lastActiveDate);
      const todayDate = new Date(today);
      const diffDays = Math.floor((todayDate.getTime() - lastDate.getTime()) / (1000 * 60 * 60 * 24));
      if (diffDays === 1) {
        updated.streakDays += 1;
      } else if (diffDays > 1) {
        updated.streakDays = 1;
      }
    } else {
      updated.streakDays = 1;
    }
    updated.lastActiveDate = today;

    saveProgress(updated);
    setProgress({ ...updated });
  }, []);

  const addSessionResult = useCallback((result: SessionResult) => {
    const updated = { ...progress };
    updated.totalPoints += result.pointsEarned;
    updated.sessionsHistory = [...updated.sessionsHistory, result];

    // Update module progress
    const mod = updated.modules[result.module];
    mod.totalPoints += result.pointsEarned;
    mod.questionsAttempted += result.totalQuestions;
    mod.questionsCorrect += result.correctAnswers;
    mod.sessionsCompleted += 1;

    // Update category progress
    if (!mod.categoriesProgress[result.category]) {
      mod.categoriesProgress[result.category] = {
        category: result.category,
        questionsAttempted: 0,
        questionsCorrect: 0,
        bestScore: 0,
        lastAttempted: '',
        mastered: false,
      };
    }
    const cat = mod.categoriesProgress[result.category];
    cat.questionsAttempted += result.totalQuestions;
    cat.questionsCorrect += result.correctAnswers;
    const accuracy = (cat.questionsCorrect / cat.questionsAttempted) * 100;
    cat.bestScore = Math.max(cat.bestScore, accuracy);
    cat.lastAttempted = result.date;
    cat.mastered = accuracy >= 85 && cat.questionsAttempted >= 20;

    save(updated);
    return updated;
  }, [progress, save]);

  const getModuleProgress = useCallback((module: Module): ModuleProgress => {
    return progress.modules[module];
  }, [progress]);

  return { progress, save, addSessionResult, getModuleProgress };
}
