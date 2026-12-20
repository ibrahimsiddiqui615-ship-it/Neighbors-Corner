import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
export default defineConfig(({ command }) => ({
  // GitHub Pages serves this project below the repository name; Vercel serves it at the domain root.
  base: command === 'serve' || process.env.VERCEL ? '/' : '/Neighbors-Corner/',
  plugins: [react()],
}))
