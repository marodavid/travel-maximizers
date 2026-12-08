import React from 'react';
import { createRoot, hydrateRoot } from 'react-dom/client';
import App from './App.jsx';
import './index.css';
import { initGA } from './utils/analytics';
import { resolveRoute, SITE } from './utils/routes';

const root = document.getElementById('root');
const app = <React.StrictMode><App {...resolveRoute(window.location.pathname)} /></React.StrictMode>;
if (root.hasChildNodes()) {
  hydrateRoot(root, app);
} else {
  createRoot(root).render(app);
}
if (import.meta.env.PROD && window.location.origin === SITE) {
  initGA();
}
