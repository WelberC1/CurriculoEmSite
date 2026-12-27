// Trilha da Multiplicação em SVG: fases, conta e coruja seguem as telas do aplicativo. O movimento fica em styles/scenes.css.
const at = (i: number) => ({ '--i': i }) as React.CSSProperties;
const star = 'M0-6 1.8-1.9 6.2-1.6 2.8 1.3 3.9 5.6 0 3.2-3.9 5.6-2.8 1.3-6.2-1.6-1.8-1.9Z';

const phases = [
  { name: 'Monte o Retângulo', x: 26, y: 66 },
  { name: 'Cálculo Rápido', x: 40, y: 140 },
  { name: 'Memória Numérica', x: 26, y: 214 },
];
const options = [33, 29, 27, 28];

const Stars = ({ x, y, className }: { x: number; y: number; className?: string }) => (
  <>
    {[-1, 0, 1].map((n) => (
      <g key={n} transform={`translate(${x + n * 14} ${y})`}>
        <path className={`s-yellow ${className ?? ''}`} style={at(n + 1)} d={star} />
      </g>
    ))}
  </>
);

export function TrailArt() {
  return (
    <svg aria-hidden="true" viewBox="0 0 400 300">
      <rect className="s-shadow" x={16} y={18} width={368} height={258} rx={14} />
      <g transform="translate(12 8)">
        <rect className="t-app" width={376} height={258} rx={12} />
        <path className="s-bar" d="M0 12A12 12 0 0 1 12 0H364a12 12 0 0 1 12 12V26H0Z" />
        <circle className="s-coral" cx={13} cy={13} r={2.8} />
        <circle className="s-yellow" cx={22} cy={13} r={2.8} />
        <circle className="s-cyan" cx={31} cy={13} r={2.8} />
        <text className="s-title" x={43} y={17}>
          Trilha da Multiplicação
        </text>

        <path className="t-path" d="M26 66C26 104 40 102 40 140S26 178 26 214" />
        <path className="t-path t-path--done" d="M26 66C26 104 40 102 40 140" />
        <path className="t-path t-path--done t-next" pathLength={1} d="M40 140C40 178 26 178 26 214" />
        {phases.map(({ name, x, y }, i) => (
          <g key={name}>
            <circle className={['s-teal', 's-coral', 't-locked'][i]} cx={x} cy={y} r={17} />
            {i === 2 && <circle className="s-blue t-win t-unlock" cx={x} cy={y} r={17} />}
            <text className="t-number" x={x} y={y + 5.5}>
              {i + 1}
            </text>
            <text className="s-tiny s-tiny--on" x={x + 22} y={i < 2 ? y - 3 : y + 3}>
              {name}
            </text>
            {i < 2 && <Stars x={x + 42} y={y + 9} className={i ? 't-star' : ''} />}
          </g>
        ))}

        <text className="t-heading" x={252} y={48}>
          Cálculo Rápido
        </text>
        <rect className="t-locked" x={142} y={56} width={220} height={6} rx={3} />
        <rect className="s-coral t-time" x={142} y={56} width={220} height={6} rx={3} />
        <rect className="t-card" x={142} y={72} width={220} height={58} rx={10} />
        <text className="t-sum" x={226} y={111}>
          4 × 7 =
        </text>
        <text className="t-sum t-ask" x={296} y={111}>
          ?
        </text>
        <text className="t-sum t-sum--right t-win" x={296} y={111}>
          28
        </text>
        {options.map((n, i) => {
          const x = 142 + (i % 2) * 113;
          const y = 140 + Math.floor(i / 2) * 42;
          return (
            <g key={n}>
              <rect className="t-card" x={x} y={y} width={107} height={34} rx={8} />
              {n === 28 && <rect className="s-teal t-win" x={x} y={y} width={107} height={34} rx={8} />}
              <text className="t-number" x={x + 53.5} y={y + 22.5}>
                {n}
              </text>
            </g>
          );
        })}
        <g className="t-win" transform="translate(16 2)">
          <path className="s-paper" d="M184 224H278a7 7 0 0 1 7 7V233L294 238 285 242V244a7 7 0 0 1-7 7H184a7 7 0 0 1-7-7V231a7 7 0 0 1 7-7Z" />
          <text className="s-label s-chip" x={231} y={241}>
            Resposta certa!
          </text>
        </g>
        <path className="s-cursor t-cursor" d="M0 0 0 17 4.6 13 7.8 20 11 18.6 7.9 11.8 14 11.4Z" />
      </g>

      <g transform="translate(326 227) scale(.56)">
        <g className="t-owl">
          <path className="t-wing" d="M24 34 28 4 50 22ZM96 34 92 4 70 22Z" />
          <path className="t-body" d="M60 14c34 0 46 28 46 58 0 32-20 48-46 48S14 104 14 72C14 42 26 14 60 14Z" />
          <path className="t-wing" d="M16 70C6 82 8 100 22 108 24 94 24 82 16 70ZM104 70c10 12 8 30-6 38-2-14-2-26 6-38Z" />
          <ellipse className="t-belly" cx={60} cy={93} rx={26} ry={23} />
          <circle className="s-paper" cx={41} cy={51} r={21} />
          <circle className="s-paper" cx={79} cy={51} r={21} />
          <circle className="s-core s-eye" cx={41} cy={51} r={11} />
          <circle className="s-core s-eye" cx={79} cy={51} r={11} />
          <circle className="s-paper" cx={44} cy={47} r={3.5} />
          <circle className="s-paper" cx={82} cy={47} r={3.5} />
          <path className="s-yellow" d="M52 66H68L60 79Z" />
          <path className="s-yellow" d="M40 120a8 5 0 0 1 16 0 8 5 0 0 1-16 0ZM64 120a8 5 0 0 1 16 0 8 5 0 0 1-16 0Z" />
        </g>
      </g>
    </svg>
  );
}
