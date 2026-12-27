// Pontos de luz da abertura: cada desenho é pintado num canvas 2D e vira um conjunto de pontos. WebGL puro, sem biblioteca.
const SIZE = 240;
const NAVY = '#3558e0';
const BLUE = '#4d8bff';
const CYAN = '#63e0ff';
const CORAL = '#ff7a63';
const WHITE = '#ffffff';

type Draw = (box: (x: number, y: number, w: number, h: number, color: string, r?: number) => void, dot: (x: number, y: number, r: number, color: string) => void, line: (points: number[], color: string, width?: number) => void) => void;

// Coordenadas de 0 a 100, na ordem dos links da abertura.
const shapes: Draw[] = [
  // Integrações: um centro ligado a tudo em volta
  (box, dot, line) => {
    const ends = [[14, 20, CYAN], [50, 9, WHITE], [86, 20, CORAL], [14, 80, CORAL], [50, 91, CYAN], [86, 80, WHITE]] as const;
    for (const [x, y] of ends) line([50, 50, x, y], BLUE, 2.2);
    for (const [x, y, color] of ends) dot(x, y, 9, color);
    box(32, 32, 36, 36, BLUE, 8);
    dot(50, 50, 11, WHITE);
    dot(50, 50, 5, BLUE);
  },
  // Web: janela com menu, lista e gráfico
  (box, dot) => {
    box(3, 12, 94, 76, NAVY, 6);
    box(3, 12, 94, 11, BLUE, 5);
    for (const x of [9, 15, 21]) dot(x, 17.5, 1.9, WHITE);
    for (const y of [31, 41, 51, 61]) box(9, y, 17, 4, y === 31 ? CYAN : BLUE, 2);
    [18, 28, 22, 38, 46].forEach((h, i) => box(35 + i * 11.5, 80 - h, 8, h, i === 4 ? CORAL : i % 2 ? CYAN : WHITE, 1.5));
  },
  // Programa: monitor com quadro de tarefas
  (box) => {
    box(3, 10, 94, 64, BLUE, 6);
    box(7, 14, 86, 56, NAVY, 3);
    [[3, WHITE], [2, CYAN], [4, WHITE]].forEach(([n, color], c) => {
      for (let i = 0; i < Number(n); i++) box(11 + c * 27, 19 + i * 12, 23, 8.5, c === 1 && i === 1 ? CORAL : String(color), 2);
    });
    box(43, 74, 14, 11, BLUE, 1);
    box(28, 84, 44, 6, WHITE, 3);
  },
  // Robô
  (box, dot, line) => {
    line([50, 20, 50, 8], WHITE, 3);
    dot(50, 7, 5, CORAL);
    box(20, 19, 60, 42, BLUE, 12);
    box(27, 27, 46, 25, NAVY, 8);
    dot(39, 39, 5.5, CYAN);
    dot(61, 39, 5.5, CYAN);
    box(12, 32, 6, 16, CORAL, 3);
    box(82, 32, 6, 16, CORAL, 3);
    box(28, 65, 44, 28, WHITE, 8);
    line([24, 70, 11, 84], BLUE, 6);
    line([76, 70, 89, 84], BLUE, 6);
    box(38, 73, 24, 5, CORAL, 2);
    box(38, 82, 15, 5, BLUE, 2);
  },
  // Financeiro: banco com moedas
  (box, dot, line) => {
    for (let y = 0; y <= 20; y += 2) line([50 - y * 2.2, 10 + y, 50 + y * 2.2, 10 + y], WHITE, 2.6);
    dot(50, 22, 4.5, CORAL);
    box(9, 34, 82, 6, BLUE, 1);
    for (const x of [15, 35, 55, 75]) box(x, 43, 10, 30, CYAN, 1);
    box(9, 76, 82, 6, BLUE, 1);
    box(3, 84, 94, 7, WHITE, 1);
  },
];

function paint(draw: Draw) {
  const canvas = document.createElement('canvas');
  canvas.width = canvas.height = SIZE;
  const g = canvas.getContext('2d', { willReadFrequently: true })!;
  g.scale(SIZE / 100, SIZE / 100);
  g.lineCap = 'round';
  draw(
    (x, y, w, h, color, r = 0) => {
      g.fillStyle = color;
      g.beginPath();
      g.roundRect(x, y, w, h, r);
      g.fill();
    },
    (x, y, r, color) => {
      g.fillStyle = color;
      g.beginPath();
      g.arc(x, y, r, 0, Math.PI * 2);
      g.fill();
    },
    ([x, y, X, Y], color, width = 2) => {
      g.strokeStyle = color;
      g.lineWidth = width;
      g.beginPath();
      g.moveTo(x, y);
      g.lineTo(X, Y);
      g.stroke();
    },
  );
  return canvas;
}

