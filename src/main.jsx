import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import App from './app/App';

// Self-hosted Lato (regular + bold): bundled with the app, no remote request.
import '@fontsource/lato/400.css';
import '@fontsource/lato/700.css';
// Global styles: tokens first, then element defaults.
import './styles/tokens.css';
import './styles/global.css';

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <App />
  </StrictMode>,
);
