import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'
import path from 'path'

export default defineConfig({
  plugins: [react(), tailwindcss()],
  resolve: {
    alias: {
      common: path.resolve(__dirname, 'src/common'),
      store: path.resolve(__dirname, 'src/store'),
      pages: path.resolve(__dirname, 'src/pages'),
      shared: path.resolve(__dirname, 'src/shared'),
      components: path.resolve(__dirname, 'src/components'),
    },
  },
})
