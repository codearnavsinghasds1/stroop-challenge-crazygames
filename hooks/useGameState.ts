// hooks/useGameState.ts

import { useCallback, useEffect, useLayoutEffect, useReducer, useRef } from 'react';
import { HIGHSCORE_STORAGE_KEY, MAX_MISSES, TIMEOUT_ANSWER } from '@/lib/constants';
import {
  calculateDifficulty,
  generateGameRound,
  levelFromCombo,
  pointsForCorrect,
} from '@/lib/gameLogic';
import type { GamePhase, GameRound } from '@/lib/types';
import { useLocalStorage } from './useLocalStorage';
import { useTimer } from './useTimer';

interface GameState {
  phase: GamePhase;
  round: GameRound | null;
  roundId: number;      // increments every round so the timer restarts
  score: number;
  combo: number;
  maxCombo: number;
  misses: number;
  bestAtStart: number;  // best score when this run began, used for "NEW RECORD"
}

type GameAction =
  | { type: 'start'; round: GameRound; bestScore: number }
  | { type: 'answer'; choice: string; roundId: number; nextRound: GameRound };

const initialState: GameState = {
  phase: 'menu',
  round: null,
  roundId: 0,
  score: 0,
  combo: 0,
  maxCombo: 0,
  misses: 0,
  bestAtStart: 0,
};

function gameReducer(state: GameState, action: GameAction): GameState {
  switch (action.type) {
    case 'start':
      return {
        phase: 'playing',
        round: action.round,
        roundId: state.roundId + 1,
        score: 0,
        combo: 0,
        maxCombo: 0,
        misses: 0,
        bestAtStart: action.bestScore,
      };

    case 'answer': {
      // Ignore answers or timeouts for a round that has already ended.
      if (state.phase !== 'playing' || !state.round) return state;
      if (action.roundId !== state.roundId) return state;

      if (action.choice === state.round.correctAnswer) {
        const points = pointsForCorrect(levelFromCombo(state.combo));
        const combo = state.combo + 1;
        return {
          ...state,
          score: state.score + points,
          combo,
          maxCombo: Math.max(state.maxCombo, combo),
          round: action.nextRound,
          roundId: state.roundId + 1,
        };
      }

      // Wrong answer or timeout: reset combo (and therefore level), count a miss.
      const misses = state.misses + 1;
      const isOver = misses >= MAX_MISSES;
      return {
        ...state,
        combo: 0,
        misses,
        phase: isOver ? 'game_over' : 'playing',
        round: isOver ? state.round : action.nextRound,
        roundId: state.roundId + 1,
      };
    }

    default:
      return state;
  }
}

export function useGameState() {
  const [highScore, setHighScore, isLoaded] = useLocalStorage<number>(HIGHSCORE_STORAGE_KEY, 0);
  const [state, dispatch] = useReducer(gameReducer, initialState);

  // Always holds the latest state, so answers are checked against the current round.
  const stateRef = useRef(state);
  useLayoutEffect(() => {
    stateRef.current = state;
  });

  const level = levelFromCombo(state.combo);
  const { timeLimit } = calculateDifficulty(level);

  const handleAnswer = useCallback((choice: string) => {
    const current = stateRef.current;
    const isCorrect = current.round !== null && choice === current.round.correctAnswer;
    const nextCombo = isCorrect ? current.combo + 1 : 0;
    dispatch({
      type: 'answer',
      choice,
      roundId: current.roundId,
      nextRound: generateGameRound(nextCombo, current.round),
    });
  }, []);

  // The timer passes the round it was started for, so a late timeout can't count against a newer round.
  const handleTimeout = useCallback((roundKey: number) => {
    const current = stateRef.current;
    dispatch({
      type: 'answer',
      choice: TIMEOUT_ANSWER,
      roundId: roundKey,
      nextRound: generateGameRound(0, current.round),
    });
  }, []);

  const startGame = useCallback(() => {
    dispatch({
      type: 'start',
      round: generateGameRound(0, null),
      bestScore: highScore,
    });
  }, [highScore]);

  const displayTime = useTimer({
    duration: timeLimit,
    resetKey: state.roundId,
    active: state.phase === 'playing',
    onTimeUp: handleTimeout,
  });

  // Save the best score once, when the run ends.
  useEffect(() => {
    if (state.phase === 'game_over' && state.score > highScore) {
      setHighScore(state.score);
    }
  }, [state.phase, state.score, highScore, setHighScore]);

  return {
    phase: state.phase,
    round: state.round,
    score: state.score,
    combo: state.combo,
    maxCombo: state.maxCombo,
    misses: state.misses,
    level,
    displayTime,
    isTimeUp: state.phase === 'playing' && displayTime <= 0,
    highScore,
    isLoaded,
    isNewRecord: state.phase === 'game_over' && state.score > state.bestAtStart,
    startGame,
    handleAnswer,
  };
}
