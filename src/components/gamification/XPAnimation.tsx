'use client';

import { useEffect, useState } from 'react';

interface XPAnimationProps {
  points: number;
  isVisible: boolean;
}

export default function XPAnimation({ points, isVisible }: XPAnimationProps) {
  const [show, setShow] = useState(false);

  useEffect(() => {
    if (isVisible) {
      setShow(true);
      const timer = setTimeout(() => setShow(false), 1200);
      return () => clearTimeout(timer);
    }
  }, [isVisible]);

  if (!show) return null;

  return (
    <>
      <style jsx>{`
        @keyframes float-up-fade {
          0% {
            transform: translateY(0) scale(0.5);
            opacity: 0;
          }
          20% {
            transform: translateY(-10px) scale(1.1);
            opacity: 1;
          }
          100% {
            transform: translateY(-80px) scale(0.8);
            opacity: 0;
          }
        }
      `}</style>
      <div
        className="pointer-events-none font-extrabold text-2xl text-transparent bg-clip-text bg-gradient-to-r from-yellow-400 via-amber-500 to-orange-500 drop-shadow-lg"
        style={{
          animation: 'float-up-fade 1.2s ease-out forwards',
        }}
      >
        +{points} &#11088;
      </div>
    </>
  );
}
