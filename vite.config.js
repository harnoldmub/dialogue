import { defineConfig } from 'vite';
import { resolve } from 'node:path';
import { gabarits } from './src/gabarits.js';

export default defineConfig({
  plugins: [gabarits()],
  server: {
    proxy: {
      '/api': {
        target: process.env.VITE_API_TARGET || 'http://127.0.0.1:5190',
        changeOrigin: true
      },
      '/health': {
        target: process.env.VITE_API_TARGET || 'http://127.0.0.1:5190',
        changeOrigin: true
      }
    }
  },
  build: {
    rollupOptions: {
      input: {
        main: resolve(import.meta.dirname, 'index.html'),
        participer: resolve(import.meta.dirname, 'participer.html'),
        actualites: resolve(import.meta.dirname, 'actualites.html'),
        admin: resolve(import.meta.dirname, 'admin.html'),
        mentions: resolve(import.meta.dirname, 'mentions.html'),
        notFound: resolve(import.meta.dirname, '404.html')
      }
    }
  }
});
