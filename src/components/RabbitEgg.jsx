import { useEffect, useMemo, useRef, useState } from 'react';
import { createPortal } from 'react-dom';
import { rabbit, rabbitBright } from '../icons.js';

const CLICKS = 10; // сколько кликов нужно
const RAIN_MS = 7000; // сколько длится кроличий дождь

function Rain({ onDone }) {
  const items = useMemo(
    () =>
      Array.from({ length: 90 }, () => ({
        x: Math.random() * 100,
        size: 14 + Math.random() * 34,
        dur: 2.8 + Math.random() * 2.4,
        delay: Math.random() * 3.4,
        rot: Math.round(Math.random() * 720 - 360),
        drift: Math.round(Math.random() * 16 - 8),
      })),
    [],
  );

  // таймер запускается один раз, даже если родитель перерисовывается (счётчик возраста тикает)
  const done = useRef(onDone);
  done.current = onDone;
  useEffect(() => {
    const t = setTimeout(() => done.current(), RAIN_MS);
    return () => clearTimeout(t);
  }, []);

  return createPortal(
    <div className="rain" aria-hidden="true">
      {items.map((r, i) => (
        <img
          key={i}
          className="rain__r"
          src={rabbitBright}
          alt=""
          draggable="false"
          style={{ '--x': `${r.x}vw`, '--s': `${r.size}px`, '--d': `${r.dur}s`, '--w': `${r.delay}s`, '--r': `${r.rot}deg`, '--dx': `${r.drift}vw` }}
        />
      ))}
    </div>,
    document.body,
  );
}

// Кролик рядом с именем. 10 кликов — и сверху начинают сыпаться кролики.
export default function RabbitEgg() {
  const [count, setCount] = useState(0);
  const [hop, setHop] = useState(0);
  const [rain, setRain] = useState(false);

  const onClick = () => {
    if (rain) return;
    setHop((h) => h + 1);
    if (count + 1 >= CLICKS) {
      setCount(0);
      setRain(true);
    } else {
      setCount(count + 1);
    }
  };

  return (
    <>
      <button type="button" className="rabbit" onClick={onClick} aria-label="rabbit">
        <img key={hop} className={hop ? 'rabbit__img is-hop' : 'rabbit__img'} src={rabbit} width="9" height="13" alt="" draggable="false" />
      </button>
      {rain && <Rain onDone={() => setRain(false)} />}
    </>
  );
}
