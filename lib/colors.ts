// lib/colors.ts

import type { ColorType } from './types';

// Available from the start.
export const BASE_COLORS: ColorType[] = [
  { name: 'Red',    hex: '#FF3232', rgb: 'rgb(255, 50, 50)' },
  { name: 'Blue',   hex: '#3264FF', rgb: 'rgb(50, 100, 255)' },
  { name: 'Green',  hex: '#32C832', rgb: 'rgb(50, 200, 50)' },
  { name: 'Yellow', hex: '#FFC832', rgb: 'rgb(255, 200, 50)' },
  { name: 'Black',  hex: '#323232', rgb: 'rgb(50, 50, 50)' },
];

// Unlocked at COLOR_UNLOCK_COMBO (see constants.ts).
export const BONUS_COLORS: ColorType[] = [
  { name: 'Purple', hex: '#9B59B6', rgb: 'rgb(155, 89, 182)' },
  { name: 'Orange', hex: '#FF8C00', rgb: 'rgb(255, 140, 0)' },
];

export const COLOR_COMBOS: ColorType[] = [...BASE_COLORS, ...BONUS_COLORS];

export const UI_COLORS = {
  background: '#F5F7FA',
  surface: '#FFFFFF',
  text: {
    primary: '#1F2937',
    secondary: '#6B7280',
    muted: '#9CA3AF',
  },
  accent: {
    blue: '#3B82F6',
    orange: '#F97316',
    green: '#10B981',
  },
} as const;
