'use client';

import { useState, useCallback } from 'react';
import ModuleLayout from '@/components/layout/ModuleLayout';
import Button from '@/components/ui/Button';
import Card from '@/components/ui/Card';
import { useSound } from '@/hooks/useSound';

interface PatternQuestion {
  sequence: number[];
  answer: number;
  options: number[];
  rule: string;
}

function generatePattern(difficulty: number): PatternQuestion {
  const patterns: (() => PatternQuestion)[] = [];

  // Easy patterns
  if (difficulty >= 1) {
    // Add constant
    patterns.push(() => {
      const start = Math.floor(Math.random() * 10) + 1;
      const step = Math.floor(Math.random() * 5) + 2;
      const seq = Array.from({ length: 5 }, (_, i) => start + step * i);
      const answer = seq[seq.length - 1] + step;
      const options = [answer, answer + 1, answer - 1, answer + step].sort(() => Math.random() - 0.5);
      if (!options.includes(answer)) options[0] = answer;
      return { sequence: seq, answer, options, rule: `Cộng ${step}` };
    });
    // Subtract constant
    patterns.push(() => {
      const start = Math.floor(Math.random() * 20) + 30;
      const step = Math.floor(Math.random() * 4) + 2;
      const seq = Array.from({ length: 5 }, (_, i) => start - step * i);
      const answer = seq[seq.length - 1] - step;
      const options = [answer, answer + 1, answer - 2, answer + step].sort(() => Math.random() - 0.5);
      if (!options.includes(answer)) options[0] = answer;
      return { sequence: seq, answer, options, rule: `Trừ ${step}` };
    });
  }

  // Medium patterns
  if (difficulty >= 2) {
    // Multiply by constant
    patterns.push(() => {
      const start = Math.floor(Math.random() * 3) + 1;
      const mult = Math.floor(Math.random() * 2) + 2;
      const seq = Array.from({ length: 5 }, (_, i) => start * Math.pow(mult, i));
      const answer = seq[seq.length - 1] * mult;
      const options = [answer, answer + mult, answer - mult, answer * 2].sort(() => Math.random() - 0.5);
      if (!options.includes(answer)) options[0] = answer;
      return { sequence: seq, answer, options, rule: `Nhân ${mult}` };
    });
    // Alternating add
    patterns.push(() => {
      const start = Math.floor(Math.random() * 5) + 1;
      const a = Math.floor(Math.random() * 3) + 1;
      const b = Math.floor(Math.random() * 5) + 3;
      const seq = [start];
      for (let i = 1; i < 6; i++) {
        seq.push(seq[i - 1] + (i % 2 === 1 ? a : b));
      }
      const answer = seq[seq.length - 1] + (seq.length % 2 === 1 ? a : b);
      const options = [answer, answer + 1, answer - 1, answer + 2].sort(() => Math.random() - 0.5);
      if (!options.includes(answer)) options[0] = answer;
      return { sequence: seq.slice(0, 6), answer, options, rule: `Luân phiên +${a} và +${b}` };
    });
  }

  // Hard patterns
  if (difficulty >= 3) {
    // Square numbers
    patterns.push(() => {
      const start = Math.floor(Math.random() * 3) + 1;
      const seq = Array.from({ length: 5 }, (_, i) => (start + i) * (start + i));
      const answer = (start + 5) * (start + 5);
      const options = [answer, answer + 1, answer - 1, (start + 5) * 2].sort(() => Math.random() - 0.5);
      if (!options.includes(answer)) options[0] = answer;
      return { sequence: seq, answer, options, rule: 'Số chính phương' };
    });
    // Fibonacci-like
    patterns.push(() => {
      const a = Math.floor(Math.random() * 3) + 1;
      const b = Math.floor(Math.random() * 3) + 2;
      const seq = [a, b];
      for (let i = 2; i < 6; i++) {
        seq.push(seq[i - 1] + seq[i - 2]);
      }
      const answer = seq[seq.length - 1] + seq[seq.length - 2];
      const options = [answer, answer + 1, answer - 1, answer + 3].sort(() => Math.random() - 0.5);
      if (!options.includes(answer)) options[0] = answer;
      return { sequence: seq, answer, options, rule: 'Tổng hai số trước' };
    });
  }

  const generator = patterns[Math.floor(Math.random() * patterns.length)];
  return generator();
}

