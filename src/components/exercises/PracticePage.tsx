'use client';

import { useState, useEffect } from 'react';
import ModuleLayout from '@/components/layout/ModuleLayout';
import ExerciseWrapper from '@/components/exercises/ExerciseWrapper';
import Button from '@/components/ui/Button';
import Card from '@/components/ui/Card';
import { Question, Module } from '@/types/questions';
import { selectQuestions } from '@/lib/questionSelector';

interface PracticePageProps {
  title: string;
  icon: string;
  backHref: string;
  module: Module;
  category: string;
  dataPath: string;
}

export default function PracticePage({ title, icon, backHref, module, category, dataPath }: PracticePageProps) {
  const [questions, setQuestions] = useState<Question[]>([]);
  const [loading, setLoading] = useState(true);
  const [difficulty, setDifficulty] = useState<1 | 2 | 3>(1);
  const [started, setStarted] = useState(false);
  const [questionCount, setQuestionCount] = useState(10);

  useEffect(() => {
    async function loadQuestions() {
      try {
        const data = await import(`@/data/questions/${dataPath}.json`);
        setQuestions(data.questions || []);
      } catch {
        setQuestions([]);
      }
      setLoading(false);
    }
    loadQuestions();
  }, [dataPath]);

  if (loading) {
    return (
      <ModuleLayout title={title} icon={icon} backHref={backHref}>
        <div className="text-center py-20 text-gray-400">Đang tải câu hỏi...</div>
      </ModuleLayout>
    );
  }

  if (!started) {
    const available = questions.filter(q => q.difficulty === difficulty).length;
    return (
      <ModuleLayout title={title} icon={icon} backHref={backHref}>
        <div className="max-w-md mx-auto">
          <Card className="text-center">
            <h2 className="text-lg font-semibold text-gray-700 mb-4">Cài đặt bài luyện</h2>

            <div className="mb-6">
              <label className="text-sm text-gray-500 mb-2 block">Độ khó</label>
              <div className="flex gap-3 justify-center">
                {([1, 2, 3] as const).map(d => (
                  <button
                    key={d}
                    onClick={() => setDifficulty(d)}
                    className={`px-4 py-2 rounded-xl font-semibold transition-all ${
                      difficulty === d
                        ? d === 1 ? 'bg-green-500 text-white' : d === 2 ? 'bg-yellow-500 text-white' : 'bg-red-500 text-white'
                        : 'bg-gray-100 text-gray-600'
                    }`}
                  >
                    {d === 1 ? 'Dễ' : d === 2 ? 'Trung bình' : 'Khó'}
                  </button>
                ))}
              </div>
            </div>

            <div className="mb-6">
              <label className="text-sm text-gray-500 mb-2 block">Số câu hỏi</label>
              <div className="flex gap-3 justify-center">
                {[5, 10, 15].map(n => (
                  <button
                    key={n}
                    onClick={() => setQuestionCount(n)}
                    className={`px-4 py-2 rounded-xl font-semibold transition-all ${
                      questionCount === n ? 'bg-blue-500 text-white' : 'bg-gray-100 text-gray-600'
                    }`}
                  >
                    {n}
                  </button>
                ))}
              </div>
            </div>

            <p className="text-sm text-gray-400 mb-4">
              Có {available} câu hỏi mức {difficulty === 1 ? 'Dễ' : difficulty === 2 ? 'Trung bình' : 'Khó'}
            </p>

            <Button size="lg" onClick={() => setStarted(true)} disabled={available === 0}>
              {available > 0 ? 'Bắt đầu luyện tập' : 'Chưa có câu hỏi'}
            </Button>
          </Card>
        </div>
      </ModuleLayout>
    );
  }

  const selected = selectQuestions(questions, questionCount, difficulty);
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
    <ModuleLayout title={title} icon={icon} backHref={backHref}>
      <ExerciseWrapper
        questions={exerciseQuestions}
        module={module}
        category={category}
        onComplete={() => setStarted(false)}
      />
    </ModuleLayout>
  );
}
