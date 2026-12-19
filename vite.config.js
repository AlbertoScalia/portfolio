import { fileURLToPath } from 'node:url'
import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import { settings } from './scripts/settings.mjs'
export default defineConfig(({ isSsrBuild }) => ({
  base: settings().base,
  plugins: [react()],
  resolve: { alias: { '@': fileURLToPath(new URL('./src', import.meta.url)) } },
  publicDir: isSsrBuild ? false : 'public',
  build: {
    outDir: isSsrBuild ? '.ssr' : '.pages-stage',
    target: 'es2022',
    assetsInlineLimit: 0,
    ssrEmitAssets: false,
    rollupOptions: { output: isSsrBuild ? { entryFileNames: 'render.mjs' } : {} },
  },
  server: { host: '127.0.0.1' },
  preview: { host: '127.0.0.1' },
}))
