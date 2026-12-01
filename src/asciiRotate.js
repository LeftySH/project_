// Вращающийся ASCII-арт.
// Арт считается плоской «пластиной» с небольшой толщиной (несколько слоёв). На каждом кадре
// для каждой ячейки экрана пускается луч от камеры, находится точка на пластине, повёрнутой
// вокруг вертикальной оси, и берётся символ арта в этой точке. Поэтому символы реально
// сжимаются, поворачиваются боком, показывают обратную сторону и торцы.

const CELL = 1.375 / 0.6; // высота ячейки относительно её ширины (моноширинный шрифт)

export function buildGrid(lines) {
  const exact = lines.some((l) => l.startsWith(' ')); // точный текст с пробелами из Figma
  const w = Math.max(...lines.map((l) => l.length));
  const rows = lines.map((l) => {
    if (exact) return l.padEnd(w, ' ');
    const left = Math.floor((w - l.length) / 2);
    return ' '.repeat(left) + l + ' '.repeat(w - l.length - left);
  });
  return { rows, w, h: rows.length };
}

export function makeRenderer(grid, { thickness = 0.07, layerCount = 6, distance = 1.8 } = {}) {
  const { rows: src, w, h } = grid;
  const cols = w + 14;
  const outRows = h + 4;
  const D = w * distance;
  const cx = (cols - 1) / 2;
  const cy = (outRows - 1) / 2;
  const scx = (w - 1) / 2;
  const scy = (h - 1) / 2;
  const layers = Array.from({ length: layerCount }, (_, i) => (i / (layerCount - 1) - 0.5) * 2 * w * thickness);

  const render = (theta) => {
    const c = Math.cos(theta);
    const s = Math.sin(theta);
    const out = [];
    for (let row = 0; row < outRows; row++) {
      const Y = (row - cy) * CELL;
      let line = '';
      for (let col = 0; col < cols; col++) {
        const X = col - cx;
        let best = Infinity;
        let ch = ' ';
        const denom = D * c - X * s;
        for (let k = 0; k < layers.length; k++) {
          const t = (layers[k] + D * c) / denom;
          if (!(t > 0) || t >= best) continue;
          const u = t * X * c + (-D + t * D) * s;
          const v = t * Y;
          const sc = Math.round(u + scx);
          const sr = Math.round(v / CELL + scy);
          if (sr < 0 || sr >= h || sc < 0 || sc >= w) continue;
          const g = src[sr][sc];
          if (g === ' ') continue;
          best = t;
          ch = g;
        }
        line += ch;
      }
      out.push(line);
    }
    return out.join('\n');
  };

  return { cols, rows: outRows, render };
}
