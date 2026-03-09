import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'

// https://vite.dev/config/
export default defineConfig({
  plugins: [
    // 1. Tailwind is a top-level Vite plugin
    tailwindcss(),
    react({
      babel: {
        // 2. Only actual Babel plugins go here
        plugins: [['babel-plugin-react-compiler']],
      },
    }),
  ],
})