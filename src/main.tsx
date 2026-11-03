import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
// стили Bootstrap подключаются раньше своих, чтобы свои их перекрывали
import 'bootstrap/dist/css/bootstrap.min.css';
import './index.css';
import App from './App.tsx';

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <App />
  </StrictMode>,
);
