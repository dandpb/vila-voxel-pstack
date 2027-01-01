import {fileURLToPath} from 'node:url';
import {defineConfig} from 'vite';
import {geminiDecisionsPlugin} from './scripts/gemini-decisions-plugin.mjs';

const labProxy = { '/api/lab-real': 'http://127.0.0.1:4321' };

// Base relativa: o dist funciona em qualquer pasta ou subdomínio.
export default defineConfig(({mode}) => ({
  base: './',
  server: {host: '127.0.0.1', proxy: labProxy},
  preview: {host: '127.0.0.1', proxy: labProxy},
  optimizeDeps: {exclude: ['@relate/relate-wasm']},
  build: {
    rollupOptions: {
      input: {
        pstack: fileURLToPath(new URL('./index.html', import.meta.url)),
        agentes: fileURLToPath(new URL('./eve-openrag.html', import.meta.url)),
        foreman: fileURLToPath(new URL('./foreman.html', import.meta.url)),
      },
      output: {
        manualChunks(id) {
          if (id.includes('node_modules/three/')) return 'three-vendor';
          if (id.includes('node_modules/@google/genai/')) return 'genai-sdk';
          return undefined;
        },
      },
    },
  },
  plugins: [geminiDecisionsPlugin(mode)],
}));
