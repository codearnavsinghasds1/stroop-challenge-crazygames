'use client';

import { useState } from 'react';
import { BackgroundShapes } from './BackgroundShapes';
import { HowToPlay } from './HowToPlay';
import { PRIVACY_POLICY_URL } from '@/lib/constants';

interface MenuProps {
  highScore: number;
  onPlay: () => void;
}

const TEXT_SHADOW = '4px 4px 0 #1a1a2e, 8px 8px 0 #1a1a2e';

export function Menu({ highScore, onPlay }: MenuProps) {
  const [showHowToPlay, setShowHowToPlay] = useState(false);

  return (
    <div className="game-bg relative flex min-h-screen flex-col items-center justify-center px-4">
      <BackgroundShapes />

      <div className="relative z-10 flex w-full flex-col items-center">
        <h1
          className="animate-bob font-comic text-center text-7xl leading-none text-white sm:text-8xl"
          style={{ textShadow: TEXT_SHADOW }}
        >
          STROOP
          <br />
          CHALLENGE
        </h1>

        <p
          className="font-comic mb-8 mt-6 text-center text-2xl text-white"
          style={{ textShadow: '2px 2px 0 #1a1a2e' }}
        >
          Click the TEXT COLOR, not the word!
        </p>

        <div className="comic-panel w-full max-w-md p-8 text-center">
          <p className="font-comic text-xl text-gray-600">BEST SCORE</p>
          <p className="font-comic text-6xl text-blue-600">
            {highScore.toLocaleString()}
          </p>

          <button
            type="button"
            onClick={onPlay}
            className="comic-btn font-comic mt-6 w-full bg-yellow-300 py-4 text-4xl hover:bg-yellow-200"
          >
            PLAY!
          </button>

          <button
            type="button"
            onClick={() => setShowHowToPlay(true)}
            className="comic-btn font-comic mt-4 w-full bg-white py-3 text-2xl hover:bg-gray-50"
          >
            HOW TO PLAY
          </button>

          <a
            href={PRIVACY_POLICY_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="comic-btn font-comic mt-4 block w-full bg-white py-2 text-xl text-[#1a1a2e] hover:bg-gray-50"
          >
            PRIVACY POLICY
          </a>
        </div>
      </div>

      <HowToPlay open={showHowToPlay} onOpenChange={setShowHowToPlay} />
    </div>
  );
}
