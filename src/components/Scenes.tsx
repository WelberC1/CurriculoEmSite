import { TrailArt } from './Art';

// Telas desenhadas em SVG, sem dado da empresa. O movimento fica em styles/scenes.css e só roda com a cena na tela.
const at = (i: number) => ({ '--i': i }) as React.CSSProperties;
const Box = ({ r = 5, ...props }: React.SVGProps<SVGRectElement> & { r?: number }) => <rect rx={r} {...props} />;

function Window({ x, y, w, h, title, children }: { x: number; y: number; w: number; h: number; title: string; children: React.ReactNode }) {
  return (
    <g transform={`translate(${x} ${y})`}>
      <Box className="s-shadow" x={4} y={10} width={w - 8} height={h} r={12} />
      <Box className="s-paper" width={w} height={h} r={10} />
      <path className="s-bar" d={`M0 10a10 10 0 0 1 10-10H${w - 10}a10 10 0 0 1 10 10V26H0Z`} />
      {[12, 21, 30].map((cx, i) => (
        <circle key={cx} cx={cx} cy={13} r={2.8} className={['s-coral', 's-yellow', 's-cyan'][i]} />
      ))}
      <text className="s-title" x={42} y={17}>
        {title}
      </text>
      {children}
    </g>
  );
}

const Cursor = () => <path className="s-cursor" d="M0 0 0 17 4.6 13 7.8 20 11 18.6 7.9 11.8 14 11.4Z" />;

const nodes = [
  ['Clientes', 14, 34], ['Bancos', 14, 128], ['Arquivos', 14, 222],
  ['Sistemas internos', 276, 34], ['Governo', 276, 128], ['Outros serviços', 276, 222],
] as const;
const glyphs: Record<string, string> = {
  'Clientes': 'M12 11a3.5 3.5 0 1 0 0-7 3.5 3.5 0 0 0 0 7ZM5 20a7 7 0 0 1 14 0',
  'Bancos': 'M4 9 12 4l8 5ZM6 10v7M12 10v7M18 10v7M4 20h16',
  'Arquivos': 'M6 3h8l4 4v14H6ZM14 3v4h4M9 12h6M9 16h6',
  'Sistemas internos': 'M3 5h18v11H3ZM9 20h6M12 16v4',
  'Governo': 'M5 12a7 7 0 0 1 14 0ZM12 5V2M4 12h16M6 12v6M12 12v6M18 12v6M4 20h16',
  'Outros serviços': 'M7 18a4 4 0 0 1 0-8 5.5 5.5 0 0 1 10.500-1A4.500 4.500 0 0 1 17 18Z',
};

function Integrations() {
  return (
    <svg viewBox="0 0 400 300">
      {nodes.map(([name, x, y], i) => {
        const from = x < 200 ? x + 110 : x;
        const d = `M${from} ${y + 22}C${from + (x < 200 ? 34 : -34)} ${y + 22} ${x < 200 ? 128 : 272} 150 ${x < 200 ? 152 : 248} 150`;
        return (
          <g key={name}>
            <path className="s-wire" d={d} />
            <path className="s-pulse" pathLength={1} d={d} style={at(i)} />
            <path className="s-pulse s-pulse--back" pathLength={1} d={d} style={at(i)} />
            <g className="s-pop" style={at(i)}>
              <Box className="s-shadow" x={x + 3} y={y + 7} width={104} height={44} r={11} />
              <Box className="s-paper" x={x} y={y} width={110} height={44} r={10} />
              <path className="s-icon" transform={`translate(${x + 8} ${y + 11.5}) scale(.88)`} d={glyphs[name]} />
              <text className="s-label" x={x + 34} y={y + (name.includes(' ') ? 19 : 26)}>
                {name.split(' ').map((word, n) => (
                  <tspan key={word} x={x + 34} dy={n * 12}>
                    {word}
                  </tspan>
                ))}
              </text>
            </g>
          </g>
        );
      })}
      <Box className="s-ring" x={146} y={96} width={108} height={108} r={26} />
      <Box className="s-shadow" x={154} y={112} width={92} height={96} r={22} />
      <Box className="s-core" x={150} y={100} width={100} height={100} r={22} />
      <g transform="translate(200 138)">
        <g className="s-gear">
          {[0, 45, 90, 135].map((angle) => (
            <Box key={angle} x={-21} y={-4} width={42} height={8} r={2} transform={`rotate(${angle})`} />
          ))}
          <circle r={15} />
          <circle r={6} className="s-core" />
        </g>
      </g>
      <text className="s-core-label" x={200} y={182}>
        Nossas APIs
      </text>
    </svg>
  );
}

