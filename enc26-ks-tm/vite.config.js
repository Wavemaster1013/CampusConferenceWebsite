import { resolve } from 'path'
import { defineConfig } from 'vite'

export default defineConfig({
  build: {
    rollupOptions: {
      input: {
        main: resolve(__dirname, 'index.html'),
        conference: resolve(__dirname, 'conference.html'),
        support: resolve(__dirname, 'support.html'),
      }
    }
  }
})