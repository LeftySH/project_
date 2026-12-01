import { decodeSvg } from './obf.js';
import { icons } from './icons.js';

// Растеризуем SVG один раз на каждый размер и экран; повторные вызовы берут готовый результат.
const ready = new Map(); // ключ -> canvas
const pending = new Map(); // ключ -> Promise

const dprNow = () => Math.min(3, window.devicePixelRatio || 1);
const keyOf = (icon, w, h, dpr) => `${icon.id}|${w}x${h}@${dpr}`;

export function getReady(icon, w, h) {
  return ready.get(keyOf(icon, w, h, dprNow()));
}

export function loadIcon(icon, w = icon.w, h = icon.h) {
  const dpr = dprNow();
  const key = keyOf(icon, w, h, dpr);
  if (ready.has(key)) return Promise.resolve(ready.get(key));
  if (pending.has(key)) return pending.get(key);
  const p = new Promise((resolve) => {
    const url = URL.createObjectURL(new Blob([decodeSvg(icon.data)], { type: 'image/svg+xml' }));
    const img = new Image();
    img.onload = () => {
      const c = document.createElement('canvas');
      c.width = Math.max(1, Math.round(w * dpr));
      c.height = Math.max(1, Math.round(h * dpr));
      c.getContext('2d').drawImage(img, 0, 0, c.width, c.height);
      URL.revokeObjectURL(url);
      ready.set(key, c);
      resolve(c);
    };
    img.onerror = () => {
      URL.revokeObjectURL(url);
      resolve(null);
    };
    img.src = url;
  });
  pending.set(key, p);
  return p;
}

// заранее растеризуем всё, что понадобится сразу (пока идёт заставка)
export function preloadIcons() {
  Object.values(icons).forEach((i) => loadIcon(i));
}
