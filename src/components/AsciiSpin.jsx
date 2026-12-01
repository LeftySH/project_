import { useEffect, useMemo, useRef } from 'react';
import { buildGrid, makeRenderer } from '../asciiRotate.js';

const SPEED = 0.8; // радиан в секунду (один оборот примерно за 8 секунд)
const FRAME_MS = 40; // ~25 кадров в секунду

// Настоящая анимация ASCII-арта: символы пересчитываются на каждом кадре, пока арт вращается
// вокруг вертикальной оси. Блок фиксированной ширины стоит строго по центру окна.
export default function AsciiSpin({ lines }) {
  const preRef = useRef(null);
  const grid = useMemo(() => buildGrid(lines), [lines]);
  const engine = useMemo(() => makeRenderer(grid), [grid]);

  // самая длинная строка занимает около 250px, как в макете
  const size = Math.min(11, Math.max(6, 250 / (grid.w * 0.6)));
  const lineHeight = size * 1.375;

  useEffect(() => {
    const pre = preRef.current;
    pre.textContent = engine.render(0);
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return undefined;

    let raf;
    let visible = true;
    let last = 0;
    const io = new IntersectionObserver(([e]) => {
      visible = e.isIntersecting;
    });
    io.observe(pre);
    const tick = (now) => {
      raf = requestAnimationFrame(tick);
      if (!visible || now - last < FRAME_MS) return;
      last = now;
      pre.textContent = engine.render((now / 1000) * SPEED);
    };
    raf = requestAnimationFrame(tick);
    return () => {
      cancelAnimationFrame(raf);
      io.disconnect();
    };
  }, [engine]);

  return (
    <div className="ascii" aria-hidden="true">
      <pre
        ref={preRef}
        className="ascii__art"
        style={{ fontSize: `${size}px`, lineHeight: `${lineHeight}px`, height: engine.rows * lineHeight, width: engine.cols * size * 0.6 }}
      />
    </div>
  );
}
