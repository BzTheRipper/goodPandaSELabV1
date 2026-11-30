import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// Configures Vite to transform and serve the React frontend.
export default defineConfig({
  plugins: [react()],
})
