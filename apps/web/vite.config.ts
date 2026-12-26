import tailwindcss from '@tailwindcss/vite';
import react from '@vitejs/plugin-react';
import { defineConfig, loadEnv } from 'vite';

export default defineConfig(({ mode }) => {
  const env = loadEnv(mode, '../..', '');
  return {
    envDir: '../..',
    plugins: [react(), tailwindcss()],
    server: {
      port: 5173,
      proxy: { '/api': env.API_PROXY_TARGET || 'http://localhost:3000' },
    },
  };
});
