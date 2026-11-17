import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import { Provider } from 'react-redux';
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