function Web() {
  return (
    <svg viewBox="0 0 400 300">
      <g className="s-float">
        <Window x={186} y={14} w={204} h={150} title="Intranet">
          {[34, 52, 44, 70, 86].map((h, i) => (
            <Box key={i} className={`s-grow ${i === 4 ? 's-coral' : 's-blue'}`} style={at(i)} x={16 + i * 19} y={134 - h} width={12} height={h} r={2} />
          ))}
          <g transform="translate(158 88) rotate(-90)">
            <circle className="s-donut" r={25} />
            <circle className="s-donut s-donut--fill" r={25} pathLength={1} />
          </g>
        </Window>
      </g>
      <Window x={10} y={82} w={296} h={200} title="Portal do cliente">
        <path className="s-side" d="M0 26H66V200H10A10 10 0 0 1 0 190Z" />
        {['Acompanhar', 'Relatórios', 'Indicadores', 'Dashboards'].map((name, i) => (
          <g key={name}>
            {i === 0 && <Box className="s-blue" x={5} y={37} width={56} height={16} r={4} />}
            <text className={i ? 's-tiny' : 's-tiny s-tiny--on'} x={10} y={48 + i * 21}>
              {name}
            </text>
          </g>
        ))}
        <text className="s-label" x={80} y={48}>
          Acompanhamento
        </text>
        {[0, 1, 2, 3, 4].map((i) => (
          <g key={i} transform={`translate(80 ${59 + i * 26})`}>
            <Box className="s-soft" width={204} height={20} r={5} />
            <Box className="s-dark" x={8} y={8} width={[44, 58, 36, 52, 40][i]} height={4} r={2} />
            <Box className="s-grey" x={78} y={8} width={[34, 26, 40, 30, 36][i]} height={4} r={2} />
            <Box className={i % 2 ? 's-done' : 's-wait'} x={132} y={3} width={66} height={14} r={4} />
            <text className="s-tiny s-chip" x={165} y={13}>
              {i % 2 ? 'Concluído' : 'Em andamento'}
            </text>
            {i % 2 === 0 && (
              <g className="s-change" style={at(i / 2)}>
                <Box className="s-done" x={132} y={3} width={66} height={14} r={4} />
                <text className="s-tiny s-chip" x={165} y={13}>
                  Concluído
                </text>
              </g>
            )}
          </g>
        ))}
        <g className="s-walk">
          <Cursor />
        </g>
      </Window>
    </svg>
  );
}

