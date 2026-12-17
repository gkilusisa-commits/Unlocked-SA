import { defineConfig } from 'vitest/config';
import react from '@vitejs/plugin-react';

export default defineConfig({
  base: '/Unlocked-SA/',
  plugins: [react()],
  server: { host: true, allowedHosts: true, strictPort: false },
  preview: { host: true },
  test: { environment: 'jsdom', setupFiles: './src/test/setup.ts', css: true }
});