/** Posição (xyz) e cor (rgb) de cada ponto, intercaladas. */
function sample(draw: Draw, count: number) {
  const { data } = paint(draw).getContext('2d')!.getImageData(0, 0, SIZE, SIZE);
  const filled: number[] = [];
  for (let i = 0; i < SIZE * SIZE; i++) if (data[i * 4 + 3] > 200) filled.push(i);
  const out = new Float32Array(count * 6);
  for (let i = 0; i < count; i++) {
    const pixel = filled[Math.floor(((i + Math.random()) / count) * filled.length)];
    const [r, g, b] = [0, 1, 2].map((k) => data[pixel * 4 + k] / 255);
    const x = ((pixel % SIZE) + Math.random()) / SIZE - 0.5;
    const y = (Math.floor(pixel / SIZE) + Math.random()) / SIZE - 0.5;
    // As cores claras ficam na frente, o que dá relevo quando a figura gira.
    out.set([x, y, r * 0.16 - 0.04 + Math.random() * 0.03, r, g, b], i * 6);
  }
  return out;
}

const VERTEX = `
attribute vec3 a, ca, b, cb; attribute vec2 seed;
uniform float mixing, time, scale, dpr; uniform vec2 size, center, turn, mouse;
varying vec4 color;
void main() {
  float k = smoothstep(0., 1., clamp(mixing * 1.7 - seed.x * .7, 0., 1.));
  float s = seed.x * 90.;
  vec3 p = mix(a, b, k) + sin(k * 3.1416) * .3 * vec3(sin(s + time), cos(s * 1.7 + time), sin(s * 2.3));
  float dust = step(.96, seed.y);
  p = mix(p, vec3(sin(s * 3.1 + time * .05) * .72, cos(s * 5.3 + time * .04) * .72, sin(s) * .5), dust);
  p.xy += .004 * vec2(sin(time * .9 + s), cos(time * .7 + s * 1.3));
  p.xz = mat2(cos(turn.x), -sin(turn.x), sin(turn.x), cos(turn.x)) * p.xz;
  p.yz = mat2(cos(turn.y), -sin(turn.y), sin(turn.y), cos(turn.y)) * p.yz;
  float near = 1.6 / (1.6 - p.z);
  vec2 at = center + p.xy * scale * near;
  vec2 away = at - mouse;
  float d = length(away);
  at += away / max(d, 1.) * smoothstep(120., 0., d) * 46.;
  gl_Position = vec4(at / size * vec2(2., -2.) + vec2(-1., 1.), 0., 1.);
  gl_PointSize = (scale / 210. + seed.y * 1.1) * near * dpr;
  color = vec4(mix(ca, cb, k), dust > .5 ? .5 : 1.);
}`;
const FRAGMENT = `
precision mediump float; varying vec4 color;
void main() {
  float d = length(gl_PointCoord - .5);
  gl_FragColor = vec4(color.rgb, 1.) * color.a * smoothstep(.5, .32, d);
}`;

