import React from 'react';
import { renderToString } from 'react-dom/server';
import App, { PAGE_TITLES } from './App.jsx';

export function renderRoute(pathname) {
  const html = renderToString(
    <React.StrictMode>
      <App initialPath={pathname} />
    </React.StrictMode>
  );
  return {
    html,
    title: PAGE_TITLES[pathname] || PAGE_TITLES['/'],
  };
}

export { PAGE_TITLES };
