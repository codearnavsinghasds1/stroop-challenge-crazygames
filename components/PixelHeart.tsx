'use client';

const HEART_PIXELS = [
  '.XX.XX.',
  'XXXXXXX',
  'XXXXXXX',
  '.XXXXX.',
  '..XXX..',
  '...X...',
];

interface PixelHeartProps {
  filled: boolean;
  size?: number;
}

export function PixelHeart({ filled, size = 28 }: PixelHeartProps) {
  const color = filled ? '#ff3b5c' : '#d1d5db';

  return (
    <svg
      width={size}
      height={(size * 6) / 7}
      viewBox="0 0 7 6"
      shapeRendering="crispEdges"
      aria-hidden="true"
    >
      {HEART_PIXELS.flatMap((row, y) =>
        row.split('').map((cell, x) =>
          cell === 'X' ? (
            <rect key={`${x}-${y}`} x={x} y={y} width={1} height={1} fill={color} />
          ) : null
        )
      )}
    </svg>
  );
}
