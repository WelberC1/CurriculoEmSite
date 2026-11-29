import { useEffect, useRef } from 'react';

// A living topographic map: contour lines of a slowly drifting terrain, traced with
// marching squares. The cursor raises a hill (rings form around it) and scroll quiets it.
const LOW = [234, 122, 18];
const HIGH = [252, 211, 138];
const LEVELS = Array.from({ length: 19 }, (_, i) => -0.9 + i * 0.15);
const STYLES = LEVELS.map((_, i) => {
  const k = i / (LEVELS.length - 1);
  const c = LOW.map((v, j) => Math.round(v + (HIGH[j] - v) * k));
  return { color: `rgb(${c})`, alpha: 0.14 + 0.42 * k, index: i % 4 === 0 };
});
// Marching squares: for each corner case, pairs of crossed edges (0 top, 1 right, 2 bottom, 3 left).
const CASES = [[], [3, 2], [2, 1], [3, 1], [0, 1], [0, 1, 3, 2], [0, 2], [0, 3], [0, 3], [0, 2], [0, 3, 2, 1], [0, 1], [3, 1], [2, 1], [3, 2], []];

export function Field() {
  const ref = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = ref.current;
    const ctx = canvas?.getContext('2d');
    if (!canvas || !ctx) return;

    const still = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    let w = 0, h = 0, cs = 18, nx = 0, ny = 0, narrow = false;
    let grid = new Float32Array(0);
    const glow = document.createElement('canvas');
    const mask = document.createElement('canvas');
    const hctx = glow.getContext('2d')!;
    const mctx = mask.getContext('2d')!;

    const build = () => {
      w = window.innerWidth;
      h = window.innerHeight;
      narrow = w < 900;
      cs = narrow ? 20 : 18;
      nx = Math.ceil(w / cs) + 1;
      ny = Math.ceil(h / cs) + 1;
      grid = new Float32Array(nx * ny);
      for (const [cv, c2] of [[canvas, ctx], [glow, hctx], [mask, mctx]] as const) {
        cv.width = Math.round(w * dpr);
        cv.height = Math.round(h * dpr);
        c2.setTransform(dpr, 0, 0, dpr, 0, 0);
      }
    };
    build();

    const mouse = { x: -9999, y: -9999, tx: -9999, ty: -9999, a: 0 };
    const onMove = (e: PointerEvent) => {
      if (mouse.tx < -9000) {
        mouse.x = e.clientX;
        mouse.y = e.clientY;
      }
      mouse.tx = e.clientX;
      mouse.ty = e.clientY;
    };
    const onLeave = () => {
      mouse.tx = mouse.ty = -9999;
    };

    let raf = 0;
    const start = performance.now();

    const draw = (now: number) => {
      const t = still ? 40 : (now - start) / 1000;
      const scroll = window.scrollY;
      const hero = Math.max(0, 1 - scroll / h);
      const level = 0.3 + 0.7 * hero;

      const on = mouse.tx > -9000;
      if (on) {
        mouse.x += (mouse.tx - mouse.x) * 0.08;
        mouse.y += (mouse.ty - mouse.y) * 0.08;
      }
      mouse.a += ((on ? 1 : 0) - mouse.a) * 0.05;
      const r2 = 2 * (narrow ? 110 : 150) ** 2;

      // Sample the terrain on the grid; it drifts with scroll at 0.15x.
      const s = 1 / (narrow ? 200 : 260);
      const off = scroll * 0.15;
      for (let j = 0; j < ny; j++) {
        const py = j * cs;
        const Y = (py + off) * s;
        for (let i = 0; i < nx; i++) {
          const px = i * cs;
          const X = px * s;
          let v =
            0.55 * Math.sin(X * 1.3 + t * 0.11 + Math.sin(Y * 0.9 - t * 0.07) * 1.4) * Math.cos(Y * 1.1 - t * 0.09) +
            0.3 * Math.sin((X + Y) * 2.1 - t * 0.15 + Math.cos(X * 1.7) * 0.8) +
            0.15 * Math.sin(X * 3.7 - Y * 2.9 + t * 0.2);
          if (mouse.a > 0.01) {
            const dx = px - mouse.x, dy = py - mouse.y;
            v += 1.05 * mouse.a * Math.exp(-(dx * dx + dy * dy) / r2);
          }
          grid[j * nx + i] = v;
        }
      }

      ctx.clearRect(0, 0, w, h);
      ctx.lineJoin = 'round';

      const paths: Path2D[] = [];
      for (let l = 0; l < LEVELS.length; l++) {
        const iso = LEVELS[l];
        const st = STYLES[l];
        const path = new Path2D();
        for (let j = 0; j < ny - 1; j++) {
          for (let i = 0; i < nx - 1; i++) {
            const a = grid[j * nx + i], b = grid[j * nx + i + 1];
            const c = grid[(j + 1) * nx + i + 1], d = grid[(j + 1) * nx + i];
            const segs = CASES[(+(a > iso) << 3) | (+(b > iso) << 2) | (+(c > iso) << 1) | +(d > iso)];
            if (!segs.length) continue;
            const x0 = i * cs, y0 = j * cs;
            for (let k = 0; k < segs.length; k++) {
              const e = segs[k];
              let px: number, py: number;
              if (e === 0) { px = x0 + ((iso - a) / (b - a)) * cs; py = y0; }
              else if (e === 1) { px = x0 + cs; py = y0 + ((iso - b) / (c - b)) * cs; }
              else if (e === 2) { px = x0 + ((iso - d) / (c - d)) * cs; py = y0 + cs; }
              else { px = x0; py = y0 + ((iso - a) / (d - a)) * cs; }
              if (k % 2 === 0) path.moveTo(px, py);
              else path.lineTo(px, py);
            }
          }
        }
        paths.push(path);
        // Every fourth line is an index contour, heavier like on a printed survey map.
        ctx.lineWidth = st.index ? 1.25 : 0.75;
        ctx.globalAlpha = Math.min(1, st.alpha * (st.index ? 1.6 : 1) * level);
        ctx.strokeStyle = st.color;
        ctx.stroke(path);
      }
      ctx.globalAlpha = 1;

      // Gold light: the same contours re-stroked thick and bright on a side layer, shown
      // only through a mask made of a slow diagonal sweep plus a lamp following the cursor.
      const sweeping = !still;
      if (sweeping || mouse.a > 0.01) {
        mctx.clearRect(0, 0, w, h);
        if (sweeping) {
          const p = ((t / 7) % 1) * (w + 800) - 400;
          const sweep = mctx.createLinearGradient(p - 220, -90, p + 220, 90);
          sweep.addColorStop(0, 'rgba(0, 0, 0, 0)');
          sweep.addColorStop(0.5, `rgba(0, 0, 0, ${level})`);
          sweep.addColorStop(1, 'rgba(0, 0, 0, 0)');
          mctx.fillStyle = sweep;
          mctx.fillRect(0, 0, w, h);
        }
        if (mouse.a > 0.01) {
          const lamp = mctx.createRadialGradient(mouse.x, mouse.y, 0, mouse.x, mouse.y, narrow ? 160 : 240);
          lamp.addColorStop(0, `rgba(0, 0, 0, ${mouse.a})`);
          lamp.addColorStop(1, 'rgba(0, 0, 0, 0)');
          mctx.fillStyle = lamp;
          mctx.fillRect(0, 0, w, h);
        }

        hctx.globalCompositeOperation = 'source-over';
        hctx.clearRect(0, 0, w, h);
        hctx.lineJoin = 'round';
        hctx.strokeStyle = '#ffe2a6';
        for (let l = 0; l < paths.length; l++) {
          hctx.lineWidth = STYLES[l].index ? 2.2 : 1.4;
          hctx.globalAlpha = 0.45 + 0.55 * (l / (paths.length - 1));
          hctx.stroke(paths[l]);
        }
        hctx.globalAlpha = 1;
        hctx.globalCompositeOperation = 'destination-in';
        hctx.drawImage(mask, 0, 0, w, h);
        ctx.drawImage(glow, 0, 0, w, h);
      }

      // Keep the map quieter behind the hero copy on wide screens.
      if (!narrow && hero > 0) {
        const fade = ctx.createLinearGradient(0, 0, w * 0.62, 0);
        fade.addColorStop(0, `rgba(0, 0, 0, ${0.6 * hero})`);
        fade.addColorStop(1, 'rgba(0, 0, 0, 0)');
        ctx.globalCompositeOperation = 'destination-out';
        ctx.fillStyle = fade;
        ctx.fillRect(0, 0, w, h);
        ctx.globalCompositeOperation = 'source-over';
      }

      if (!still) raf = requestAnimationFrame(draw);
    };
    raf = requestAnimationFrame(draw);

    const redraw = () => {
      if (still) requestAnimationFrame(draw);
    };
    const onResize = () => {
      build();
      redraw();
    };
    window.addEventListener('resize', onResize);
    window.addEventListener('scroll', redraw, { passive: true });
    window.addEventListener('pointermove', onMove, { passive: true });
    document.addEventListener('pointerleave', onLeave);
    canvas.dataset.ready = 'true';

    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener('resize', onResize);
      window.removeEventListener('scroll', redraw);
      window.removeEventListener('pointermove', onMove);
      document.removeEventListener('pointerleave', onLeave);
    };
  }, []);

  return <canvas ref={ref} className="field" aria-hidden="true" />;
}