function Desktop() {
  const card = (x: number, y: number, tone: string, i = 0) => (
    <g key={`${x}-${y}`} className="s-pop" style={at(i)}>
      <Box className="s-paper s-edge" x={x} y={y} width={82} height={29} r={5} />
      <Box className={tone} x={x + 8} y={y + 8} width={22} height={5} r={2} />
      <Box className="s-grey" x={x + 8} y={y + 18} width={58} height={4} r={2} />
    </g>
  );
  return (
    <svg viewBox="0 0 400 300">
      <path className="s-stand" d="M172 244h56l8 34h-72ZM130 278h140a6 6 0 0 1 6 6H124a6 6 0 0 1 6-6Z" />
      <Box className="s-shadow" x={34} y={26} width={332} height={226} r={16} />
      <Box className="s-frame" x={30} y={14} width={340} height={232} r={14} />
      <Window x={40} y={24} w={320} h={212} title="Controle da operação">
        {['Abrir', 'Salvar', 'Exportar', 'Filtrar'].map((name, i) => (
          <g key={name}>
            <Box className={i ? 's-soft' : 's-blue'} x={10 + i * 54} y={33} width={48} height={16} r={4} />
            <text className={`s-tiny s-chip ${i ? '' : 's-tiny--on'}`} x={34 + i * 54} y={44}>
              {name}
            </text>
          </g>
        ))}
        {['A fazer', 'Em andamento', 'Pronto'].map((name, i) => (
          <g key={name}>
            <Box className="s-soft" x={10 + i * 102} y={57} width={96} height={146} r={7} />
            <text className="s-tiny s-tiny--strong" x={18 + i * 102} y={71}>
              {name}
            </text>
          </g>
        ))}
        {card(17, 78, 's-coral', 1)}
        {card(17, 112, 's-coral', 2)}
        {card(17, 146, 's-coral', 3)}
        {card(119, 78, 's-yellow', 2)}
        {card(221, 78, 's-teal', 3)}
        {card(221, 112, 's-teal', 4)}
        <g className="s-drag">
          {card(119, 112, 's-blue')}
          <g transform="translate(180 130)">
            <Cursor />
          </g>
        </g>
      </Window>
    </svg>
  );
}

function Robots() {
  return (
    <svg viewBox="0 0 400 300">
      <Box className="s-shadow" x={28} y={52} width={128} height={196} r={12} />
      <path className="s-paper" d="M34 40H132L156 64V230a10 10 0 0 1-10 10H34a10 10 0 0 1-10-10V50A10 10 0 0 1 34 40Z" />
      <path className="s-grey" d="M132 40 156 64H138a6 6 0 0 1-6-6Z" />
      <Box className="s-coral" x={36} y={54} width={34} height={17} r={4} />
      <text className="s-tiny s-chip s-tiny--on" x={53} y={66}>
        PDF
      </text>
      {[0, 1, 2, 3].map((i) => (
        <g key={i}>
          <Box className="s-grey" x={36} y={86 + i * 36} width={38} height={4} r={2} />
          <Box className="s-dark" x={36} y={96 + i * 36} width={[86, 62, 94, 70][i]} height={6} r={3} />
          <Box className="s-found" style={at(i)} x={31} y={91 + i * 36} width={[96, 72, 104, 80][i]} height={16} r={4} />
        </g>
      ))}
      <Box className="s-scan" x={18} y={78} width={144} height={3} r={1.5} />
      <Window x={236} y={78} w={150} h={176} title="Sistema">
        {[0, 1, 2, 3].map((i) => (
          <g key={i}>
            <Box className="s-soft s-edge" x={12} y={38 + i * 32} width={126} height={22} r={5} />
            <Box className="s-type s-blue" style={at(i)} x={20} y={46 + i * 32} width={[86, 62, 94, 70][i]} height={6} r={3} />
          </g>
        ))}
      </Window>
      {[0, 1, 2, 3].map((i) => (
        <path key={i} className="s-pulse s-pulse--field" pathLength={1} style={at(i)} d={`M${[128, 104, 136, 112][i]} ${99 + i * 36}C190 ${99 + i * 36} 200 ${127 + i * 32} 248 ${127 + i * 32}`} />
      ))}
      <g className="s-bob">
        <path className="s-antenna" d="M200 26V12" />
        <circle className="s-yellow" cx={200} cy={11} r={5} />
        <Box className="s-core" x={168} y={25} width={64} height={48} r={14} />
        <Box className="s-face" x={175} y={33} width={50} height={27} r={9} />
        <circle className="s-eye" cx={190} cy={46} r={5} />
        <circle className="s-eye" cx={210} cy={46} r={5} />
      </g>
    </svg>
  );
}

