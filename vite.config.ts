import react from '@vitejs/plugin-react'
import { defineConfig } from 'vite'
import { resolve } from 'node:path'

export default defineConfig({
  plugins: [react()],
  resolve: {
    alias: {
      '@': resolve(import.meta.dirname, 'src'),
    },
  },
  build: {
    rollupOptions: {
      output: {
        manualChunks(id) {
          if (!id.includes('node_modules')) {
            if (id.includes('/components/builder/') || id.includes('/pages/BuilderPage')) {
              return 'builder'
            }
            if (id.includes('/components/review/')) {
              return 'review'
            }
            return
          }
          if (id.includes('@mui')) return 'mui'
          if (id.includes('react') || id.includes('zustand') || id.includes('scheduler')) {
            return 'vendor'
          }
        },
      },
    },
  },
})