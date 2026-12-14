import React from 'react';
import { createRoot, hydrateRoot } from 'react-dom/client';
import './index.css';
import App, { PAGE_TITLES } from './App.jsx';

const rootEl = document.getElementById('root');
if (rootEl) {
  const rawPath = window.location.pathname || '/';
  const normalized = rawPath.length > 1 && rawPath.endsWith('/') ? rawPath.slice(0, -1) : rawPath;
  const isPrerenderedRoute =
    rootEl.getAttribute('data-prerendered') === normalized &&
    Object.prototype.hasOwnProperty.call(PAGE_TITLES, normalized);

  const tree = (
    <React.StrictMode>
      <App />
    </React.StrictMode>
  );

  if (isPrerenderedRoute) {
    hydrateRoot(rootEl, tree);
  } else {
    createRoot(rootEl).render(tree);
  }
}
