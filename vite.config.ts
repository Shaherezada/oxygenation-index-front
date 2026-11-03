import react from '@vitejs/plugin-react';
import { defineConfig } from 'vite';

// https://vite.dev/config/
export default defineConfig({
  // сервер разработки всегда на 3000 порту, как в методичке
  server: { port: 3000 },
  plugins: [react()],
});
