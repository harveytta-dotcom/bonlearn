'use client';

import { useState, useCallback, useEffect, useRef } from 'react';
import ModuleLayout from '@/components/layout/ModuleLayout';
import Button from '@/components/ui/Button';
import Card from '@/components/ui/Card';
import { useSound } from '@/hooks/useSound';
import { shuffleArray } from '@/lib/questionSelector';

type GridSize = 3 | 4 | 5 | 7;

export default function SchultePage() {
  const [gridSize, setGridSize] = useState<GridSize>(3);
  const [numbers, setNumbers] = useState<number[]>([]);
  const [nextNumber, setNextNumber] = useState(1);
  const [isPlaying, setIsPlaying] = useState(false);
  const [isFinished, setIsFinished] = useState(false);
  const [time, setTime] = useState(0);
  const [errors, setErrors] = useState(0);
  const [bestTimes, setBestTimes] = useState<Record<number, number>>({});
  const intervalRef = useRef<ReturnType<typeof setInterval> | null>(null);
  const { play } = useSound();

  useEffect(() => {
    try {
      const saved = localStorage.getItem('schulte_best');
      if (saved) setBestTimes(JSON.parse(saved));
    } catch { /* ignore */ }
  }, []);

  const startGame = useCallback(() => {
    const total = gridSize * gridSize;
    const nums = shuffleArray(Array.from({ length: total }, (_, i) => i + 1));
    setNumbers(nums);
    setNextNumber(1);
    setErrors(0);
    setTime(0);
    setIsPlaying(true);
    setIsFinished(false);

    intervalRef.current = setInterval(() => {
      setTime(t => t + 1);
    }, 1000);
  }, [gridSize]);

  const handleClick = useCallback((num: number) => {
    if (!isPlaying) return;

    if (num === nextNumber) {
      play('click');
      const total = gridSize * gridSize;
      if (num === total) {
        // Finished!
        setIsPlaying(false);
        setIsFinished(true);
        if (intervalRef.current) clearInterval(intervalRef.current);
        play('complete');

        // Save best time
        setTime(prev => {
          const newBest = { ...bestTimes };
          if (!newBest[gridSize] || prev < newBest[gridSize]) {
            newBest[gridSize] = prev;
            setBestTimes(newBest);
            localStorage.setItem('schulte_best', JSON.stringify(newBest));
          }
          return prev;
        });
      }
      setNextNumber(num + 1);
    } else {
      play('wrong');
      setErrors(e => e + 1);
    }
  }, [isPlaying, nextNumber, gridSize, bestTimes, play]);

  useEffect(() => {
    return () => {
      if (intervalRef.current) clearInterval(intervalRef.current);
    };
  }, []);

  const formatTime = (s: number) => `${Math.floor(s / 60)}:${(s % 60).toString().padStart(2, '0')}`;

  return (
    <ModuleLayout title="Bảng Schulte" icon="🔢" backHref="/focus">
      <div className="max-w-lg mx-auto">
        {!isPlaying && !isFinished && (
          <Card className="text-center mb-6">
            <h2 className="text-lg font-semibold text-gray-700 mb-4">Chọn kích thước bảng</h2>
            <div className="flex gap-3 justify-center mb-6">
              {([3, 4, 5, 7] as GridSize[]).map(size => (
                <button
                  key={size}
                  onClick={() => setGridSize(size)}
                  className={`w-14 h-14 rounded-xl font-bold text-lg transition-all ${
                    gridSize === size
                      ? 'bg-purple-500 text-white shadow-lg scale-110'
                      : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
                  }`}
                >
                  {size}x{size}
                </button>
              ))}
            </div>
            {bestTimes[gridSize] && (
              <p className="text-sm text-gray-500 mb-4">
                Kỷ lục: {formatTime(bestTimes[gridSize])}
              </p>
            )}
            <Button size="lg" onClick={startGame}>Bắt đầu!</Button>
          </Card>
        )}

        {(isPlaying || isFinished) && (
          <>
            <div className="flex justify-between items-center mb-4">
              <div className="text-lg font-semibold text-gray-700">
                Tìm số: <span className="text-purple-600 text-2xl">{nextNumber}</span>
              </div>
              <div className="flex gap-4 text-sm">
                <span className="text-gray-500">⏱️ {formatTime(time)}</span>
                <span className="text-red-400">❌ {errors}</span>
              </div>
            </div>

            <div
              className="grid gap-1.5 mb-6"
              style={{ gridTemplateColumns: `repeat(${gridSize}, 1fr)` }}
            >
              {numbers.map((num, idx) => {
                const found = num < nextNumber;
                return (
                  <button
                    key={idx}
                    onClick={() => handleClick(num)}
                    disabled={found || isFinished}
                    className={`aspect-square rounded-xl font-bold text-lg transition-all ${
                      found
                        ? 'bg-purple-100 text-purple-300 scale-95'
                        : isFinished
                        ? 'bg-green-100 text-green-600'
                        : 'bg-white border-2 border-gray-200 text-gray-800 hover:border-purple-400 hover:shadow-md active:scale-95'
                    }`}
                  >
                    {num}
                  </button>
                );
              })}
            </div>

            {isFinished && (
              <Card className="text-center bg-gradient-to-r from-purple-50 to-pink-50">
                <div className="text-4xl mb-2">🎉</div>
                <h3 className="text-xl font-bold text-gray-800 mb-2">Hoàn thành!</h3>
                <div className="flex justify-center gap-6 mb-4 text-sm">
                  <div>
                    <div className="text-2xl font-bold text-purple-600">{formatTime(time)}</div>
                    <div className="text-gray-400">Thời gian</div>
                  </div>
                  <div>
                    <div className="text-2xl font-bold text-red-400">{errors}</div>
                    <div className="text-gray-400">Lỗi sai</div>
                  </div>
                </div>
                {bestTimes[gridSize] && time <= bestTimes[gridSize] && (
                  <p className="text-yellow-600 font-semibold mb-3">🏆 Kỷ lục mới!</p>
                )}
                <div className="flex gap-3 justify-center">
                  <Button onClick={startGame}>Chơi lại</Button>
                  <Button variant="secondary" onClick={() => { setIsFinished(false); setIsPlaying(false); }}>
                    Đổi kích thước
                  </Button>
                </div>
              </Card>
            )}
          </>
        )}
      </div>
    </ModuleLayout>
  );
}
