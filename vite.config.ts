import { reactRouter } from '@react-router/dev/vite'
import tailwindcss from '@tailwindcss/vite'
import { defineConfig } from 'vite'
import { resolve } from 'path'

// Fixed local port for dev and preview. strictPort makes the server fail
// if the port is taken instead of moving to the next free one.
const port = 4000

export default defineConfig({
  plugins: [tailwindcss(), reactRouter()],
  server: { port, strictPort: true },
  preview: { port, strictPort: true },
  resolve: {
    alias: {
      '~': resolve(import.meta.dirname, 'app'),
    },
  },
})
