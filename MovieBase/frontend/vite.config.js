import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

export default defineConfig({
  plugins: [react()],
  base: '/MovieBase/',
  server: {
    proxy: {
      // Dev-only proxy to TMDB to avoid browser CORS/network-block issues.
      // The app calls /tmdb-api/* in dev (see src/services/api.js).
      '/tmdb-api': {
        target: 'https://api.themoviedb.org/3',
        changeOrigin: true,
        secure: true,
        rewrite: (path) => path.replace(/^\/tmdb-api/, ''),
      },
    },
  },
})