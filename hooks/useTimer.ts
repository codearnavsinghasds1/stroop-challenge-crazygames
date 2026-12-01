// hooks/useTimer.ts

import { useEffect, useRef, useState } from 'react';
import { TIMER_TICK_MS } from '@/lib/constants';

interface UseTimerOptions {
  duration: number;                    // seconds for this round
  resetKey: number;                    // changes every round so the timer restarts
  active: boolean;                     // false pauses the timer
  onTimeUp: (roundKey: number) => void;
}

export function useTimer({ duration, resetKey, active, onTimeUp }: UseTimerOptions) {
  const [remaining, setRemaining] = useState(duration);
  const onTimeUpRef = useRef(onTimeUp);

  useEffect(() => {
    onTimeUpRef.current = onTimeUp;
  }, [onTimeUp]);

  useEffect(() => {
    setRemaining(duration);
    if (!active) return;

    const roundKey = resetKey;
    const deadline = performance.now() + duration * 1000;
    const id = window.setInterval(() => {
      const left = Math.max(0, (deadline - performance.now()) / 1000);
      setRemaining(left);
      if (left === 0) {
        window.clearInterval(id);
        onTimeUpRef.current(roundKey);
      }
    }, TIMER_TICK_MS);

    return () => window.clearInterval(id);
  }, [duration, resetKey, active]);

  return remaining;
}
