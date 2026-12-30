import { StrictMode } from 'react';
import { renderToString } from 'react-dom/server';
import { StaticRouter } from 'react-router';
import App from './App.jsx';

// The HTML of one page, for scripts/prerender.js. Keep the same parts around <App> as in main.jsx.
export const render = (path) => renderToString(
  <StrictMode>
    <StaticRouter location={path}>
      <App />
    </StaticRouter>
  </StrictMode>,
);
