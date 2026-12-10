import React from 'react';
import { renderToString } from 'react-dom/server';
import { StaticRouter } from 'react-router-dom';
import { HelmetProvider } from 'react-helmet-async';
import { AppShell } from './App';

const pageModules = import.meta.glob('./pages/**/*.jsx', { eager: true });

const ssrPages = {};
for (const [filePath, mod] of Object.entries(pageModules)) {
  const name = filePath.split('/').pop().replace(/\.jsx$/, '');
  ssrPages[name] = mod.default;
}

export function render(url) {
  const helmetContext = {};

  const html = renderToString(
    <HelmetProvider context={helmetContext}>
      <StaticRouter location={url}>
        <AppShell isSSR pages={ssrPages} />
      </StaticRouter>
    </HelmetProvider>
  );

  return { html, helmet: helmetContext.helmet };
}