export async function start(hero: HTMLElement, canvas: HTMLCanvasElement, stage: HTMLElement, links: HTMLElement[]) {
  const calm = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const gl = canvas.getContext('webgl', { premultipliedAlpha: true, antialias: false });
  const count = innerWidth < 800 ? 5200 : 11000;
  const dpr = Math.min(devicePixelRatio || 1, 1.75);
  let box = { w: 0, h: 0, x: 0, y: 0, scale: 0 };

  function measure() {
    const whole = hero.getBoundingClientRect();
    const spot = stage.getBoundingClientRect();
    box = { w: whole.width, h: whole.height, x: spot.left - whole.left + spot.width / 2, y: spot.top - whole.top + spot.height / 2, scale: Math.min(spot.width, spot.height) * 0.92 };
    canvas.width = box.w * dpr;
    canvas.height = box.h * dpr;
  }
  measure();

  if (!gl) {
    // Sem WebGL, mostra o primeiro desenho parado.
    const side = box.scale * dpr;
    canvas.getContext('2d')?.drawImage(paint(shapes[0]), box.x * dpr - side / 2, box.y * dpr - side / 2, side, side);
    hero.classList.add('ready');
    return;
  }

  const program = gl.createProgram()!;
  for (const [type, source] of [[gl.VERTEX_SHADER, VERTEX], [gl.FRAGMENT_SHADER, FRAGMENT]] as const) {
    const shader = gl.createShader(type)!;
    gl.shaderSource(shader, source);
    gl.compileShader(shader);
    gl.attachShader(program, shader);
  }
  gl.linkProgram(program);
  // Espera a placa de vídeo compilar sem travar a página.
  const parallel = gl.getExtension('KHR_parallel_shader_compile');
  while (parallel && !gl.getProgramParameter(program, parallel.COMPLETION_STATUS_KHR)) await new Promise((done) => setTimeout(done, 16));
  if (!gl.getProgramParameter(program, gl.LINK_STATUS)) throw new Error(gl.getProgramInfoLog(program) ?? 'shader');
  gl.useProgram(program);
  gl.enable(gl.BLEND);
  gl.blendFunc(gl.ONE, gl.ONE_MINUS_SRC_ALPHA);

  const uniform = Object.fromEntries(['mixing', 'time', 'scale', 'dpr', 'size', 'center', 'turn', 'mouse'].map((name) => [name, gl.getUniformLocation(program, name)]));
  const seeds = new Float32Array(count * 2).map(() => Math.random());
  gl.bindBuffer(gl.ARRAY_BUFFER, gl.createBuffer());
  gl.bufferData(gl.ARRAY_BUFFER, seeds, gl.STATIC_DRAW);
  const seed = gl.getAttribLocation(program, 'seed');
  gl.enableVertexAttribArray(seed);
  gl.vertexAttribPointer(seed, 2, gl.FLOAT, false, 0, 0);

  const cache: Float32Array[] = [];
  const get = (i: number) => (cache[i] ??= sample(shapes[i], count));
  const buffers = [gl.createBuffer(), gl.createBuffer()];
  const upload = (slot: number, data: Float32Array) => {
    gl.bindBuffer(gl.ARRAY_BUFFER, buffers[slot]);
    gl.bufferData(gl.ARRAY_BUFFER, data, gl.DYNAMIC_DRAW);
    [slot ? 'b' : 'a', slot ? 'cb' : 'ca'].forEach((name, part) => {
      const at = gl.getAttribLocation(program, name);
      gl.enableVertexAttribArray(at);
      gl.vertexAttribPointer(at, 3, gl.FLOAT, false, 24, part * 12);
    });
  };

  let current = 0;
  let mixing = calm ? 1 : 0;
  let time = 0;
  let held = 0;
  let steps = 0; // Passa por todos os desenhos uma vez e para no primeiro.
  let chosen = false;
  let visible = true;
  let frame = 0;
  let last = 0;
  let active = 0;
  const mouse = { x: -999, y: -999, tx: 0, ty: 0, rx: 0, ry: 0 };

  const cloud = get(0).map((value, i) => (i % 6 < 3 ? (Math.random() - 0.5) * 3 : value));
  upload(0, cloud);
  upload(1, get(0));
  links[0]?.classList.add('now');

  function show(next: number) {
    if (next === current) return;
    upload(0, get(current));
    upload(1, get(next));
    links[current]?.classList.remove('now');
    links[next]?.classList.add('now');
    current = next;
    mixing = calm ? 1 : 0;
    held = 0;
    if (calm) draw();
  }

  function draw() {
    gl!.viewport(0, 0, canvas.width, canvas.height);
    gl!.clear(gl!.COLOR_BUFFER_BIT);
    gl!.uniform1f(uniform.mixing, mixing);
    gl!.uniform1f(uniform.time, time);
    gl!.uniform1f(uniform.scale, box.scale);
    gl!.uniform1f(uniform.dpr, dpr);
    gl!.uniform2f(uniform.size, box.w, box.h);
    gl!.uniform2f(uniform.center, box.x, box.y);
    gl!.uniform2f(uniform.turn, mouse.rx + (calm ? 0 : Math.sin(time * 0.5) * 0.28), mouse.ry);
    gl!.uniform2f(uniform.mouse, mouse.x, mouse.y);
    gl!.drawArrays(gl!.POINTS, 0, count);
  }

  function tick(now: number) {
    frame = requestAnimationFrame(tick);
    // Só flutuando, metade dos quadros basta.
    const busy = mixing < 1 || now - active < 1200;
    if (now - last < (busy ? 12 : 30)) return;
    const dt = Math.min((now - last) / 1000, 0.06);
    last = now;
    time += dt;
    mixing = Math.min(1, mixing + dt / 1.7);
    mouse.rx += (mouse.tx - mouse.rx) * 0.07;
    mouse.ry += (mouse.ty - mouse.ry) * 0.07;
    if (mixing === 1 && !chosen && steps < shapes.length) {
      held += dt;
      if (held > 2.4) {
        steps++;
        show((current + 1) % shapes.length);
      }
    }
    draw();
  }

  function run() {
    cancelAnimationFrame(frame);
    if (calm) return draw();
    last = performance.now();
    if (visible && !document.hidden) frame = requestAnimationFrame(tick);
  }

  links.forEach((link, i) => {
    const pick = () => {
      chosen = true;
      show(i);
    };
    link.addEventListener('pointerenter', pick);
    link.addEventListener('focus', pick);
  });
  if (!calm && matchMedia('(hover: hover)').matches) {
    hero.addEventListener('pointermove', (event) => {
      const whole = hero.getBoundingClientRect();
      mouse.x = event.clientX - whole.left;
      mouse.y = event.clientY - whole.top;
      mouse.tx = (mouse.x / whole.width - 0.5) * 0.7;
      mouse.ty = (mouse.y / whole.height - 0.5) * -0.4;
      active = performance.now();
    });
    hero.addEventListener('pointerleave', () => Object.assign(mouse, { x: -999, y: -999, tx: 0, ty: 0 }));
  }
  new ResizeObserver(() => {
    measure();
    draw();
  }).observe(hero);
  new IntersectionObserver(([entry]) => {
    visible = entry.isIntersecting;
    run();
  }).observe(hero);
  document.addEventListener('visibilitychange', run);
  hero.classList.add('ready');
}
