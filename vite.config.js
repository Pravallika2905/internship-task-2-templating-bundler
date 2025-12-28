import { defineConfig } from 'vite'
import nunjucks from 'vite-plugin-nunjucks'
import path from 'path'

export default defineConfig({
  root: 'src/templates',

  plugins: [
    nunjucks()
  ],

  resolve: {
    alias: {
      '@': path.resolve(__dirname, 'src')
    }
  },

  build: {
    outDir: '../../dist',
    emptyOutDir: true
  },

  server: {
    open: true
  }
})
