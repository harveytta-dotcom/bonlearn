'use client';

import { useEffect, useRef, useState } from 'react';

interface PointsDisplayProps {
  points: number;
}

export default function PointsDisplay({ points }: PointsDisplayProps) {
  const [isAnimating, setIsAnimating] = useState(false);
  const prevPoints = useRef(points);

  useEffect(() => {
    if (points !== prevPoints.current) {
      setIsAnimating(true);
      prevPoints.current = points;
      const timer = setTimeout(() => setIsAnimating(false), 600);
      return () => clearTimeout(timer);
    }
  }, [points]);

  return (
    <>
      <style jsx>{`
        @keyframes points-pop {
          0% { transform: scale(1); }
          40% { transform: scale(1.3); }
          100% { transform: scale(1); }
        }
        @keyframes star-spin {
          0% { transform: rotate(0deg) scale(1); }
          50% { transform: rotate(180deg) scale(1.4); }
          100% { transform: rotate(360deg) scale(1); }
        }
      `}</style>
      <div
        className="inline-flex items-center gap-2 bg-gradient-to-r from-yellow-400 to-amber-500 text-white font-bold rounded-full px-4 py-2 shadow-lg"
        style={isAnimating ? { animation: 'points-pop 0.6s ease-out' } : undefined}
      >
        <span
          className="text-2xl"
          style={isAnimating ? { animation: 'star-spin 0.6s ease-out', display: 'inline-block' } : undefined}
        >
          &#11088;
        </span>
        <span className="text-xl tabular-nums">{points.toLocaleString()}</span>
      </div>
    </>
  );
}
