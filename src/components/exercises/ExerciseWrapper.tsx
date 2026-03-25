'use client';

import { useState, useCallback, useRef, useEffect } from 'react';
import { Difficulty } from '@/types/questions';
import { useTimer } from '@/hooks/useTimer';
import { useSound } from '@/hooks/useSound';
import { calculateQuestionPoints } from '@/lib/scoring';
import MultipleChoice from './MultipleChoice';
import Timer from './Timer';
import ResultsSummary from './ResultsSummary';

interface ExerciseQuestion {
  id: string;
  question: string;
  options: string[];
  correctAnswer: number; // index
  explanation?: string;
  difficulty: Difficulty;
  hint?: string;
}

interface ExerciseResult {
  correct: number;
  total: number;
  timeSpent: number;
  pointsEarned: number;
}

interface ExerciseWrapperProps {
  questions: ExerciseQuestion[];
  module: string;
  category: string;
  timePerQuestion?: number; // seconds, default 60
  onComplete: (result: ExerciseResult) => void;
}

const ANSWER_DELAY_MS = 1500;

export default function ExerciseWrapper({
  questions,
  module: _module,
  category: _category,
  timePerQuestion = 60,
  onComplete,
}: ExerciseWrapperProps) {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [selectedAnswer, setSelectedAnswer] = useState<number | null>(null);
  const [showResult, setShowResult] = useState(false);
  const [finished, setFinished] = useState(false);
  const [correctCount, setCorrectCount] = useState(0);
  const [totalPoints, setTotalPoints] = useState(0);
  const [usedHint, setUsedHint] = useState(false);

  const questionStartRef = useRef(Date.now());
  const totalTimeRef = useRef(0);
  const advanceTimeoutRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  const { play } = useSound();

  const currentQuestion = questions[currentIndex] as ExerciseQuestion | undefined;

  // Timer for per-question countdown
  const {
    time: questionTime,
    isRunning: timerRunning,
    start: startTimer,
    pause: pauseTimer,
    reset: resetTimer,
    formatTime,
  } = useTimer({
    initialTime: timePerQuestion,
    countDown: true,
    autoStart: true,
    onTimeUp: () => {
      // Time ran out - treat as wrong answer
      handleAnswer(-1);
    },
  });

  // Cleanup on unmount
  useEffect(() => {
    return () => {
      if (advanceTimeoutRef.current) clearTimeout(advanceTimeoutRef.current);
    };
  }, []);

  const handleAnswer = useCallback(
    (index: number) => {
      if (showResult || finished || !currentQuestion) return;

      pauseTimer();
      setSelectedAnswer(index);
      setShowResult(true);

      const questionTimeSpent = Math.round((Date.now() - questionStartRef.current) / 1000);
      totalTimeRef.current += questionTimeSpent;

      const isCorrect = index === currentQuestion.correctAnswer;

      if (isCorrect) {
        play('correct');
        setCorrectCount((prev) => prev + 1);
        const pts = calculateQuestionPoints(
          currentQuestion.difficulty,
          true,
          questionTimeSpent,
          timePerQuestion,
          usedHint
        );
        setTotalPoints((prev) => prev + pts);
      } else {
        play('wrong');
      }

      // Auto-advance after delay
      advanceTimeoutRef.current = setTimeout(() => {
        advanceToNext();
      }, ANSWER_DELAY_MS);
    },
    [showResult, finished, currentQuestion, pauseTimer, play, timePerQuestion, usedHint]
  );

  const advanceToNext = useCallback(() => {
    const nextIndex = currentIndex + 1;
    if (nextIndex >= questions.length) {
      // Session complete
      setFinished(true);
      play('complete');
      // We read from refs + state in the next render via useEffect
    } else {
      setCurrentIndex(nextIndex);
      setSelectedAnswer(null);
      setShowResult(false);
      setUsedHint(false);
      questionStartRef.current = Date.now();
      resetTimer(timePerQuestion);
      // Start timer after reset settles
      setTimeout(() => startTimer(), 50);
    }
  }, [currentIndex, questions.length, play, resetTimer, timePerQuestion, startTimer]);

  // Fire onComplete when finished
  useEffect(() => {
    if (finished) {
      onComplete({
        correct: correctCount,
        total: questions.length,
        timeSpent: totalTimeRef.current,
        pointsEarned: totalPoints,
      });
    }
  }, [finished]); // eslint-disable-line react-hooks/exhaustive-deps

  const handleRetry = useCallback(() => {
    setCurrentIndex(0);
    setSelectedAnswer(null);
    setShowResult(false);
    setFinished(false);
    setCorrectCount(0);
    setTotalPoints(0);
    setUsedHint(false);
    totalTimeRef.current = 0;
    questionStartRef.current = Date.now();
    resetTimer(timePerQuestion);
    setTimeout(() => startTimer(), 50);
  }, [resetTimer, timePerQuestion, startTimer]);

  const handleShowHint = useCallback(() => {
    setUsedHint(true);
  }, []);

  // ----- Render -----

  if (finished) {
    return (
      <ResultsSummary
        correct={correctCount}
        total={questions.length}
        timeSpent={totalTimeRef.current}
        pointsEarned={totalPoints}
        onRetry={handleRetry}
        onHome={() => {
          /* handled by parent via onComplete */
        }}
      />
    );
  }

  if (!currentQuestion) return null;

  const progressPercent = ((currentIndex + 1) / questions.length) * 100;

  return (
    <div className="w-full max-w-2xl mx-auto space-y-4 px-4 py-6">
      {/* Top bar: progress + timer */}
      <div className="flex items-center gap-4">
        {/* Progress info */}
        <div className="flex-1">
          <div className="flex items-center justify-between mb-1">
            <span className="text-sm font-semibold text-gray-600">
              Câu {currentIndex + 1}/{questions.length}
            </span>
            <span className="text-xs font-medium text-gray-400">
              {Math.round(progressPercent)}%
            </span>
          </div>
          {/* Progress bar */}
          <div className="w-full h-3 bg-gray-200 rounded-full overflow-hidden">
            <div
              className="h-full bg-blue-500 rounded-full transition-all duration-500 ease-out"
              style={{ width: `${progressPercent}%` }}
            />
          </div>
        </div>

        {/* Timer */}
        <Timer
          time={questionTime}
          isRunning={timerRunning}
          countDown
          initialTime={timePerQuestion}
          formatTime={formatTime}
        />
      </div>

      {/* Difficulty indicator */}
      <div className="flex items-center gap-1">
        {[1, 2, 3].map((level) => (
          <span
            key={level}
            className={`w-2.5 h-2.5 rounded-full ${
              level <= currentQuestion.difficulty
                ? 'bg-amber-400'
                : 'bg-gray-200'
            }`}
          />
        ))}
        <span className="text-xs text-gray-400 ml-1">
          {currentQuestion.difficulty === 1
            ? 'Dễ'
            : currentQuestion.difficulty === 2
              ? 'Trung bình'
              : 'Khó'}
        </span>
      </div>

      {/* Question + Options */}
      <MultipleChoice
        question={currentQuestion.question}
        options={currentQuestion.options}
        onAnswer={handleAnswer}
        disabled={showResult}
        selectedAnswer={selectedAnswer}
        correctAnswer={currentQuestion.correctAnswer}
        showResult={showResult}
      />

      {/* Hint */}
      {currentQuestion.hint && !showResult && (
        <div className="text-center">
          {usedHint ? (
            <p className="text-sm text-amber-700 bg-amber-50 rounded-xl p-3 border border-amber-200">
              {currentQuestion.hint}
            </p>
          ) : (
            <button
              onClick={handleShowHint}
              className="text-sm text-blue-500 hover:text-blue-700 underline transition-colors"
            >
              Xem gợi ý
            </button>
          )}
        </div>
      )}

      {/* Explanation after answer */}
      {showResult && currentQuestion.explanation && (
        <div className="p-4 bg-blue-50 rounded-2xl border border-blue-100">
          <p className="text-sm font-medium text-blue-800">
            {currentQuestion.explanation}
          </p>
        </div>
      )}
    </div>
  );
}
