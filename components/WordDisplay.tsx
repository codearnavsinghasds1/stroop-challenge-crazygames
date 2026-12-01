'use client';

import type { ColorType } from '@/lib/types';

interface WordDisplayProps {
  roundKey: number;
  word: string;
  textColor: ColorType;
}

// White outline keeps every word readable on the colored background,
// with a hard ink shadow for the comic look.
const OUTLINE =
  '-4px -4px 0 #ffffff, 4px -4px 0 #ffffff, -4px 4px 0 #ffffff, 4px 4px 0 #ffffff, 8px 8px 0 #1a1a2e';

export function WordDisplay({ roundKey, word, textColor }: WordDisplayProps) {
  return (
    <div
      key={roundKey}
      className="animate-pop font-comic select-none text-center text-7xl leading-none sm:text-8xl md:text-9xl"
      style={{ color: textColor.rgb, textShadow: OUTLINE }}
      aria-live="polite"
    >
      {word.toUpperCase()}
    </div>
  );
}
