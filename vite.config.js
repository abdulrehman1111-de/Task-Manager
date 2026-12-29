import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'
import { defineConfig } from 'vite'

export default defineConfig({
  plugins: [react(), tailwindcss()],
  // The backend's CORS policy allows only http://localhost:5173.
  server: { port: 5173, strictPort: true },
  preview: { port: 5173, strictPort: true },
})
