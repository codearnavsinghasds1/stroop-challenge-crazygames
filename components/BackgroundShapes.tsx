'use client';

const SHAPES = [
  { top: '8%', left: '4%', size: 56, radius: '50%', delay: '0s' },
  { top: '18%', left: '88%', size: 40, radius: '6px', delay: '1.2s' },
  { top: '70%', left: '6%', size: 48, radius: '6px', delay: '2.4s' },
  { top: '78%', left: '84%', size: 64, radius: '50%', delay: '0.6s' },
  { top: '42%', left: '93%', size: 28, radius: '4px', delay: '1.8s' },
];

export function BackgroundShapes() {
  return (
    <>
      {SHAPES.map((shape, i) => (
        <span
          key={i}
          aria-hidden="true"
          className="float-shape"
          style={{
            top: shape.top,
            left: shape.left,
            width: shape.size,
            height: shape.size,
            borderRadius: shape.radius,
            background: '#ffffff',
            border: '4px solid #1a1a2e',
            animationDelay: shape.delay,
          }}
        />
      ))}
    </>
  );
}
