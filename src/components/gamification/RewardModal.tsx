'use client';

import { useState, useEffect } from 'react';
import Modal from '@/components/ui/Modal';
import Confetti from './Confetti';

interface Badge {
  name: string;
  icon: string;
  description: string;
}

interface RewardModalProps {
  isOpen: boolean;
  onClose: () => void;
  pointsEarned: number;
  stars: 1 | 2 | 3;
  newBadges?: Badge[];
  accuracy: number;
}

export default function RewardModal({
  isOpen,
  onClose,
  pointsEarned,
  stars,
  newBadges = [],
  accuracy,
}: RewardModalProps) {
  const [showConfetti, setShowConfetti] = useState(false);
  const [animateStars, setAnimateStars] = useState(0);

  useEffect(() => {
    if (isOpen) {
      setShowConfetti(true);
      setAnimateStars(0);
      // Animate stars one by one
      for (let i = 1; i <= stars; i++) {
        setTimeout(() => setAnimateStars(i), i * 400);
      }
    } else {
      setShowConfetti(false);
      setAnimateStars(0);
    }
  }, [isOpen, stars]);

  const starLabel = (i: number) => (i <= stars ? 'earned' : 'not earned');

  return (
    <>
      <Confetti isActive={showConfetti} />

      <style jsx>{`
        @keyframes star-appear {
          0% { transform: scale(0) rotate(-180deg); opacity: 0; }
          60% { transform: scale(1.3) rotate(10deg); opacity: 1; }
          100% { transform: scale(1) rotate(0deg); opacity: 1; }
        }
        @keyframes score-count {
          0% { transform: scale(0.5); opacity: 0; }
          60% { transform: scale(1.15); }
          100% { transform: scale(1); opacity: 1; }
        }
        @keyframes badge-slide {
          0% { transform: translateY(20px); opacity: 0; }
          100% { transform: translateY(0); opacity: 1; }
        }
      `}</style>

      <Modal isOpen={isOpen} onClose={onClose} className="text-center overflow-visible">
        {/* Title */}
        <h2 className="text-2xl font-extrabold text-transparent bg-clip-text bg-gradient-to-r from-purple-500 to-pink-500 mb-4">
          {stars === 3 ? 'Perfect!' : stars === 2 ? 'Great Job!' : 'Good Try!'}
        </h2>

        {/* Stars */}
        <div className="flex justify-center gap-3 mb-5">
          {[1, 2, 3].map((i) => (
            <span
              key={i}
              className="text-5xl"
              role="img"
              aria-label={`Star ${i}: ${starLabel(i)}`}
              style={
                i <= animateStars
                  ? {
                      animation: 'star-appear 0.5s ease-out forwards',
                      display: 'inline-block',
                    }
                  : { opacity: 0.2, filter: 'grayscale(1)' }
              }
            >
              &#11088;
            </span>
          ))}
        </div>

        {/* Accuracy */}
        <p className="text-gray-500 text-sm mb-1">Accuracy</p>
        <p
          className="text-3xl font-extrabold text-emerald-500 mb-4"
          style={{ animation: 'score-count 0.6s ease-out 0.8s both' }}
        >
          {Math.round(accuracy)}%
        </p>

        {/* Points earned */}
        <div
          className="inline-flex items-center gap-2 bg-gradient-to-r from-yellow-400 to-amber-500 text-white font-bold rounded-full px-5 py-2 shadow-lg mb-5"
          style={{ animation: 'score-count 0.6s ease-out 1s both' }}
        >
          <span className="text-xl">&#11088;</span>
          <span className="text-lg">+{pointsEarned} points</span>
        </div>

        {/* New Badges */}
        {newBadges.length > 0 && (
          <div className="mt-2 mb-4">
            <p className="text-sm font-semibold text-purple-600 uppercase tracking-wide mb-2">
              New Badges!
            </p>
            <div className="flex flex-wrap justify-center gap-3">
              {newBadges.map((badge, i) => (
                <div
                  key={badge.name}
                  className="flex flex-col items-center bg-purple-50 rounded-2xl px-4 py-3 shadow-md"
                  style={{
                    animation: `badge-slide 0.5s ease-out ${1.2 + i * 0.2}s both`,
                  }}
                >
                  <span className="text-3xl mb-1">{badge.icon}</span>
                  <span className="text-xs font-bold text-purple-700">{badge.name}</span>
                  <span className="text-[10px] text-gray-500">{badge.description}</span>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Continue Button */}
        <button
          onClick={onClose}
          className="mt-3 w-full bg-gradient-to-r from-indigo-500 to-purple-600 text-white font-bold py-3 rounded-2xl shadow-lg hover:shadow-xl active:scale-95 transition-all text-lg"
        >
          Continue
        </button>
      </Modal>
    </>
  );
}
