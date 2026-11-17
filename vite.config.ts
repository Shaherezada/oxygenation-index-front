import react from '@vitejs/plugin-react';
import { defineConfig } from 'vite';

// https://vite.dev/config/
export default defineConfig({
  server: {
    // порт 3000 занят веб-сервисом, поэтому фронтенд на стандартном 5173
    port: 5173,
    // Обратный прокси: браузер обращается только к localhost:5173, а Vite
    // пересылает запросы дальше. Источник у страницы и запросов один, поэтому
    // ограничения CORS нет, а кука sessionId ставится на адрес фронтенда
    proxy: {
      // методы веб-сервиса NestJS
      '/api': 'http://localhost:3000',
      // второй маршрут: изображения и видео из бакета MinIO
      '/oxygenation-media': 'http://localhost:9000',
    },
  },
  plugins: [react()],
});
