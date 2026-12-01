import fs from 'node:fs';
import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

// Ключ должен совпадать с KEY в src/obf.js
const KEY = 173;

// Файлы вида `./icon.svg?obf` превращаются в закодированную строку:
// в сборке нет ни .svg-файлов, ни читаемого SVG-кода (в F12 видна только каша из символов).
function obfuscateSvg() {
  return {
    name: 'obfuscate-svg',
    enforce: 'pre',
    load(id) {
      if (!id.endsWith('.svg?obf')) return null;
      const bytes = fs.readFileSync(id.slice(0, -'?obf'.length));
      const out = Buffer.alloc(bytes.length);
      for (let i = 0; i < bytes.length; i++) out[i] = bytes[i] ^ (KEY ^ (i & 255));
      return `export default ${JSON.stringify(out.toString('base64'))};`;
    },
  };
}

// base './' — чтобы сайт открывался и на Vercel/Netlify, и на GitHub Pages (в подпапке)
export default defineConfig({
  plugins: [obfuscateSvg(), react()],
  base: './',
});