export default function PatternPage() {
  const [difficulty, setDifficulty] = useState(1);
  const [question, setQuestion] = useState<PatternQuestion | null>(null);
  const [selectedAnswer, setSelectedAnswer] = useState<number | null>(null);
  const [showResult, setShowResult] = useState(false);
  const [score, setScore] = useState({ correct: 0, total: 0 });
  const [isPlaying, setIsPlaying] = useState(false);
  const { play } = useSound();

  const nextQuestion = useCallback(() => {
    setQuestion(generatePattern(difficulty));
    setSelectedAnswer(null);
    setShowResult(false);
  }, [difficulty]);

  const startGame = useCallback(() => {
    setIsPlaying(true);
    setScore({ correct: 0, total: 0 });
    setQuestion(generatePattern(difficulty));
    setSelectedAnswer(null);
    setShowResult(false);
  }, [difficulty]);

  const handleAnswer = useCallback((answer: number) => {
    if (showResult || !question) return;
    setSelectedAnswer(answer);
    setShowResult(true);

    const isCorrect = answer === question.answer;
    if (isCorrect) {
      play('correct');
      setScore(s => ({ correct: s.correct + 1, total: s.total + 1 }));
    } else {
      play('wrong');
      setScore(s => ({ ...s, total: s.total + 1 }));
    }

    setTimeout(() => nextQuestion(), 1500);
  }, [showResult, question, play, nextQuestion]);

  return (
    <ModuleLayout title="Tìm Quy Luật" icon="🔍" backHref="/focus">
      <div className="max-w-lg mx-auto">
        {!isPlaying && (
          <Card className="text-center mb-6">
            <h2 className="text-lg font-semibold text-gray-700 mb-4">Chọn độ khó</h2>
            <div className="flex gap-3 justify-center mb-6">
              {[1, 2, 3].map(d => (
                <button
                  key={d}
                  onClick={() => setDifficulty(d)}
                  className={`px-5 py-3 rounded-xl font-bold transition-all ${
                    difficulty === d
                      ? 'bg-indigo-500 text-white shadow-lg scale-110'
                      : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
                  }`}
                >
                  {d === 1 ? 'Dễ' : d === 2 ? 'Trung bình' : 'Khó'}
                </button>
              ))}
            </div>
            <Button size="lg" onClick={startGame}>Bắt đầu!</Button>
          </Card>
        )}

        {isPlaying && question && (
          <>
            <div className="flex justify-between items-center mb-4">
              <span className="text-sm text-gray-500">✅ {score.correct}/{score.total}</span>
              <span className="text-sm text-gray-500">
                Độ chính xác: {score.total > 0 ? Math.round((score.correct / score.total) * 100) : 0}%
              </span>
            </div>

            <Card className="mb-6">
              <h3 className="text-center text-gray-500 mb-4">Số tiếp theo là gì?</h3>
              <div className="flex items-center justify-center gap-2 flex-wrap mb-6">
                {question.sequence.map((num, i) => (
                  <div key={i} className="w-12 h-12 bg-indigo-100 rounded-xl flex items-center justify-center font-bold text-indigo-700 text-lg">
                    {num}
                  </div>
                ))}
                <div className="w-12 h-12 bg-yellow-100 border-2 border-dashed border-yellow-400 rounded-xl flex items-center justify-center font-bold text-yellow-600 text-lg">
                  ?
                </div>
              </div>

              <div className="grid grid-cols-2 gap-3">
                {question.options.map((opt, i) => {
                  let style = 'bg-white border-2 border-gray-200 hover:border-indigo-400 text-gray-800';
                  if (showResult) {
                    if (opt === question.answer) {
                      style = 'bg-green-100 border-2 border-green-500 text-green-700';
                    } else if (opt === selectedAnswer) {
                      style = 'bg-red-100 border-2 border-red-500 text-red-700';
                    }
                  }
                  return (
                    <button
                      key={i}
                      onClick={() => handleAnswer(opt)}
                      disabled={showResult}
                      className={`py-4 rounded-xl font-bold text-lg transition-all active:scale-95 ${style}`}
                    >
                      {opt}
                    </button>
                  );
                })}
              </div>

              {showResult && (
                <div className="mt-4 text-center text-sm text-gray-500">
                  Quy luật: {question.rule}
                </div>
              )}
            </Card>

            <div className="text-center">
              <Button variant="secondary" onClick={() => setIsPlaying(false)}>
                Kết thúc
              </Button>
            </div>
          </>
        )}
      </div>
    </ModuleLayout>
  );
}
