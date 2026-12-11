import { createRoot } from 'react-dom/client';
import App from './App.tsx';
import './index.css';

if ('serviceWorker' in navigator) {
  window.addEventListener('load', () => {
    navigator.serviceWorker.register('./sw.js').catch(() => {
      // Registration may be unavailable in restricted preview contexts
    });
  });
}

createRoot(document.getElementById('root')!).render(<App />);
