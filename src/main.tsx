import {StrictMode} from 'react';
import {createRoot} from 'react-dom/client';
import App from './App.tsx';
import {ErrorBoundary} from './components/ErrorBoundary';
import './index.css';

declare global {
  interface Window {
    __RB_PORTAL_MOUNTED__?: boolean;
  }
}

const rootElement = document.getElementById('root');
if (rootElement) {
  window.__RB_PORTAL_MOUNTED__ = true;
  createRoot(rootElement).render(
    <StrictMode>
      <ErrorBoundary>
        <App />
      </ErrorBoundary>
    </StrictMode>,
  );
}
