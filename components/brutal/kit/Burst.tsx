/** A hand-cut spiky star. The seed changes the cut, so no two need to match. */
export function cut(points: number, inner: number, seed: number) {
  let state = seed;
  const random = () => (state = (state * 16807) % 2147483647) / 2147483647;
  const corners: string[] = [];
  for (let i = 0; i < points * 2; i++) {
    const angle = (Math.PI * i) / points - Math.PI / 2 + (random() - 0.5) * 0.2;
    const reach = i % 2 === 0 ? 50 * (0.66 + random() * 0.34) : 50 * inner * (0.8 + random() * 0.4);
    corners.push(`${(50 + reach * Math.cos(angle)).toFixed(1)} ${(50 + reach * Math.sin(angle)).toFixed(1)}`);
  }
  return `M${corners.join("L")}Z`;
}

export default function Burst({
  className,
  points = 11,
  inner = 0.36,
  seed = 7,
}: {
  className?: string;
  points?: number;
  inner?: number;
  seed?: number;
}) {
  return (
    <svg viewBox="0 0 100 100" className={className} aria-hidden="true" fill="currentColor">
      <path d={cut(points, inner, seed)} />
    </svg>
  );
}
