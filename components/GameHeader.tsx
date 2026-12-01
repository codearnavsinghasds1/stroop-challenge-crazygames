'use client';

interface GameHeaderProps {
  score: number;
  combo: number;
  level: number;
}

export function GameHeader({ score, combo, level }: GameHeaderProps) {
  return (
    <div className="relative z-10 mx-auto grid w-full max-w-3xl grid-cols-3 gap-3 px-4 pt-4">
      <div className="comic-panel px-3 py-2 text-center">
        <p className="font-comic text-base text-gray-600">SCORE</p>
        <p className="font-comic text-3xl">{score.toLocaleString()}</p>
      </div>
      <div className="comic-panel px-3 py-2 text-center">
        <p className="font-comic text-base text-gray-600">COMBO</p>
        <p className="font-comic text-3xl text-orange-600">{combo}x</p>
      </div>
      <div className="comic-panel px-3 py-2 text-center">
        <p className="font-comic text-base text-gray-600">LEVEL</p>
        <p className="font-comic text-3xl text-blue-600">{level}</p>
      </div>
    </div>
  );
}
