import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// https://vite.dev/config/
// The site is served by GitHub Pages under https://seanmesman.github.io/portfolio/
export default defineConfig({
  plugins: [react()],
  base: '/portfolio/',
})