function Banking() {
  return (
    <svg viewBox="0 0 400 300">
      {['Banco', 'Empresa'].map((name, side) => (
        <Window key={name} x={side ? 226 : 16} y={24} w={158} h={252} title={name}>
          {[0, 1, 2, 3, 4].map((i) => (
            <g key={i} transform={`translate(10 ${38 + i * 41})`}>
              <Box className="s-soft" width={138} height={32} r={6} />
              <Box className={side ? 's-blue' : 's-coral'} x={9} y={9} width={14} height={14} r={4} />
              <Box className="s-dark" x={31} y={9} width={[52, 40, 60, 46, 54][i]} height={5} r={2} />
              <Box className="s-grey" x={31} y={19} width={34} height={4} r={2} />
              <Box className="s-dark" x={104} y={13} width={26} height={6} r={3} />
              <Box className="s-match" style={at(i)} width={138} height={32} r={6} />
            </g>
          ))}
        </Window>
      ))}
      {[0, 1, 2, 3, 4].map((i) => (
        <g key={i} style={at(i)}>
          <path className="s-link" pathLength={1} d={`M164 ${78 + i * 41}H236`} />
          <g className="s-check">
            <circle className="s-teal" cx={200} cy={78 + i * 41} r={13} />
            <path d={`m194 ${78 + i * 41} 4.500 4.500 8-9`} />
          </g>
        </g>
      ))}
    </svg>
  );
}

function Daily() {
  return (
    <svg viewBox="0 0 400 300">
      <Window x={12} y={14} w={180} h={150} title="Requisitos">
        {[0, 1, 2, 3].map((i) => (
          <g key={i}>
            <Box className="s-soft s-edge" x={14} y={40 + i * 26} width={16} height={16} r={4} />
            <g className="s-check" style={at(i)}>
              <Box className="s-blue" x={14} y={40 + i * 26} width={16} height={16} r={4} />
              <path d={`m18 ${48 + i * 26} 3 3 5.500-6`} />
            </g>
            <Box className="s-dark" x={40} y={45 + i * 26} width={[104, 82, 116, 70][i]} height={6} r={3} />
          </g>
        ))}
      </Window>
      <Window x={208} y={14} w={180} h={150} title="KPIs">
        {[38, 56, 48, 74, 66, 92].map((h, i) => (
          <Box key={i} className={`s-grow ${i === 5 ? 's-coral' : 's-blue'}`} style={at(i)} x={17 + i * 25} y={136 - h} width={17} height={h} r={3} />
        ))}
      </Window>
      {['SQL Server', 'PostgreSQL'].map((name, i) => (
        <g key={name} className="s-pop" style={at(i + 3)} transform={`translate(${14 + i * 92} 188)`}>
          <path className={i ? 's-core' : 's-cyl'} d="M0 14C0 5 18 0 42 0S84 5 84 14V80C84 89 66 94 42 94S0 89 0 80Z" />
          <path className="s-rim" d="M0 14C0 23 18 28 42 28S84 23 84 14M0 62C0 71 18 76 42 76S84 71 84 62" />
          <text className={`s-label s-chip ${i ? 's-tiny--on' : ''}`} x={42} y={50}>
            {name}
          </text>
        </g>
      ))}
      <Box className="s-frame" x={208} y={188} width={180} height={94} r={12} />
      <path className="s-wire" d="M236 224H360" />
      <path className="s-pulse s-pulse--slow" pathLength={1} d="M236 224H360" />
      {['Código', 'Build', 'Deploy'].map((name, i) => (
        <g key={name}>
          <circle className={['s-blue', 's-blue', 's-teal'][i]} cx={238 + i * 60} cy={224} r={14} />
          <path className="s-white-line" transform={`translate(${238 + i * 60} 224)`} d={['m-3-5-5 5 5 5m6-10 5 5-5 5', 'M0-6 6-3V4L0 7-6 4V-3ZM-6-3 0 0 6-3M0 0V7', 'M0 6V-6m-5 5 5-5 5 5'][i]} />
          <text className="s-label s-chip s-tiny--on" x={238 + i * 60} y={260}>
            {name}
          </text>
        </g>
      ))}
    </svg>
  );
}

function Atlas() {
  return (
    <div className="shot">
      <img src="/img/brasil-medido.webp" width={1280} height={800} loading="lazy" alt="" />
    </div>
  );
}

/** Na ordem de `stops`. */
export const scenes = [Integrations, Web, Desktop, Robots, Banking, Daily, Atlas, TrailArt];
