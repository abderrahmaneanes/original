import react from '@vitejs/plugin-react'
import { defineConfig } from 'vite'

export default defineConfig({
  plugins: [react()],
  server: {
    port: 5173,
    allowedHosts: ['classified-jamie-carb-potter.trycloudflare.com'],
  },
  preview: {
    allowedHosts: true,
  },
})
