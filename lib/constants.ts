// lib/constants.ts

export const ROUND_TIME_START = 3.0;     // seconds at level 1
export const ROUND_TIME_MIN = 1.0;       // floor for difficulty scaling
export const ROUND_TIME_STEP = 0.2;      // seconds removed per level
export const TIMER_TICK_MS = 50;         // timer update interval

export const POINTS_PER_CORRECT = 100;
export const COMBO_PER_LEVEL = 10;       // correct answers needed per level-up
export const MULTIPLIER_STEP = 0.5;      // multiplier added per level
export const MAX_MULTIPLIER = 10;

export const COLOR_UNLOCK_COMBO = 10;    // combo needed to add Purple and Orange

export const MAX_MISSES = 3;             // wrong answers or timeouts that end a run

export const TIMEOUT_ANSWER = 'TIMEOUT'; // sentinel passed to handleAnswer on timeout
export const HIGHSCORE_STORAGE_KEY = 'stroop_highscore';

export const PRIVACY_POLICY_URL =
  'https://www.termsfeed.com/live/ef570478-8aeb-4055-8f1e-85966039e3ee';
