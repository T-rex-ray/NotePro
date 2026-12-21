import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import App from './App';
import './index.css';

function showCrash(err: unknown) {
  const msg = err instanceof Error ? `${err.message}\n\n${err.stack ?? ''}` : String(err);
  document.body.innerHTML = `
    <div style="padding:20px;font-family:monospace;background:#0f172a;color:#f87171;min-height:100vh;white-space:pre-wrap;word-break:break-word;">
      <h2 style="color:#fff;margin-bottom:12px;">Ошибка запуска:</h2>
      <div>${msg}</div>
      <button onclick="localStorage.clear();sessionStorage.clear();location.reload();" style="margin-top:20px;padding:10px 16px;background:#0d9488;color:#fff;border:none;border-radius:10px;font-size:14px;">
        Сбросить данные и перезагрузить
      </button>
    </div>
  `;
}

window.addEventListener('error', (e) => showCrash(e.error ?? e.message));
window.addEventListener('unhandledrejection', (e) => showCrash(e.reason));

try {
  createRoot(document.getElementById('root')!).render(
    <StrictMode>
      <App />
    </StrictMode>
  );
} catch (err) {
  showCrash(err);
}
