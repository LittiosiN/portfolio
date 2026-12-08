import react from '@vitejs/plugin-react'
import { defineConfig } from 'vite'

// base debe coincidir con el nombre del repo en GitHub Pages: <usuario>.github.io/portfolio/
export default defineConfig({
  base: '/portfolio/',
  plugins: [react()],
})
