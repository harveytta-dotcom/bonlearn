'use client';

import { useMemo } from 'react';
import { getAccuracyPercent, getStarRating } from '@/lib/scoring';
import Button from '@/components/ui/Button';

interface ResultsSummaryProps {
  correct: number;
  total: number;
  timeSpent: number; // seconds
  pointsEarned: number;
  onRetry: () => void;
  onHome: () => void;
}

export default function ResultsSummary({
  correct,
  total,
  timeSpent,
  pointsEarned,
  onRetry,
  onHome,
}: ResultsSummaryProps) {
  const accuracy = useMemo(() => getAccuracyPercent(correct, total), [correct, total]);
  const stars = useMemo(() => getStarRating(accuracy), [accuracy]);

  const circumference = 2 * Math.PI * 54; // radius = 54
  const progress = total > 0 ? correct / total : 0;
  const strokeDashoffset = circumference * (1 - progress);

  const scoreColor = useMemo(() => {
    if (accuracy >= 90) return '#22c55e';
    if (accuracy >= 70) return '#eab308';
    if (accuracy >= 50) return '#f97316';
    return '#ef4444';
  }, [accuracy]);

  function formatDuration(seconds: number): string {
    const m = Math.floor(seconds / 60);
    const s = seconds % 60;
    if (m === 0) return `${s} giay`;
    return `${m} phut ${s} giay`;
  }

  return (
    <div className="w-full max-w-md mx-auto text-center space-y-6 py-4">
      {/* Stars */}
      <div className="flex justify-center gap-2">
        {[1, 2, 3].map((level) => (
          <span
            key={level}
            className={`text-5xl transition-all duration-500 ${
              level <= stars
                ? 'text-yellow-400 drop-shadow-md scale-100'
                : 'text-gray-300 scale-90'
            }`}
            style={{
              transitionDelay: `${level * 200}ms`,
            }}
          >
            &#9733;
          </span>
        ))}
      </div>

      {/* Score circle */}
      <div className="relative inline-flex items-center justify-center">
        <svg width={128} height={128} className="transform -rotate-90">
          <circle
            cx={64}
            cy={64}
            r={54}
            fill="none"
            stroke="#e5e7eb"
            strokeWidth={8}
          />
          <circle
            cx={64}
            cy={64}
            r={54}
            fill="none"
            stroke={scoreColor}
            strokeWidth={8}
            strokeLinecap="round"
            strokeDasharray={circumference}
            strokeDashoffset={strokeDashoffset}
            style={{ transition: 'stroke-dashoffset 1s ease-out' }}
          />
        </svg>
        <div className="absolute flex flex-col items-center">
          <span className="text-3xl font-bold text-gray-800">
            {correct}/{total}
          </span>
        </div>
      </div>

      {/* Accuracy */}
      <p className="text-2xl font-bold" style={{ color: scoreColor }}>
        {accuracy}% chinh xac
      </p>

      {/* Stats row */}
      <div className="flex justify-center gap-8">
        <div className="flex flex-col items-center gap-1">
          <span className="text-sm text-gray-500 font-medium">Thoi gian</span>
          <span className="text-lg font-bold text-gray-700">
            {formatDuration(timeSpent)}
          </span>
        </div>
        <div className="flex flex-col items-center gap-1">
          <span className="text-sm text-gray-500 font-medium">Diem</span>
          <span className="text-lg font-bold text-amber-600">
            +{pointsEarned}
          </span>
        </div>
      </div>

      {/* Buttons */}
      <div className="flex gap-4 pt-4 justify-center">
        <Button variant="primary" size="lg" onClick={onRetry}>
          Lam lai
        </Button>
        <Button variant="secondary" size="lg" onClick={onHome}>
          Ve trang chu
        </Button>
      </div>
    </div>
  );
}
