'use client';

import { useState, useEffect } from 'react';
import ModuleLayout from '@/components/layout/ModuleLayout';
import ExerciseWrapper from '@/components/exercises/ExerciseWrapper';
import Card from '@/components/ui/Card';
import Button from '@/components/ui/Button';
import { Question } from '@/types/questions';
import { selectQuestions } from '@/lib/questionSelector';
import { useProgress } from '@/hooks/useProgress';

export default function MathDailyPage() {
  const { progress } = useProgress();
  const [questions, setQuestions] = useState<Question[]>([]);
  const [started, setStarted] = useState(false);
  const [loading, setLoading] = useState(true);

  const today = new Date().toISOString().split('T')[0];
  const completed = progress.dailyChallengeCompleted[today];

  useEffect(() => {
    async function load() {
      const categories = ['arithmetic', 'geometry', 'logic', 'patterns'];
      const all: Question[] = [];
      for (const cat of categories) {
        try {
          const data = await import(`@/data/questions/math/${cat}.json`);
          all.push(...(data.questions || []));
        } catch { /* skip */ }
      }
      setQuestions(all);
      setLoading(false);
    }
    load();
  }, []);

  if (loading) {
    return (
      <ModuleLayout title="Thử thách hàng ngày" icon="🔥" backHref="/math">
        <div className="text-center py-20 text-gray-400">Đang tải...</div>
      </ModuleLayout>
    );
  }

  if (completed && !started) {
    return (
      <ModuleLayout title="Thử thách hàng ngày" icon="🔥" backHref="/math">
        <div className="max-w-md mx-auto">
          <Card className="text-center bg-green-50">
            <div className="text-5xl mb-3">✅</div>
            <h2 className="text-xl font-bold text-gray-800 mb-2">Đã hoàn thành!</h2>
            <p className="text-gray-500">Bạn đã hoàn thành thử thách hôm nay. Quay lại ngày mai nhé!</p>
          </Card>
        </div>
      </ModuleLayout>
    );
  }

  if (!started) {
    return (
      <ModuleLayout title="Thử thách hàng ngày" icon="🔥" backHref="/math">
        <div className="max-w-md mx-auto">
          <Card className="text-center bg-gradient-to-r from-red-50 to-orange-50">
            <div className="text-5xl mb-3">🔥</div>
            <h2 className="text-xl font-bold text-gray-800 mb-2">Thử thách hôm nay</h2>
            <p className="text-gray-500 mb-4">5 câu hỏi - Trộn tất cả các dạng - Bonus +30 điểm!</p>
            <Button size="lg" onClick={() => setStarted(true)}>Bắt đầu!</Button>
          </Card>
        </div>
      </ModuleLayout>
    );
  }

  const selected = selectQuestions(questions, 5);
  const exerciseQuestions = selected.map(q => ({
    id: q.id,
    question: q.question,
    options: q.options || [],
    correctAnswer: q.options ? q.options.indexOf(q.correctAnswer as string) : 0,
    explanation: q.explanation,
    difficulty: q.difficulty,
    hint: q.hint,
  }));

  return (
    <ModuleLayout title="Thử thách hàng ngày" icon="🔥" backHref="/math">
      <ExerciseWrapper
        questions={exerciseQuestions}
        module="math"
        category="daily"
        onComplete={() => setStarted(false)}
      />
    </ModuleLayout>
  );
}
