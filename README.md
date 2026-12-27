# Portfólio

Site pessoal de Welber Caetano Santos. Página única, estática, publicada no GitHub Pages.

**https://welberc.dev/**

## Stack

React 19, TypeScript e Vite. O React roda só no build e gera o HTML pronto; o navegador recebe só o JavaScript da interação (`src/main.ts`) e da abertura em WebGL (`src/particles.ts`). CSS puro, fontes auto-hospedadas, sem backend.

## Rodando local

```bash
npm install
npm run dev
```

`npm run build` gera o `dist/`. O deploy roda sozinho a cada push na `master`.
