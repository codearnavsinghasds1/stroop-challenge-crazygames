'use client';

import type { ColorType } from '@/lib/types';

interface ColorButtonProps {
  option: ColorType;
  onSelect: (colorName: string) => void;
  disabled?: boolean;
}

export function ColorButton({ option, onSelect, disabled }: ColorButtonProps) {
  return (
    <button
      type="button"
      onClick={() => onSelect(option.name)}
      disabled={disabled}
      aria-label={`Select ${option.name}`}
      className="comic-btn font-comic min-h-[80px] w-full bg-white text-3xl text-[#1a1a2e] hover:bg-yellow-50 sm:min-h-[96px]"
    >
      {option.name.toUpperCase()}
    </button>
  );
}
