// lib/types.ts

export interface ColorType {
  name: string;
  hex: string;   // used for button backgrounds
  rgb: string;   // CSS color string, used for the word text
}

export type GamePhase = 'menu' | 'playing' | 'game_over';

export interface GameRound {
  wordName: string;          // the color name shown on screen (e.g. "Blue")
  textColor: ColorType;      // the color the word is painted in
  correctAnswer: string;     // name of textColor, the only correct click
  options: ColorType[];      // 4 buttons, always includes correctAnswer
}

export interface HighScoreRecord {
  score: number;
  timestamp: string;         // ISO 8601
}
