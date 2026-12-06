
import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

export default defineConfig({
  plugins: [react()],
  base: './',
  build: {
    outDir: '../_github_portfolio_build',
    emptyOutDir: true,
    assetsDir: 'homework_github_portfolio_assets'
  }
});
