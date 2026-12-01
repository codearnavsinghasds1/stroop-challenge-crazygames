'use client';

interface TimerProps {
  time: number;
  isWarning?: boolean;
}

export function Timer({ time, isWarning = false }: TimerProps) {
  return (
    <div
      className={`comic-panel font-comic px-8 py-2 text-5xl tabular-nums ${
        isWarning ? 'animate-pulse-fast text-red-600' : ''
      }`}
      aria-label={`Time remaining ${time.toFixed(1)} seconds`}
    >
      {Math.max(0, time).toFixed(1)}s
    </div>
  );
}
