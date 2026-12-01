'use client';

import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from '@/components/ui/dialog';

interface HowToPlayProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
}

const STEPS = [
  'You will see a color name, such as RED.',
  'The word is painted in a DIFFERENT color.',
  'Click the color the text is painted in, not the word.',
  'Each round has a countdown. Running out of time counts as a miss.',
  'Build combos to raise your level. Higher levels shorten the timer and boost points.',
  'Three misses ends the run.',
];

export function HowToPlay({ open, onOpenChange }: HowToPlayProps) {
  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent
        className="comic-panel max-w-md border-4 p-6 sm:max-w-md"
        style={{ background: '#ffffff', opacity: 1 }}
      >
        <DialogHeader>
          <DialogTitle className="font-comic text-center text-4xl text-[#1a1a2e]">
            HOW TO PLAY
          </DialogTitle>
          <DialogDescription className="font-comic text-center text-xl text-gray-600">
            Click the TEXT COLOR, not the word!
          </DialogDescription>
        </DialogHeader>
        <ol className="mt-4 space-y-3 text-base font-semibold text-[#1a1a2e]">
          {STEPS.map((step, i) => (
            <li key={step} className="flex gap-3">
              <span className="font-comic flex h-8 w-8 shrink-0 items-center justify-center rounded-full border-4 border-[#1a1a2e] bg-yellow-300 text-lg">
                {i + 1}
              </span>
              <span>{step}</span>
            </li>
          ))}
        </ol>
      </DialogContent>
    </Dialog>
  );
}
