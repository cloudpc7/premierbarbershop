import { StrictMode } from 'react';
import { createRoot, hydrateRoot } from 'react-dom/client';
import { BrowserRouter } from 'react-router';
import App from './App.jsx';
import './theme/fonts.css';
import './theme/global.css';

const root = document.getElementById('root');
const app = (
  <StrictMode>
    <BrowserRouter>
      <App />
    </BrowserRouter>
  </StrictMode>
);

// "npm run build" already put the text of most pages in their HTML, and React takes that over. The router keeps what a
// link handed over, such as a picked service, in history.state.usr. After a reload the page then differs from its HTML,
// so it starts over.
if (root.hasChildNodes() && !window.history.state?.usr) hydrateRoot(root, app);
else createRoot(root).render(app);
