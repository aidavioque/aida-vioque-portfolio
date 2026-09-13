'use client';

import type { GeneratedShape } from './shapes';

type Props = {
  shape: GeneratedShape;
  strokeWidth?: number;
  className?: string;
  color?: string;
};

// Renders a generated shape as clean line art on a 100x100 canvas.
export default function ShapeView({
  shape,
  strokeWidth = 3,
  className,
  color = 'currentColor',
}: Props) {
  return (
    <svg
      viewBox="0 0 100 100"
      className={className}
      role="img"
      aria-label={`Forma: ${shape.name}`}
      fill="none"
      stroke={color}
      strokeWidth={strokeWidth}
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      {shape.paths.map((d, i) => (
        <path key={i} d={d} />
      ))}
    </svg>
  );
}
