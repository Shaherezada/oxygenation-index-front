import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import { Provider } from 'react-redux';
import { registerSW } from 'virtual:pwa-register';
// стили Bootstrap подключаются раньше своих, чтобы свои их перекрывали
import 'bootstrap/dist/css/bootstrap.min.css';
import './index.css';
import App from './App.tsx';
import { store } from './store';

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    {/* store доступен всем компонентам приложения */}
    <Provider store={store}>
      <App />
    </Provider>
  </StrictMode>,
);

// регистрируем Service Worker: он кэширует файлы приложения для работы PWA
if ('serviceWorker' in navigator) {
  registerSW();
}
