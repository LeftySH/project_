// Раскодирование SVG, закодированных при сборке (см. vite.config.js)
const KEY = 173;

export function decodeSvg(b64) {
  const s = atob(b64);
  const bytes = new Uint8Array(s.length);
  for (let i = 0; i < s.length; i++) bytes[i] = s.charCodeAt(i) ^ (KEY ^ (i & 255));
  return new TextDecoder().decode(bytes);
}
