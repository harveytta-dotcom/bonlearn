'use client';

import { useCallback, useRef } from 'react';

type SoundType = 'correct' | 'wrong' | 'levelUp' | 'click' | 'complete';

// Simple beep sounds using Web Audio API (no files needed)
export function useSound() {
  const audioCtxRef = useRef<AudioContext | null>(null);

  const getContext = useCallback(() => {
    if (!audioCtxRef.current) {
      audioCtxRef.current = new (window.AudioContext || (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext)();
    }
    return audioCtxRef.current;
  }, []);

  const playTone = useCallback((frequency: number, duration: number, type: OscillatorType = 'sine') => {
    try {
      const ctx = getContext();
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.type = type;
      osc.frequency.value = frequency;
      gain.gain.value = 0.15;
      gain.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + duration);
      osc.connect(gain);
      gain.connect(ctx.destination);
      osc.start(ctx.currentTime);
      osc.stop(ctx.currentTime + duration);
    } catch {
      // Audio not supported
    }
  }, [getContext]);

  const play = useCallback((sound: SoundType) => {
    switch (sound) {
      case 'correct':
        playTone(523, 0.15); // C5
        setTimeout(() => playTone(659, 0.15), 100); // E5
        setTimeout(() => playTone(784, 0.2), 200); // G5
        break;
      case 'wrong':
        playTone(200, 0.3, 'sawtooth');
        break;
      case 'levelUp':
        playTone(523, 0.1);
        setTimeout(() => playTone(659, 0.1), 100);
        setTimeout(() => playTone(784, 0.1), 200);
        setTimeout(() => playTone(1047, 0.3), 300);
        break;
      case 'click':
        playTone(800, 0.05);
        break;
      case 'complete':
        playTone(523, 0.15);
        setTimeout(() => playTone(659, 0.15), 150);
        setTimeout(() => playTone(784, 0.15), 300);
        setTimeout(() => playTone(1047, 0.3), 450);
        break;
    }
  }, [playTone]);

  return { play };
}
