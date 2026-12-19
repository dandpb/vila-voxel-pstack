import {defineConfig} from 'vite';
import {geminiDecisionsPlugin} from './scripts/gemini-decisions-plugin.mjs';

// Base relativa: o dist funciona em qualquer pasta ou subdomínio.
export default defineConfig(({mode}) => ({
  base: './',
  optimizeDeps: {exclude: ['@relate/relate-wasm']},
  build: {
    rollupOptions: {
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
