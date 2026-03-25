'use client';

import { useState, useCallback, useEffect, useRef } from 'react';
import ModuleLayout from '@/components/layout/ModuleLayout';
import Button from '@/components/ui/Button';
import Card from '@/components/ui/Card';
import { useSound } from '@/hooks/useSound';
import { shuffleArray } from '@/lib/questionSelector';

const EMOJIS = ['🐶', '🐱', '🐰', '🦊', '🐻', '🐼', '🐨', '🦁', '🐸', '🐵', '🦄', '🐙', '🦋', '🌈', '🌻', '🍎', '🚀', '🎨'];

type PairSize = 6 | 8 | 12 | 15 | 18;

interface CardItem {
  id: number;
  emoji: string;
  isFlipped: boolean;
  isMatched: boolean;
}

export default function MemoryPage() {
  const [pairCount, setPairCount] = useState<PairSize>(6);
  const [cards, setCards] = useState<CardItem[]>([]);
  const [flippedIds, setFlippedIds] = useState<number[]>([]);
  const [isPlaying, setIsPlaying] = useState(false);
  const [isFinished, setIsFinished] = useState(false);
  const [attempts, setAttempts] = useState(0);
  const [matches, setMatches] = useState(0);
  const [time, setTime] = useState(0);
  const intervalRef = useRef<ReturnType<typeof setInterval> | null>(null);
  const { play } = useSound();

  const startGame = useCallback(() => {
    const selectedEmojis = shuffleArray(EMOJIS).slice(0, pairCount);
    const cardPairs = shuffleArray([...selectedEmojis, ...selectedEmojis].map((emoji, i) => ({
      id: i,
      emoji,
      isFlipped: false,
      isMatched: false,
    })));
    setCards(cardPairs);
    setFlippedIds([]);
    setAttempts(0);
    setMatches(0);
    setTime(0);
    setIsPlaying(true);
    setIsFinished(false);

    intervalRef.current = setInterval(() => setTime(t => t + 1), 1000);
  }, [pairCount]);

  const handleCardClick = useCallback((id: number) => {
    if (!isPlaying || flippedIds.length >= 2) return;
    const card = cards.find(c => c.id === id);
    if (!card || card.isFlipped || card.isMatched) return;

    play('click');
    const newFlipped = [...flippedIds, id];
    setFlippedIds(newFlipped);
    setCards(prev => prev.map(c => c.id === id ? { ...c, isFlipped: true } : c));

    if (newFlipped.length === 2) {
      setAttempts(a => a + 1);
      const first = cards.find(c => c.id === newFlipped[0])!;
      const second = cards.find(c => c.id === newFlipped[1])!;

      if (first.emoji === second.emoji) {
        play('correct');
        setTimeout(() => {
          setCards(prev => prev.map(c =>
            c.id === newFlipped[0] || c.id === newFlipped[1]
              ? { ...c, isMatched: true }
              : c
          ));
          setFlippedIds([]);
          setMatches(m => {
            const newMatches = m + 1;
            if (newMatches === pairCount) {
              setIsPlaying(false);
              setIsFinished(true);
              if (intervalRef.current) clearInterval(intervalRef.current);
              play('complete');
            }
            return newMatches;
          });
        }, 300);
      } else {
        play('wrong');
        setTimeout(() => {
          setCards(prev => prev.map(c =>
            c.id === newFlipped[0] || c.id === newFlipped[1]
              ? { ...c, isFlipped: false }
              : c
          ));
          setFlippedIds([]);
        }, 800);
      }
    }
  }, [isPlaying, flippedIds, cards, pairCount, play]);

  useEffect(() => {
    return () => {
      if (intervalRef.current) clearInterval(intervalRef.current);
    };
  }, []);

  const formatTime = (s: number) => `${Math.floor(s / 60)}:${(s % 60).toString().padStart(2, '0')}`;

  const getCols = () => {
    if (pairCount <= 6) return 4;
    if (pairCount <= 8) return 4;
    if (pairCount <= 12) return 6;
    return 6;
  };

  return (
    <ModuleLayout title="Lật Thẻ Nhớ" icon="🃏" backHref="/focus">
      <div className="max-w-2xl mx-auto">
        {!isPlaying && !isFinished && (
          <Card className="text-center mb-6">
            <h2 className="text-lg font-semibold text-gray-700 mb-4">Chọn số cặp thẻ</h2>
            <div className="flex gap-3 justify-center flex-wrap mb-6">
              {([6, 8, 12, 15, 18] as PairSize[]).map(size => (
                <button
                  key={size}
                  onClick={() => setPairCount(size)}
                  className={`px-4 py-3 rounded-xl font-bold transition-all ${
                    pairCount === size
                      ? 'bg-pink-500 text-white shadow-lg scale-110'
                      : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
                  }`}
                >
                  {size} cặp
                </button>
              ))}
            </div>
            <Button size="lg" onClick={startGame}>Bắt đầu!</Button>
          </Card>
        )}

        {(isPlaying || isFinished) && (
          <>
            <div className="flex justify-between items-center mb-4">
              <div className="text-sm text-gray-500">
                🎯 {matches}/{pairCount} cặp
              </div>
              <div className="flex gap-4 text-sm">
                <span>⏱️ {formatTime(time)}</span>
                <span>🔄 {attempts} lượt</span>
              </div>
            </div>

            <div
              className="grid gap-2 mb-6"
              style={{ gridTemplateColumns: `repeat(${getCols()}, 1fr)` }}
            >
              {cards.map(card => (
                <button
                  key={card.id}
                  onClick={() => handleCardClick(card.id)}
                  disabled={card.isMatched || card.isFlipped || isFinished}
                  className={`aspect-square rounded-xl text-2xl sm:text-3xl transition-all duration-300 ${
                    card.isMatched
                      ? 'bg-green-100 scale-95 opacity-60'
                      : card.isFlipped
                      ? 'bg-pink-100 shadow-md scale-105'
                      : 'bg-gradient-to-br from-pink-400 to-purple-500 text-white hover:shadow-lg active:scale-95'
                  }`}
                >
                  {card.isFlipped || card.isMatched ? card.emoji : '?'}
                </button>
              ))}
            </div>

            {isFinished && (
              <Card className="text-center bg-gradient-to-r from-pink-50 to-purple-50">
                <div className="text-4xl mb-2">🎉</div>
                <h3 className="text-xl font-bold text-gray-800 mb-2">Tuyệt vời!</h3>
                <div className="flex justify-center gap-6 mb-4 text-sm">
                  <div>
                    <div className="text-2xl font-bold text-pink-600">{formatTime(time)}</div>
                    <div className="text-gray-400">Thời gian</div>
                  </div>
                  <div>
                    <div className="text-2xl font-bold text-purple-600">{attempts}</div>
                    <div className="text-gray-400">Số lượt</div>
                  </div>
                  <div>
                    <div className="text-2xl font-bold text-green-600">
                      {Math.round((pairCount / attempts) * 100)}%
                    </div>
                    <div className="text-gray-400">Hiệu quả</div>
                  </div>
                </div>
                <div className="flex gap-3 justify-center">
                  <Button onClick={startGame}>Chơi lại</Button>
                  <Button variant="secondary" onClick={() => { setIsFinished(false); setIsPlaying(false); }}>
                    Đổi cấp độ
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
