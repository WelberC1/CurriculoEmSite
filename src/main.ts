const root = document.documentElement;

document.getElementById('tema')?.addEventListener('click', (event) => {
  const apply = () => {
    root.dataset.theme = root.dataset.theme === 'light' ? 'dark' : 'light';
    try {
      localStorage.setItem('tema', root.dataset.theme);
    } catch {
      // Armazenamento bloqueado: o tema vale só para esta visita.
    }
  };
  if (!document.startViewTransition || matchMedia('(prefers-reduced-motion: reduce)').matches) return apply();

  const box = (event.currentTarget as HTMLElement).getBoundingClientRect();
  root.style.setProperty('--tema-x', `${box.x + box.width / 2}px`);
  root.style.setProperty('--tema-y', `${box.y + box.height / 2}px`);
  document.startViewTransition(apply);
});

const tabs = [...document.querySelectorAll<HTMLButtonElement>('[role=tab]')];

function select(tab: HTMLButtonElement) {
  for (const t of tabs) {
    const on = t === tab;
    t.ariaSelected = String(on);
    t.tabIndex = on ? 0 : -1;
    document.getElementById(t.getAttribute('aria-controls')!)!.hidden = !on;
  }
}

tabs.forEach((tab, i) => {
  tab.addEventListener('click', () => select(tab));
  tab.addEventListener('keydown', (event) => {
    const step = { ArrowDown: 1, ArrowRight: 1, ArrowUp: -1, ArrowLeft: -1 }[event.key];
    if (!step) return;
    event.preventDefault();
    const next = tabs[(i + step + tabs.length) % tabs.length];
    select(next);
    next.focus();
  });
});

// "Ver este caso" abre a aba certa antes de o navegador rolar até ela.
document.querySelectorAll<HTMLAnchorElement>('a[href^="#caso-"]').forEach((link) => {
  link.addEventListener('click', () => select(document.querySelector<HTMLButtonElement>(`[aria-controls="${link.hash.slice(1)}"]`)!));
});

const copy = document.getElementById('copiar');
const label = copy?.querySelector('span');
let timer = 0;

copy?.addEventListener('click', async () => {
  let ok = true;
  try {
    await navigator.clipboard.writeText(copy.dataset.email!);
  } catch {
    ok = false;
  }
  copy.toggleAttribute('data-copied', ok);
  label!.textContent = ok ? 'E-mail copiado' : 'Não copiou. Selecione o e-mail acima';
  clearTimeout(timer);
  timer = window.setTimeout(() => {
    copy.removeAttribute('data-copied');
    label!.textContent = 'Copiar e-mail';
  }, 2500);
});

// Entradas em cena: [data-reveal] aparece uma vez; [data-view] só se move enquanto está na tela.
const reveal = new IntersectionObserver(
  (entries) => {
    for (const { isIntersecting, target } of entries) {
      if (!isIntersecting) continue;
      target.classList.add('in');
      reveal.unobserve(target);
    }
  },
  { rootMargin: '0px 0px -8% 0px' },
);
document.querySelectorAll('[data-reveal]').forEach((el) => reveal.observe(el));

const view = new IntersectionObserver((entries) => {
  for (const { isIntersecting, target } of entries) target.classList.toggle('on', isIntersecting);
});
document.querySelectorAll('[data-view]').forEach((el) => view.observe(el));

// Cartões que inclinam com o mouse. Mede uma vez, na entrada, para não ler o cartão já inclinado.
if (matchMedia('(hover: hover) and (pointer: fine) and (prefers-reduced-motion: no-preference)').matches) {
  document.querySelectorAll<HTMLElement>('[data-tilt]').forEach((el) => {
    let box: DOMRect | undefined;
    let frame = 0;
    el.addEventListener('pointerenter', () => (box = el.getBoundingClientRect()));
    el.addEventListener('pointermove', (event) => {
      cancelAnimationFrame(frame);
      frame = requestAnimationFrame(() => {
        if (!box) return;
        const x = (event.clientX - box.left) / box.width;
        const y = (event.clientY - box.top) / box.height;
        el.style.setProperty('--rx', `${(0.5 - y) * 10}deg`);
        el.style.setProperty('--ry', `${(x - 0.5) * 10}deg`);
        el.style.setProperty('--mx', `${x * 100}%`);
        el.style.setProperty('--my', `${y * 100}%`);
      });
    });
    el.addEventListener('pointerleave', () => {
      cancelAnimationFrame(frame);
      box = undefined;
      el.style.setProperty('--rx', '0deg');
      el.style.setProperty('--ry', '0deg');
    });
  });
}

// Painéis empilhados: o que está sendo coberto recua. Só existe quando o CSS os deixa presos.
const panels = [...document.querySelectorAll<HTMLElement>('.stop')];
const stacked = matchMedia('(min-width: 1000px) and (min-height: 700px)');
const calm = matchMedia('(prefers-reduced-motion: reduce)').matches;
let waiting = false;
function recede() {
  waiting = false;
  const tops = panels.map((panel) => panel.getBoundingClientRect().top);
  panels.forEach((panel, i) => {
    const next = tops[i + 1];
    const cover = stacked.matches && next !== undefined ? Math.min(1, Math.max(0, 1 - (next - tops[i]) / panel.offsetHeight)) : 0;
    // Direto no estilo: uma variável CSS aqui recalcularia todas as peças das telas a cada quadro.
    const { style } = panel.firstElementChild as HTMLElement;
    style.opacity = cover ? String(cover > 0.97 ? 0 : 1 - cover * 0.6) : '';
    style.transform = cover && !calm ? `scale(${1 - cover * 0.07})` : '';
    // Meio coberto, para de animar.
    panel.classList.toggle('covered', cover > 0.4);
  });
}
const onScroll = () => {
  if (!waiting) requestAnimationFrame(recede);
  waiting = true;
};
new IntersectionObserver(([entry]) => {
  if (entry.isIntersecting) addEventListener('scroll', onScroll, { passive: true });
  else removeEventListener('scroll', onScroll);
}).observe(document.querySelector('.stops')!);

// Voltar com o Tab para um painel coberto: rola até ele aparecer.
panels.forEach((panel, i) =>
  panel.addEventListener('focusin', () => {
    if (!panel.classList.contains('covered')) return;
    const start = panels[0].parentElement!.getBoundingClientRect().top + scrollY;
    const gap = parseFloat(getComputedStyle(panel).marginBottom);
    scrollTo(0, start + panels.slice(0, i).reduce((sum, p) => sum + p.offsetHeight + gap, 0) - 80);
  }),
);

// Os pontos de luz entram depois que o texto já apareceu. Se falharem, fica o fundo azul.
const hero = document.querySelector<HTMLElement>('.hero')!;
const lightUp = () =>
  import('./particles')
    .then(({ start }) => start(hero, hero.querySelector('canvas')!, hero.querySelector<HTMLElement>('.hero__stage')!, [...hero.querySelectorAll<HTMLElement>('.hero__nav a')]))
    .catch((error) => console.warn('Animação da abertura indisponível:', error));
if (document.readyState === 'complete') lightUp();
else addEventListener('load', lightUp, { once: true });
