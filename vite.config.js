import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
export default defineConfig({
  // This repository is hosted at /Neighbors-Corner/ on GitHub Pages.
  base: '/Neighbors-Corner/',
  plugins: [react()],
})
