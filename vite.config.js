import { defineConfig } from 'vite'
import { resolve } from 'path'

export default defineConfig({
  base: '/mun/',
  build: {
    outDir: 'dist',
    rollupOptions: {
      input: {
        main: resolve(__dirname, 'index.html'),
        treatments: resolve(__dirname, 'treatments.html'),
        team: resolve(__dirname, 'team.html'),
        contact: resolve(__dirname, 'contact.html')
      }
    }
  }
})
