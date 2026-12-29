import react from '@vitejs/plugin-react'
import { defineConfig } from 'vite'

// https://vite.dev/config/
export default defineConfig({
  plugins: [react()],

  ///server block for proxing api requests to the backend server:
  server: {
    proxy: {
      '/api': 'http://localhost:8080',
    },
  },
})

  
