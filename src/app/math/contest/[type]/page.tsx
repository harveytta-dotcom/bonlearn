'use client';

import { useState, useEffect, use } from 'react';
import ModuleLayout from '@/components/layout/ModuleLayout';
import ExerciseWrapper from '@/components/exercises/ExerciseWrapper';
import Button from '@/components/ui/Button';
import Card from '@/components/ui/Card';
import { Question } from '@/types/questions';
import { selectQuestions } from '@/lib/questionSelector';

const contestInfo: Record<string, { name: string; icon: string; timePerQ: number; description: string }> = {
  imas: { name: 'IMAS', icon: '🏅', timePerQ: 120, description: 'Kỳ thi Toán quốc tế IMAS - 25 câu/90 phút' },
  kangaroo: { name: 'Kangaroo', icon: '🦘', timePerQ: 90, description: 'Kangaroo Math - 30 câu/75 phút' },
  sasmo: { name: 'SASMO', icon: '🌟', timePerQ: 90, description: 'SASMO - Singapore Math Olympiad' },
  seamo: { name: 'SEAMO', icon: '🌊', timePerQ: 100, description: 'SEAMO - Southeast Asian Math Olympiad' },
};

export default function ContestPage({ params }: { params: Promise<{ type: string }> }) {
  const { type } = use(params);
  const info = contestInfo[type] || { name: type, icon: '🏆', timePerQ: 90, description: '' };
  const [questions, setQuestions] = useState<Question[]>([]);
  const [started, setStarted] = useState(false);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function load() {
      // Load from all math categories and filter by contest type
      const categories = ['arithmetic', 'geometry', 'logic', 'patterns'];
      const allQuestions: Question[] = [];
      for (const cat of categories) {
        try {
          const data = await import(`@/data/questions/math/${cat}.json`);
          allQuestions.push(...(data.questions || []));
        } catch { /* skip */ }
      }
      setQuestions(allQuestions);
      setLoading(false);
    }
    load();
  }, [type]);

  if (loading) {
    return (
      <ModuleLayout title={info.name} icon={info.icon} backHref="/math">
        <div className="text-center py-20 text-gray-400">Đang tải đề thi...</div>
      </ModuleLayout>
    );
  }

  if (!started) {
    return (
      <ModuleLayout title={`Luyện thi ${info.name}`} icon={info.icon} backHref="/math">
        <div className="max-w-md mx-auto">
          <Card className="text-center">
            <div className="text-5xl mb-4">{info.icon}</div>
            <h2 className="text-xl font-bold text-gray-800 mb-2">{info.name}</h2>
            <p className="text-gray-500 mb-6">{info.description}</p>
            <div className="text-sm text-gray-400 mb-6">
              ⏱️ {info.timePerQ}s/câu • 15 câu hỏi
            </div>
            <Button size="lg" onClick={() => setStarted(true)}>Bắt đầu thi thử</Button>
          </Card>
        </div>
      </ModuleLayout>
    );
  }

  const selected = selectQuestions(questions, 15);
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
    <ModuleLayout title={`Thi thử ${info.name}`} icon={info.icon} backHref="/math">
      <ExerciseWrapper
        questions={exerciseQuestions}
        module="math"
        category={`contest_${type}`}
        timePerQuestion={info.timePerQ}
        onComplete={() => setStarted(false)}
      />
    </ModuleLayout>
  );
}
