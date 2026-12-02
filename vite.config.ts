import react from '@vitejs/plugin-react'
import { defineConfig } from 'vite'

// https://vite.dev/config/
export default defineConfig({
  // base relatif : fonctionne sur GitHub Pages quel que soit le nom du dépôt
  base: './',
  plugins: [react()],
})
