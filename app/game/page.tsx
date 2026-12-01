'use client';

import { useEffect, useRef, useState } from 'react';
import { GameBoard } from '@/components/GameBoard';
import { GameOver } from '@/components/GameOver';
import { PixelHeart } from '@/components/PixelHeart';
import { useGameState } from '@/hooks/useGameState';
import {
  gameplayStart,
  gameplayStop,
  happyTime,
  hasAdblock,
  loadingStart,
  loadingStop,
  showAd,
} from '@/lib/crazygames';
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

const ADBLOCK_NOTICE =
  'Ad blocker detected: extra life videos are off. You can still play normally.';
const NO_VIDEO_NOTICE = 'No video available right now. You can try again later.';

export default function GamePage() {
  const game = useGameState();

  const started = useRef(false);
  const endHandled = useRef(false);
  const happyDone = useRef(false);
  const lastScore = useRef(0);
  const lastMisses = useRef(0);

  const [muted, setMuted] = useState(false);
  const [shaking, setShaking] = useState(false);
  const [roundKey, setRoundKey] = useState(0);
  const [adBusy, setAdBusy] = useState(false);
  const [overReady, setOverReady] = useState(false);
  const [adblock, setAdblock] = useState(false);
  const [rewardBlocked, setRewardBlocked] = useState(false);
  const [offerDismissed, setOfferDismissed] = useState(false);
  const [notice, setNotice] = useState<string | null>(null);

  const lives = Math.max(0, MAX_MISSES - game.misses);

  // New key each round restarts the word's pop-in animation.
  useEffect(() => {
    if (game.round) setRoundKey((k) => k + 1);
  }, [game.round]);

  // Ad blocker check, once on load.
  useEffect(() => {
    hasAdblock().then(setAdblock);
  }, []);

  // CrazyGames loading events.
  useEffect(() => {
    loadingStart();
  }, []);

  useEffect(() => {
    if (game.isLoaded) loadingStop();
  }, [game.isLoaded]);

  // Start the first run once the saved score has loaded.
  useEffect(() => {
    if (game.isLoaded && !started.current) {
      started.current = true;
      playStart();
      game.startGame();
    }
  }, [game.isLoaded, game.startGame]);

  // Gameplay start/stop events, plus music that follows the round.
  useEffect(() => {
    if (game.phase === 'playing') {
      gameplayStart();
      startMusic();
    } else {
      gameplayStop();
      stopMusic();
    }
  }, [game.phase]);

  // Leaving the page: stop music and tell CrazyGames gameplay has stopped.
  useEffect(
    () => () => {
      stopMusic();
      gameplayStop();
    },
    []
  );

  // Run ended: show a midgame ad, then the GAME OVER panel.
  // A new round (play again or extra life) clears this state.
  useEffect(() => {
    if (game.phase === 'playing') {
      endHandled.current = false;
      setOverReady(false);
      return;
    }
    if (game.phase !== 'game_over' || endHandled.current) return;

    endHandled.current = true;
    setAdBusy(true);
    showAd('midgame').then(() => {
      setAdBusy(false);
      setOverReady(true);
    });
  }, [game.phase]);

  // Happy time only for a new record, and only once per run.
  useEffect(() => {
    if (overReady && game.isNewRecord && !happyDone.current) {
      happyDone.current = true;
      happyTime();
    }
  }, [overReady, game.isNewRecord]);

  // Correct answer: score went up.
  useEffect(() => {
    if (game.score > lastScore.current) playCorrect();
    lastScore.current = game.score;
  }, [game.score]);

  // Wrong answer or timeout: misses went up.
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
    setRewardBlocked(false);
    setOfferDismissed(false);
    setNotice(null);
    happyDone.current = false;
    playStart();
    game.startGame();
  };

  const handleWatchRewarded = async () => {
    setNotice(null);
    setAdBusy(true);
    const result = await showAd('rewarded');
    setAdBusy(false);

    if (result.watched) {
      game.revive();
      return;
    }
    // No reward on any failure. Hide the offer so no button leads nowhere.
    setRewardBlocked(true);
    setNotice(NO_VIDEO_NOTICE);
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

  const showRewardOffer =
    !game.revived && !adblock && !rewardBlocked && !offerDismissed;
  const panelNotice = notice ?? (adblock ? ADBLOCK_NOTICE : null);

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

      {adBusy && (
        <div className="fixed inset-0 z-[60] flex items-center justify-center bg-black/60">
          <div className="comic-panel px-8 py-6">
            <p className="font-comic text-3xl">LOADING...</p>
          </div>
        </div>
      )}

      {game.phase === 'game_over' && overReady && !adBusy && (
        <GameOver
          score={game.score}
          maxCombo={game.maxCombo}
          highScore={game.highScore}
          isNewRecord={game.isNewRecord}
          showRewardOffer={showRewardOffer}
          notice={panelNotice}
          onWatchRewarded={handleWatchRewarded}
          onDeclineReward={() => setOfferDismissed(true)}
          onPlayAgain={handlePlayAgain}
          onMenu={handleMenu}
        />
      )}
    </div>
  );
}
