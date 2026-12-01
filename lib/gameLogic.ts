// lib/gameLogic.ts

import { BASE_COLORS, COLOR_COMBOS } from './colors';
import {
  COLOR_UNLOCK_COMBO,
  COMBO_PER_LEVEL,
  MAX_MULTIPLIER,
  MULTIPLIER_STEP,
  POINTS_PER_CORRECT,
  ROUND_TIME_MIN,
  ROUND_TIME_START,
  ROUND_TIME_STEP,
} from './constants';
import type { ColorType, GameRound } from './types';

function randomItem<T>(items: T[]): T {
  return items[Math.floor(Math.random() * items.length)];
}

function shuffle<T>(items: T[]): T[] {
  const copy = [...items];
  for (let i = copy.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [copy[i], copy[j]] = [copy[j], copy[i]];
  }
  return copy;
}

/**
 * Builds the next round.
 * - Purple and Orange only appear once the combo reaches COLOR_UNLOCK_COMBO.
 * - The word and the text color never match the previous round's, so the
 *   same color never repeats back to back.
 */
export function generateGameRound(combo: number, previous: GameRound | null): GameRound {
  const pool: ColorType[] = combo >= COLOR_UNLOCK_COMBO ? COLOR_COMBOS : BASE_COLORS;

  let wordColor: ColorType;
  let textColor: ColorType;
  do {
    wordColor = randomItem(pool);
    textColor = randomItem(pool.filter((c) => c.name !== wordColor.name));
  } while (
    previous !== null &&
    (wordColor.name === previous.wordName || textColor.name === previous.textColor.name)
  );

  // Three distractors plus the correct color, all distinct.
  const distractors = shuffle(pool.filter((c) => c.name !== textColor.name)).slice(0, 3);
  const options = shuffle([textColor, ...distractors]);

  return {
    wordName: wordColor.name,
    textColor,
    correctAnswer: textColor.name,
    options,
  };
}

export function levelFromCombo(combo: number): number {
  return Math.floor(combo / COMBO_PER_LEVEL) + 1;
}

export function calculateDifficulty(level: number) {
  return {
    timeLimit: Math.max(ROUND_TIME_MIN, ROUND_TIME_START - (level - 1) * ROUND_TIME_STEP),
    multiplier: Math.min(MAX_MULTIPLIER, 1 + (level - 1) * MULTIPLIER_STEP),
  };
}

export function pointsForCorrect(level: number): number {
  return Math.round(POINTS_PER_CORRECT * calculateDifficulty(level).multiplier);
}
