import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

export default defineConfig({
  plugins: [react()],
  server: {
    host: true,
    port: 5173,
    proxy: {
      // Każde żądanie z Reacta na /api/... trafia wewnętrznie do Express (port 3000).
      // Dzięki temu aplikacja działa bez błędów CORS zarówno lokalnie, jak i w GitHub Codespaces.
      '/api': {
        target: 'http://127.0.0.1:3000',
        changeOrigin: true
      }
    }
  }
});
