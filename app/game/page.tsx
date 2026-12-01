'use client';

import { useEffect, useRef, useState } from 'react';
import { useRouter } from 'next/navigation';
import { GameBoard } from '@/components/GameBoard';
import { GameOver } from '@/components/GameOver';
import { PixelHeart } from '@/components/PixelHeart';
import { useGameState } from '@/hooks/useGameState';
import {
  playCorrect,
  playGameOver,
  playPointsLost,
  playStart,
  playWrong,
  startMusic,
  stopMusic,
  toggleMute,
} from '@/lib/audio';
import { MAX_MISSES } from '@/lib/constants';

export default function GamePage() {
  const router = useRouter();
  const game = useGameState();
  const started = useRef(false);
  const lastScore = useRef(0);
  const lastMisses = useRef(0);
  const [muted, setMuted] = useState(false);
  const [shaking, setShaking] = useState(false);

  // Counter that changes every round, used to restart the word's pop-in animation.
  // Updated in an effect so no time-dependent value is read during render.
  const [roundKey, setRoundKey] = useState(0);
  useEffect(() => {
    if (game.round) setRoundKey((k) => k + 1);
  }, [game.round]);

  const lives = Math.max(0, MAX_MISSES - game.misses);

  // Start once, after the saved high score has loaded, so "NEW RECORD" compares correctly.
  useEffect(() => {
    if (game.isLoaded && !started.current) {
      started.current = true;
      playStart();
      game.startGame();
    }
  }, [game.isLoaded, game.startGame]);

  // Background music runs only while a round is in play.
  useEffect(() => {
    if (game.phase === 'playing') {
      startMusic();
    } else {
      stopMusic();
    }
  }, [game.phase]);

  // Make sure music stops if the player leaves the page.
  useEffect(() => () => stopMusic(), []);

  // Correct answer: score went up.
  useEffect(() => {
    if (game.score > lastScore.current) playCorrect();
    lastScore.current = game.score;
  }, [game.score]);

  // Wrong answer or timeout: misses went up. Shake the screen and play the matching sound.
  useEffect(() => {
    if (game.misses > lastMisses.current) {
      playWrong();
      setShaking(true);
      const id = window.setTimeout(() => setShaking(false), 400);
      if (game.phase === 'game_over') {
        playGameOver();
      } else {
        playPointsLost();
      }
      lastMisses.current = game.misses;
      return () => window.clearTimeout(id);
    }
    lastMisses.current = game.misses;
  }, [game.misses, game.phase]);

  const handlePlayAgain = () => {
    playStart();
    game.startGame();
  };

  const handleToggleMute = () => {
    setMuted(toggleMute());
  };

  // Full page load so the menu reads the saved best score from storage again.
  const handleMenu = () => {
    window.location.assign('/');
  };

  if (!game.isLoaded || !game.round) {
    return (
      <div className="game-bg flex min-h-screen items-center justify-center">
        <p className="font-comic text-3xl text-white">LOADING...</p>
      </div>
    );
  }

  return (
    <div className={shaking ? 'animate-shake' : ''}>
      <GameBoard
        roundKey={roundKey}
        wordName={game.round.wordName}
        textColor={game.round.textColor}
        options={game.round.options}
        score={game.score}
        combo={game.combo}
        level={game.level}
        displayTime={game.displayTime}
        isTimeUp={game.isTimeUp}
        onAnswer={game.handleAnswer}
      />

      <div className="comic-panel fixed bottom-4 left-1/2 z-40 flex -translate-x-1/2 items-center gap-2 px-4 py-2">
        <span className="font-comic mr-1 text-xl">LIVES</span>
        {Array.from({ length: MAX_MISSES }, (_, i) => (
          <PixelHeart key={i} filled={i < lives} />
        ))}
      </div>

      <button
        type="button"
        onClick={handleToggleMute}
        aria-pressed={muted}
        className="comic-btn font-comic fixed bottom-4 right-4 z-40 bg-white px-4 py-2 text-xl hover:bg-gray-50"
      >
        {muted ? 'SOUND OFF' : 'SOUND ON'}
      </button>

      {game.phase === 'game_over' && (
        <GameOver
          score={game.score}
          maxCombo={game.maxCombo}
          highScore={game.highScore}
          isNewRecord={game.isNewRecord}
          onPlayAgain={handlePlayAgain}
          onMenu={handleMenu}
        />
      )}
    </div>
  );
}
