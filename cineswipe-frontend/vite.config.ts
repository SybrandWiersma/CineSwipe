import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

export default defineConfig({
  plugins: [react()],
  server: {
    host: true, // This makes Vite listen on 0.0.0.0
    port: 5173,  // Optional, but good to be explicit
    proxy: {
      '/apiv1': {
        target: 'http://backend:3000',
        changeOrigin: true,
      }
    }
  }
})