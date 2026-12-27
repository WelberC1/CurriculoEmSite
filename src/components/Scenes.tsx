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
  'Outros serviços': 'M7 18a4 4 0 0 1 0-8 5.5 5.5 0 0 1 10.5-1A4.5 4.5 0 0 1 17 18Z',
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
        <Window x={166} y={8} w={226} h={176} title="Intranet da equipe">
          <text className="s-tiny s-tiny--strong" x={14} y={41}>
            Processos por mês
          </text>
          {[16, 24, 20, 30, 27, 36].map((h, i) => (
            <Box key={i} className={`s-grow ${i === 5 ? 's-coral' : 's-blue'}`} style={at(i)} x={14 + i * 20} y={84 - h} width={13} height={h} r={2} />
          ))}
          <g transform="translate(180 72) rotate(-90)">
            <circle className="s-donut" r={24} />
            <circle className="s-donut s-donut--fill" r={24} pathLength={1} />
          </g>
          {['Importação', 'Exportação'].map((name, i) => (
            <g key={name}>
              <Box className={i ? 's-grey' : 's-teal'} x={150} y={114 + i * 15} width={8} height={8} r={2} />
              <text className="s-tiny" x={163} y={121 + i * 15}>
                {name}
              </text>
            </g>
          ))}
        </Window>
      </g>
      <Window x={8} y={100} w={290} h={190} title="Portal do cliente">
        <path className="s-side" d="M0 26H68V190H10A10 10 0 0 1 0 180Z" />
        {['Processos', 'Relatórios', 'Indicadores', 'Dashboards'].map((name, i) => (
          <g key={name}>
            {i === 0 && <Box className="s-blue" x={5} y={36} width={58} height={17} r={4} />}
            <text className={i ? 's-tiny' : 's-tiny s-tiny--on'} x={11} y={47.5 + i * 22}>
              {name}
            </text>
          </g>
        ))}
        <text className="s-label" x={78} y={45}>
          Meus processos
        </text>
        <Box className="s-sky" x={78} y={53} width={202} height={42} r={6} />
        <path className="s-route" d="M96 69H262" />
        <circle className="s-coral" cx={96} cy={69} r={4} />
        <circle className="s-teal" cx={262} cy={69} r={4} />
        <text className="s-tiny s-chip" x={99} y={87}>
          Origem
        </text>
        <text className="s-tiny s-chip" x={260} y={87}>
          Destino
        </text>
        <g className="s-plane">
          <path className="s-blue" d="M14 0c0-2-3-2.5-5-2.5H4L-3-11H-6L-3-2.5H-8L-11-6H-13L-11.5 0-13 6H-11L-8 2.5H-3L-6 11H-3L4 2.5H9C11 2.5 14 2 14 0Z" />
        </g>
        {[['Importação', 'Em trânsito'], ['Exportação', 'Embarcado'], ['Importação', 'Desembaraço']].map(([kind, stage], i) => (
          <g key={stage} transform={`translate(78 ${101 + i * 27})`}>
            <Box className="s-soft" width={202} height={23} r={5} />
            <text className="s-tiny s-tiny--strong" x={9} y={14.5}>
              {kind}
            </text>
            <Box className="s-grey" x={66} y={9.5} width={[40, 32, 46][i]} height={4} r={2} />
            <Box className={i === 1 ? 's-done' : 's-wait'} x={130} y={4} width={64} height={15} r={4} />
            <text className="s-tiny s-chip" x={162} y={14.5}>
              {stage}
            </text>
            {i !== 1 && (
              <g className="s-change" style={at(i / 2)}>
                <Box className="s-done" x={130} y={4} width={64} height={15} r={4} />
                <text className="s-tiny s-chip" x={162} y={14.5}>
                  Entregue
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

const steps = ['Embarque', 'Chegada', 'DUIMP', 'Desembaraço', 'Entrega'];

function Desktop() {
  return (
    <svg viewBox="0 0 400 300">
      <path className="s-stand" d="M172 244h56l8 34h-72ZM130 278h140a6 6 0 0 1 6 6H124a6 6 0 0 1 6-6Z" />
      <Box className="s-shadow" x={34} y={26} width={332} height={226} r={16} />
      <Box className="s-frame" x={30} y={14} width={340} height={232} r={14} />
      <Window x={40} y={24} w={320} h={212} title="Gestão de processos de comércio exterior">
        <path className="s-side" d="M0 26H62V212H10A10 10 0 0 1 0 202Z" />
        {['Importação', 'Exportação', 'DUIMP', 'DUE', 'Coleta', 'Follow-Up'].map((name, i) => (
          <g key={name}>
            {i === 0 && <Box className="s-blue" x={4} y={35} width={54} height={17} r={4} />}
            <text className={i ? 's-tiny' : 's-tiny s-tiny--on'} x={9} y={46.5 + i * 22}>
              {name}
            </text>
          </g>
        ))}
        <Box className="s-sky" x={70} y={34} width={242} height={58} r={6} />
        <path className="s-crane" d="M290 80V46M298 80V46M268 46H306M274 46V56M286 80H302" />
        <g className="s-ship">
          {['s-coral', 's-yellow', 's-teal', 's-coral'].map((tone, i) => (
            <Box key={i} className={tone} x={18 + i * 11} y={i % 2 ? 58 : 65} width={10} height={i % 2 ? 13 : 6} r={1} />
          ))}
          <path className="s-paper" d="M5 58H15V71H5Z" />
          <path className="s-core" d="M0 71H70L62 84H7Z" />
        </g>
        <path className="s-sea" d="M70 80q7.560-5 15.120 0t15.120 0 15.120 0 15.120 0 15.120 0 15.120 0 15.120 0 15.120 0 15.120 0 15.120 0 15.120 0 15.120 0 15.120 0 15.120 0 15.120 0 15.2 0V86a6 6 0 0 1-6 6H76a6 6 0 0 1-6-6Z" />
        <path className="s-track" d="M94 107H288" />
        {steps.map((name, i) => (
          <g key={name}>
            <circle className="s-todo" cx={94 + i * 48.5} cy={107} r={7} />
            <g className="s-check s-check--step" style={at(i)}>
              <circle className="s-teal" cx={94 + i * 48.5} cy={107} r={7} />
              <path d={`m${90.5 + i * 48.5} 107 2.5 2.5 4.5-5`} />
            </g>
            <text className="s-tiny s-chip" x={94 + i * 48.5} y={124}>
              {name}
            </text>
          </g>
        ))}
        {[['Importação', 'Em trânsito'], ['Importação', 'DUIMP registrada'], ['Exportação', 'Embarcado']].map(([kind, stage], i) => (
          <g key={stage} transform={`translate(70 ${132 + i * 25})`}>
            <Box className="s-soft" width={242} height={21} r={5} />
            <Box className="s-dark" x={8} y={8} width={[38, 32, 42][i]} height={5} r={2} />
            <text className="s-tiny s-tiny--strong" x={64} y={13.5}>
              {kind}
            </text>
            <Box className={i ? 's-done' : 's-wait'} x={156} y={3} width={78} height={15} r={4} />
            <text className="s-tiny s-chip" x={195} y={13.5}>
              {stage}
            </text>
          </g>
        ))}
      </Window>
    </svg>
  );
}

function Robots() {
  return (
    <svg viewBox="0 0 400 300">
      <Window x={164} y={16} w={224} h={196} title="Sistema de terceiros">
        {[0, 1, 2].map((i) => (
          <g key={i}>
            <Box className="s-grey" x={18} y={40 + i * 39} width={[46, 62, 38][i]} height={5} r={2} />
            <Box className="s-soft s-edge" x={18} y={49 + i * 39} width={188} height={21} r={5} />
            <Box className="s-type s-blue" style={at(i)} x={27} y={56.5 + i * 39} width={[118, 84, 140][i]} height={6} r={3} />
          </g>
        ))}
        <g className="s-press">
          <Box className="s-blue" x={18} y={160} width={64} height={24} r={6} />
          <text className="s-label s-chip s-tiny--on" x={50} y={176}>
            Enviar
          </text>
        </g>
        <g className="s-sent">
          <Box className="s-done" x={92} y={160} width={114} height={24} r={6} />
          <text className="s-label s-chip" x={149} y={176}>
            Tarefa concluída
          </text>
        </g>
        <g className="s-robo-cursor">
          <Cursor />
        </g>
      </Window>
      <Box className="s-frame" x={10} y={266} width={380} height={12} r={6} />
      <Box className="s-core" x={74} y={138} width={24} height={26} r={3} />
      <g className="s-bob">
        <path className="s-antenna" d="M86 62V42" />
        <circle className="s-yellow" cx={86} cy={38} r={7} />
        <Box className="s-core" x={22} y={104} width={14} height={28} r={5} />
        <Box className="s-core" x={136} y={104} width={14} height={28} r={5} />
        <Box className="s-robot" x={32} y={62} width={108} height={88} r={24} />
        <Box className="s-core" x={43} y={78} width={86} height={50} r={16} />
        <circle className="s-eye" cx={69} cy={101} r={8} />
        <circle className="s-eye" cx={103} cy={101} r={8} />
        <path className="s-smile" d="M78 114q8 6 16 0" />
      </g>
      <path className="s-robot" d="M42 182a20 20 0 0 1 20-20H110a20 20 0 0 1 20 20V266H42Z" />
      <Box className="s-core" x={62} y={182} width={48} height={32} r={8} />
      <path className="s-white-line" d="m74 192-6 6 6 6m24-12 6 6-6 6m-9-14-6 16" />
      <path className="s-keys" d="M36 252H136L146 266H26Z" />
      {[0, 1].map((i) => (
        <g key={i} className="s-tap" style={at(i)}>
          <path className="s-arm" d={i ? 'M127 188C160 194 158 238 112 245' : 'M45 188C12 194 14 238 60 245'} />
          <circle className="s-yellow" cx={i ? 110 : 62} cy={246} r={9} />
        </g>
      ))}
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
            <path d={`m194 ${78 + i * 41} 4.5 4.5 8-9`} />
          </g>
        </g>
      ))}
    </svg>
  );
}

// Linhas de código sem texto: [recuo, [cor, largura]...]. São desenho, não um trecho para ler.
const code: [number, ...[string, number][]][] = [
  [0, ['s-coral', 26], ['s-cyan', 44], ['s-grey', 20]],
  [0, ['s-coral', 34], ['s-yellow', 58]],
  [12, ['s-cyan', 30], ['s-grey', 46], ['s-teal', 28]],
  [12, ['s-coral', 18], ['s-grey', 62]],
  [24, ['s-yellow', 48], ['s-cyan', 34]],
  [24, ['s-grey', 36], ['s-teal', 50]],
  [12, ['s-coral', 30], ['s-cyan', 40]],
  [0, ['s-grey', 22], ['s-yellow', 36]],
];

function Daily() {
  return (
    <svg viewBox="0 0 400 300">
      <Window x={10} y={10} w={250} h={196} title="Código">
        <path className="s-editor" d="M0 26H250V186a10 10 0 0 1-10 10H10a10 10 0 0 1-10-10Z" />
        {code.map(([indent, ...parts], i) => {
          let x = 32 + indent;
          return (
            <g key={i}>
              <text className="s-tiny s-line-no" x={12} y={48 + i * 19}>
                {i + 1}
              </text>
              <g className="s-line" style={at(i)}>
                {parts.map(([tone, w], n) => {
                  const start = x;
                  x += w + 6;
                  return <Box key={n} className={tone} x={start} y={41 + i * 19} width={w} height={7} r={3} />;
                })}
              </g>
            </g>
          );
        })}
      </Window>
      <Window x={206} y={56} w={184} h={158} title="Sistema">
        <g className="s-built" style={at(1)}>
          <Box className="s-blue" x={12} y={36} width={160} height={18} r={4} />
          <Box className="s-paper" x={20} y={43} width={48} height={4} r={2} />
        </g>
        {[0, 1, 2].map((i) => (
          <g key={i} className="s-built" style={at(2 + i)}>
            <Box className="s-soft s-edge" x={12 + i * 55} y={61} width={50} height={28} r={5} />
            <Box className={['s-coral', 's-yellow', 's-teal'][i]} x={19 + i * 55} y={68} width={20} height={6} r={3} />
            <Box className="s-grey" x={19 + i * 55} y={79} width={34} height={4} r={2} />
          </g>
        ))}
        {[0, 1, 2].map((i) => (
          <g key={i} className="s-built" style={at(5 + i)}>
            <Box className="s-soft" x={12} y={96 + i * 18} width={160} height={14} r={4} />
            <Box className="s-dark" x={19} y={101 + i * 18} width={[62, 48, 70][i]} height={4} r={2} />
            <Box className="s-done" x={128} y={99 + i * 18} width={38} height={8} r={3} />
          </g>
        ))}
      </Window>
      <Box className="s-frame" x={60} y={224} width={280} height={68} r={12} />
      <path className="s-wire" d="M104 249H296" />
      <path className="s-pulse s-pulse--slow" pathLength={1} d="M104 249H296" />
      {['Código', 'Build', 'Deploy'].map((name, i) => (
        <g key={name}>
          <circle className={i === 2 ? 's-teal' : 's-blue'} cx={104 + i * 96} cy={249} r={13} />
          <path className="s-white-line" transform={`translate(${104 + i * 96} 249)`} d={['m-3-5-5 5 5 5m6-10 5 5-5 5', 'M0-6 6-3V4L0 7-6 4V-3ZM-6-3 0 0 6-3M0 0V7', 'M0 6V-6m-5 5 5-5 5 5'][i]} />
          <text className="s-label s-chip s-tiny--on" x={104 + i * 96} y={280}>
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
