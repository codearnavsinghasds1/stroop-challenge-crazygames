'use client';

import type { ColorType } from '@/lib/types';
import { BackgroundShapes } from './BackgroundShapes';
import { GameHeader } from './GameHeader';
import { WordDisplay } from './WordDisplay';
import { Timer } from './Timer';
import { ColorButtonGrid } from './ColorButtonGrid';

interface GameBoardProps {
  roundKey: number;
  wordName: string;
  textColor: ColorType;
  options: ColorType[];
  score: number;
  combo: number;
  level: number;
  displayTime: number;
  isTimeUp: boolean;
  onAnswer: (colorName: string) => void;
}

export function GameBoard({
  roundKey,
  wordName,
  textColor,
  options,
  score,
  combo,
  level,
  displayTime,
  isTimeUp,
  onAnswer,
}: GameBoardProps) {
  return (
    <div className="game-bg relative flex min-h-screen flex-col pb-24">
      <BackgroundShapes />
      <GameHeader score={score} combo={combo} level={level} />

      <div className="relative z-10 flex flex-1 flex-col items-center justify-center gap-8 px-4 py-8">
        <WordDisplay roundKey={roundKey} word={wordName} textColor={textColor} />
        <Timer time={displayTime} isWarning={displayTime < 1} />
        <div className="w-full max-w-sm">
          <ColorButtonGrid
            options={options}
            onColorSelect={onAnswer}
            disabled={isTimeUp}
          />
        </div>
      </div>
    </div>
  );
}
