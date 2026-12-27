import { createElement } from 'react';
import { renderToStaticMarkup } from 'react-dom/server';
import { defineConfig } from 'vite';
import { App } from './src/App';

export default defineConfig({
  plugins: [
    {
      name: 'prerender',
      transformIndexHtml: {
        order: 'pre',
        handler: (html) => html.replace('<!--app-->', () => renderToStaticMarkup(createElement(App))),
      },
    },
  ],
});
