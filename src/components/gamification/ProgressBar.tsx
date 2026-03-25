'use client';

import { useEffect, useState } from 'react';

interface ProgressBarProps {
  value: number;
  label?: string;
  color?: string;
}

export default function ProgressBar({
  value,
  label,
  color = 'bg-blue-500',
}: ProgressBarProps) {
  const clamped = Math.min(100, Math.max(0, value));
  const [displayWidth, setDisplayWidth] = useState(0);

  useEffect(() => {
    // Small delay so the transition animates from 0 on mount
    const timer = setTimeout(() => setDisplayWidth(clamped), 50);
    return () => clearTimeout(timer);
  }, [clamped]);

  return (
    <>
      <style jsx>{`
        @keyframes shimmer {
          0% { background-position: -200% 0; }
          100% { background-position: 200% 0; }
        }
      `}</style>
      <div className="w-full">
        {label && (
          <div className="flex justify-between items-center mb-1">
            <span className="text-sm font-semibold text-gray-700">{label}</span>
            <span className="text-sm font-bold text-gray-500 tabular-nums">
              {Math.round(clamped)}%
            </span>
          </div>
        )}
        <div className="w-full h-5 bg-gray-200 rounded-full overflow-hidden shadow-inner">
          <div
            className={`h-full rounded-full ${color} relative`}
            style={{
              width: `${displayWidth}%`,
              transition: 'width 0.8s cubic-bezier(0.4, 0, 0.2, 1)',
            }}
          >
            {/* Shimmer overlay */}
            <div
              className="absolute inset-0 rounded-full"
              style={{
                background:
                  'linear-gradient(90deg, transparent 0%, rgba(255,255,255,0.35) 50%, transparent 100%)',
                backgroundSize: '200% 100%',
                animation: 'shimmer 2s ease-in-out infinite',
              }}
            />
          </div>
        </div>
      </div>
    </>
  );
}
