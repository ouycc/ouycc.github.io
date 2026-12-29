import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import markdown from './plugins/vite-plugin-markdown'
import contentImages from './plugins/vite-plugin-content-images'
import { resolve } from 'path'
import { mkdirSync, readFileSync, writeFileSync } from 'fs'

// https://vitejs.dev/config/
export default defineConfig({
  base: process.env.BASE_URL || '/',
  plugins: [
    react(),
    markdown(),
    contentImages(),
    {
      name: 'spa-fallback-postbuild',
      closeBundle() {
        const outDir = resolve(__dirname, 'dist')
        try {
          mkdirSync(outDir, { recursive: true })
          const indexHtml = readFileSync(resolve(outDir, 'index.html'))
          writeFileSync(resolve(outDir, '404.html'), indexHtml)
          for (const route of ['publications', 'experience', 'projects']) {
            mkdirSync(resolve(outDir, route), { recursive: true })
            writeFileSync(resolve(outDir, route, 'index.html'), indexHtml)
          }
          writeFileSync(resolve(outDir, '.nojekyll'), '')
        } catch {
          // Build output not available (e.g. dev mode) — skip
        }
      }
    }
  ],
  resolve: {
    alias: {
      '@': resolve(__dirname, 'src'),
      '@content/zh': resolve(__dirname, 'content/zh'),
      '@content': resolve(__dirname, 'content'),
    }
  },
  build: {
    outDir: 'dist',
    rollupOptions: {
      input: {
        main: resolve(__dirname, 'index.html')
      }
    }
  }
})
