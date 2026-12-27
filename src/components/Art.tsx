// Ilustrações dos projetos, em HTML e SVG. Só se movem enquanto estão na tela (data-view, em main.ts).

const stops = Array.from({ length: 12 }, (_, i) => {
  const row = Math.floor(i / 3);
  const col = row % 2 ? 2 - (i % 3) : i % 3;
  return { x: 70 + col * 130, y: 60 + row * 115 };
});
const trail = stops.reduce((d, { x, y }, i) => {
  if (!i) return `M${x} ${y}`;
  const side = x > 200 ? 75 : -75;
  return i % 3 ? `${d} L${x} ${y}` : `${d} C${x + side} ${stops[i - 1].y} ${x + side} ${y} ${x} ${y}`;
}, '');

export function TrailArt() {
  return (
    <svg className="trail" aria-hidden="true" viewBox="0 0 400 465">
      <path className="trail__base" d={trail} />
      <path className="trail__line" d={trail} pathLength={1} />
      {stops.map(({ x, y }, i) => (
        <g key={i} className="trail__stop" style={{ '--i': i, transformOrigin: `${x}px ${y}px` } as React.CSSProperties}>
          <circle cx={x} cy={y} r="31" />
          <text x={x} y={y + 8}>{i + 1}</text>
        </g>
      ))}
    </svg>
  );
}
