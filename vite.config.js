import {defineConfig} from 'vite';

// Base relativa: o dist funciona em qualquer pasta ou subdomínio.
export default defineConfig({
  base: './',
  optimizeDeps: {exclude: ['@relate/relate-wasm']},
});
