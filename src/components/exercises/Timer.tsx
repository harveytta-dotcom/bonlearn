'use client';

import { useMemo } from 'react';

interface TimerProps {
  time: number;
  isRunning: boolean;
  countDown?: boolean;
  initialTime?: number;
  formatTime: () => string;
}

export default function Timer({
  time,
  isRunning,
  countDown = false,
  initialTime = 60,
  formatTime,
}: TimerProps) {
  const size = 96;
  const strokeWidth = 6;
  const radius = (size - strokeWidth) / 2;
  const circumference = 2 * Math.PI * radius;

  const progress = useMemo(() => {
    if (!countDown || initialTime <= 0) return 1;
    return Math.max(0, Math.min(1, time / initialTime));
  }, [time, countDown, initialTime]);

  const strokeDashoffset = circumference * (1 - progress);

  // Green -> Yellow -> Red gradient as time decreases
  const strokeColor = useMemo(() => {
    if (!countDown) return '#3b82f6'; // blue for count-up
    if (progress > 0.6) return '#22c55e'; // green
    if (progress > 0.3) return '#eab308'; // yellow
    return '#ef4444'; // red
  }, [progress, countDown]);

  const isUrgent = countDown && progress <= 0.2;

  return (
    <div className="relative inline-flex items-center justify-center">
      <svg
        width={size}
        height={size}
        className="transform -rotate-90"
      >
        {/* Background ring */}
        <circle
          cx={size / 2}
          cy={size / 2}
          r={radius}
          fill="none"
          stroke="#e5e7eb"
          strokeWidth={strokeWidth}
        />
        {/* Progress ring */}
        <circle
          cx={size / 2}
          cy={size / 2}
          r={radius}
          fill="none"
          stroke={strokeColor}
          strokeWidth={strokeWidth}
          strokeLinecap="round"
          strokeDasharray={circumference}
          strokeDashoffset={strokeDashoffset}
          style={{ transition: 'stroke-dashoffset 0.5s ease, stroke 0.5s ease' }}
        />
      </svg>
      {/* Time display */}
      <span
        className={`absolute text-lg font-bold tabular-nums ${
          isUrgent ? 'text-red-500 animate-pulse' : 'text-gray-700'
        } ${!isRunning && time > 0 ? 'opacity-70' : ''}`}
      >
        {formatTime()}
      </span>
    </div>
  );
}
