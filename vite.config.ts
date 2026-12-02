import { existsSync, readFileSync } from 'node:fs';
import react from '@vitejs/plugin-react';
import { defineConfig } from 'vite';
import { VitePWA } from 'vite-plugin-pwa';

// имя репозитория: по этому пути приложение открывается в GitHub Pages
const BASE = '/oxygenation-index-front/';

// Сертификат и ключ для HTTPS, созданы mkcert (команда в README).
// В репозиторий они не попадают, без них сервер работает по HTTP
const https =
  existsSync('cert.key') && existsSync('cert.crt')
    ? { key: readFileSync('cert.key'), cert: readFileSync('cert.crt') }
    : undefined;

// Сервер Node.js: HTTPS и обратный прокси. Настройки одни и те же
// для разработки (npm run dev) и собранного приложения (npm run preview)
const nodeServer = {
  // порт 3000 занят веб-сервисом
  port: 5173,
  strictPort: true,
  // принимать запросы по IP ноутбука, а не только с localhost
  host: true,
  https,
  // Браузер обращается только к этому серверу, а он пересылает запросы дальше:
  // ограничения CORS нет, к веб-сервису и MinIO обращается только прокси
  proxy: {
    // методы веб-сервиса NestJS
    '/api': 'http://localhost:3000',
    // второй маршрут: изображения и видео из бакета MinIO
    '/oxygenation-media': 'http://localhost:9000',
  },
};

// https://vite.dev/config/
export default defineConfig({
  base: BASE,
  server: nodeServer,
  preview: nodeServer,
  plugins: [
    react(),
    VitePWA({
      // новая версия Service Worker включается сама
      registerType: 'autoUpdate',
      // manifest: как приложение выглядит после установки на телефон
      manifest: {
        name: 'Индекс оксигенации PaO₂/FiO₂',
        short_name: 'PaO₂/FiO₂',
        description: 'Справочник степеней оксигенации для врачей',
        lang: 'ru',
        start_url: BASE,
        scope: BASE,
        display: 'standalone',
        orientation: 'portrait-primary',
        background_color: '#ffffff',
        theme_color: '#117a66',
        icons: [
          { src: 'logo192.png', type: 'image/png', sizes: '192x192' },
          { src: 'logo512.png', type: 'image/png', sizes: '512x512' },
          {
            src: 'logo512.png',
            type: 'image/png',
            sizes: '512x512',
            purpose: 'maskable',
          },
        ],
      },
      workbox: {
        // Service Worker кэширует код, стили и изображения приложения;
        // видео браузер загружает частями, поэтому его не кэшируем
        globPatterns: ['**/*.{js,css,html,svg,png,jpg}'],
      },
    }),
  ],
});
