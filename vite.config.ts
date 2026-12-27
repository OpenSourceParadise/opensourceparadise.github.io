import tailwindcss from '@tailwindcss/vite'
import react from '@vitejs/plugin-react'
import { defineConfig } from 'vite'

export default defineConfig({
  // Relative paths let the same build run on Cloudflare Pages, GitHub Pages or a subfolder.
  base: './',
  plugins: [react(), tailwindcss()],
})
