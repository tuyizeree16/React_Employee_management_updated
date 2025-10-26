import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// https://vite.dev/config/
export default defineConfig({
  plugins: [react()],
  // CORRECTED: 'server' is an object with properties like 'port'
  server: {
    port: 3001
  }
  })