import {defineConfig} from 'vite';
import {geminiDecisionsPlugin} from './scripts/gemini-decisions-plugin.mjs';

// Base relativa: o dist funciona em qualquer pasta ou subdomínio.
export default defineConfig(({mode}) => ({
  base: './',
  optimizeDeps: {exclude: ['@relate/relate-wasm']},
  plugins: [geminiDecisionsPlugin(mode)],
}));
