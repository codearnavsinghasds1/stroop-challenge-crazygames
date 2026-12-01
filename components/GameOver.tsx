'use client';

interface GameOverProps {
  score: number;
  maxCombo: number;
  highScore: number;
  isNewRecord: boolean;
  onPlayAgain: () => void;
  onMenu: () => void;
}

export function GameOver({
  score,
  maxCombo,
  highScore,
  isNewRecord,
  onPlayAgain,
  onMenu,
}: GameOverProps) {
  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 px-4">
      <div className="comic-panel animate-pop w-full max-w-sm p-8 text-center">
        <h2 className="font-comic mb-6 text-6xl text-red-600">GAME OVER</h2>

        <div className="mb-8 space-y-4">
          <div>
            <p className="font-comic text-xl text-gray-600">FINAL SCORE</p>
            <p className="font-comic text-5xl">{score.toLocaleString()}</p>
          </div>

          {isNewRecord && (
            <div className="animate-spin-in comic-btn inline-block bg-yellow-300 px-6 py-2">
              <p className="font-comic text-3xl">NEW RECORD!</p>
            </div>
          )}

          <div>
            <p className="font-comic text-xl text-gray-600">BEST SCORE</p>
            <p className="font-comic text-4xl text-blue-600">
              {highScore.toLocaleString()}
            </p>
          </div>

          <div>
            <p className="font-comic text-xl text-gray-600">MAX COMBO</p>
            <p className="font-comic text-4xl text-orange-600">{maxCombo}x</p>
          </div>
        </div>

        <div className="space-y-4">
          <button
            type="button"
            onClick={onPlayAgain}
            className="comic-btn font-comic w-full bg-yellow-300 py-3 text-3xl hover:bg-yellow-200"
          >
            AGAIN!
          </button>
          <button
            type="button"
            onClick={onMenu}
            className="comic-btn font-comic w-full bg-white py-3 text-2xl hover:bg-gray-50"
          >
            MENU
          </button>
        </div>
      </div>
    </div>
  );
}
