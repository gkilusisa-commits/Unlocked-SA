import { defineConfig } from 'vitest/config';
import react from '@vitejs/plugin-react';

export default defineConfig({
  base: '/',
  plugins: [react()],
  server: {
    host: '0.0.0.0',
    port: 3000,
    allowedHosts: true,
    strictPort: false,
    proxy: { '/api': { target: 'http://127.0.0.1:7071', changeOrigin: true } }
  },
  preview: { host: '0.0.0.0', port: 3000 },
  test: {
    environment: 'jsdom',
    setupFiles: './src/test/setup.ts',
    include: ['src/**/*.test.ts', 'src/**/*.test.tsx'],
    css: true
  }
});
