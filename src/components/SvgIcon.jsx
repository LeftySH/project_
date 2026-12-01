import { useLayoutEffect, useRef } from 'react';
import { getReady, loadIcon } from '../svgBitmap.js';

// Иконка рисуется на <canvas>: в коде страницы нет <svg> и <img>, которые можно сохранить.
export default function SvgIcon({ icon, width = icon.w, height = icon.h, className, style, fluid }) {
  const ref = useRef(null);

  useLayoutEffect(() => {
    const c = ref.current;
    let live = true;
    const paint = (src) => {
      if (!live || !src || !c) return;
      c.width = src.width;
      c.height = src.height;
      c.getContext('2d').drawImage(src, 0, 0);
    };
    const hit = getReady(icon, width, height);
    if (hit) paint(hit);
    else loadIcon(icon, width, height).then(paint);
    return () => {
      live = false;
    };
  }, [icon, width, height]);

  return <canvas ref={ref} className={className} style={fluid ? style : { width, height, ...style }} aria-hidden="true" />;
}
