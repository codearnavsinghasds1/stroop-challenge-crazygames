'use client';

import type { ColorType } from '@/lib/types';
import { ColorButton } from './ColorButton';

interface ColorButtonGridProps {
  options: ColorType[];
  onColorSelect: (colorName: string) => void;
  disabled?: boolean;
}

export function ColorButtonGrid({ options, onColorSelect, disabled }: ColorButtonGridProps) {
  return (
    <div className="grid w-full max-w-xs grid-cols-2 gap-4">
      {options.map((option) => (
        <ColorButton
          key={option.name}
          option={option}
          onSelect={onColorSelect}
          disabled={disabled}
        />
      ))}
    </div>
  );
}
