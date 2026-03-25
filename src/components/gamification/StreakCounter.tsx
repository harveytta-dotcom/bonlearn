'use client';

interface StreakCounterProps {
  streak: number;
}

export default function StreakCounter({ streak }: StreakCounterProps) {
  const isActive = streak > 0;

  return (
    <>
      <style jsx>{`
        @keyframes pulse-fire {
          0%, 100% { transform: scale(1); opacity: 1; }
          50% { transform: scale(1.2); opacity: 0.85; }
        }
      `}</style>
      <div
        className={`inline-flex items-center gap-2 font-bold rounded-full px-4 py-2 shadow-lg transition-colors ${
          isActive
            ? 'bg-gradient-to-r from-orange-500 to-red-500 text-white'
            : 'bg-gray-200 text-gray-400'
        }`}
      >
        <span
          className="text-2xl"
          style={isActive ? { animation: 'pulse-fire 1.2s ease-in-out infinite', display: 'inline-block' } : undefined}
        >
          &#128293;
        </span>
        <div className="flex flex-col leading-tight">
          <span className="text-lg tabular-nums">{streak}</span>
          <span className="text-[10px] uppercase tracking-wider opacity-80">
            {streak === 1 ? 'day' : 'days'}
          </span>
        </div>
      </div>
    </>
  );
}
