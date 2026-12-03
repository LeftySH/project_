import { Fragment, useCallback, useEffect, useRef, useState } from 'react';
import Window from './components/Window.jsx';
import DesktopIcon from './components/DesktopIcon.jsx';
import AboutBody from './components/AboutBody.jsx';
import ContactsBody from './components/ContactsBody.jsx';
import ProjectsBody from './components/ProjectsBody.jsx';
import ProjectBody from './components/ProjectBody.jsx';
import NavButtons from './components/NavButtons.jsx';
import RabbitEgg from './components/RabbitEgg.jsx';
import { projects } from './data.js';
import { useMedia } from './hooks.js';
import { icons } from './icons.js';
import TvIntro from './components/TvIntro.jsx';


// Блоки контактов 124×38 лежат в автолэйауте: окно можно сужать (блоки переходят вниз)
// и расширять только до трёх блоков в один ряд.
const BLOCK_W = 124;
const BLOCK_H = 38;
const BLOCK_GAP = 2;
const contactsWidth = (cols) => 10 + cols * BLOCK_W + (cols - 1) * BLOCK_GAP;
const contactsHeight = (cols) => {
  const rows = Math.ceil(3 / cols);
  return 10 + 34 + 3 + rows * BLOCK_H + (rows - 1) * BLOCK_GAP;
};

const WINDOWS = {
  about: { title: 'ABOUT ME' },
  contacts: { title: 'CONTACTS' },
  projects: { title: 'MY PROJECTS' },
};

const ICONS = {
  about: { x: 50, y: 50, size: [93, 73], label: 'about me.txt', off: icons.aboutOff, on: icons.aboutOn },
  contacts: { x: 175, y: 50, size: [93, 73], label: 'contacts.txt', off: icons.contactsOff, on: icons.contactsOn },
  projects: { x: 303, y: 55, size: [86, 68], label: 'my projects', off: icons.projectsOff, on: icons.projectsOn },
};

// минимальные размеры окон при изменении размера
const MIN = {
  about: { w: 300, h: 160 },
  contacts: { w: contactsWidth(1), h: 0 },
  projects: { w: 320, h: 200 },
};

// максимальные размеры (если не указано — до размера экрана)
const MAX = {
  contacts: { w: contactsWidth(3) },
};

const DESKTOP_OPEN = { about: true, contacts: true, projects: true };
const MOBILE_OPEN = { about: true, contacts: false, projects: false };
const MOBILE_MQ = '(min-width: 768px)';

const clamp = (v, min, max) => Math.min(Math.max(v, min), Math.max(min, max));

const rnd = (a, b) => a + Math.random() * (b - a);

const overlap = (a, b) => {
  const w = Math.min(a.x + a.w, b.x + b.w) - Math.max(a.x, b.x);
  const h = Math.min(a.y + a.h, b.y + b.h) - Math.max(a.y, b.y);
  return w > 0 && h > 0 ? w * h : 0;
};

// При каждом запуске окна получают случайные размеры и места: стараемся,
// чтобы они не накрывали друг друга, иконки и надпись по центру.
function randomLayout() {
  const vw = window.innerWidth;
  const vh = window.innerHeight;
  const M = 16;
  const cols = 1 + Math.floor(Math.random() * 3);
  const size = {
    about: { w: Math.round(Math.min(rnd(560, 820), vw - 2 * M)), h: Math.round(Math.min(rnd(350, 520), vh - 2 * M)) },
    projects: { w: Math.round(Math.min(rnd(430, 640), vw - 2 * M)), h: Math.round(Math.min(rnd(360, 560), vh - 2 * M)) },
    contacts: { w: Math.min(contactsWidth(cols), vw - 2 * M), h: null },
  };
  const height = { about: size.about.h, projects: size.projects.h, contacts: contactsHeight(cols) };
  const avoid = [
    { x: 30, y: 30, w: 400, h: 140, k: 4 },
    { x: vw / 2 - 130, y: vh * 0.47 - 10, w: 260, h: 75, k: 1.5 },
  ];
  const placed = [];
  const pos = {};
  for (const id of ['projects', 'about', 'contacts']) {
    const w = size[id].w;
    const h = height[id];
    let best = null;
    for (let t = 0; t < 80; t++) {
      const x = Math.round(rnd(M, Math.max(M, vw - w - M)));
      const y = Math.round(rnd(M, Math.max(M, vh - h - M)));
      const r = { x, y, w, h };
      const cost =
        placed.reduce((sum, p) => sum + overlap(r, p), 0) +
        avoid.reduce((sum, a) => sum + a.k * overlap(r, a), 0) +
        Math.random() * 2000;
      if (!best || cost < best.cost) best = { cost, x, y };
    }
    pos[id] = { x: best.x, y: best.y };
    placed.push({ x: best.x, y: best.y, w, h });
  }
  return { pos, size };
}

function startIconPositions() {
  const out = {};
  for (const [id, d] of Object.entries(ICONS)) out[id] = { x: d.x, y: d.y };
  return out;
}

// общий перетаскиватель для окон и иконок
function beginDrag(e, onMove, onEnd) {
  const el = e.currentTarget;
  const sx = e.clientX;
  const sy = e.clientY;
  let moved = false;
  el.setPointerCapture?.(e.pointerId);

  const move = (ev) => {
    const dx = ev.clientX - sx;
    const dy = ev.clientY - sy;
    if (!moved && Math.hypot(dx, dy) < 4) return;
    moved = true;
    onMove(dx, dy);
  };
  const up = () => {
    el.removeEventListener('pointermove', move);
    el.removeEventListener('pointerup', up);
    el.removeEventListener('pointercancel', up);
    onEnd?.(moved);
  };
  el.addEventListener('pointermove', move);
  el.addEventListener('pointerup', up);
  el.addEventListener('pointercancel', up);
}

export default function App() {
  const isDesktop = useMedia(MOBILE_MQ);

  const [open, setOpen] = useState(() => (window.innerWidth >= 768 ? DESKTOP_OPEN : MOBILE_OPEN));
  const layout = useRef(null);
  if (!layout.current) layout.current = randomLayout();
  // pos хранит «желаемое» место окна; на экране оно только подрезается по размеру окна браузера,
  // поэтому после F12 и изменения размера окна возвращаются на прежние места
  const [pos, setPos] = useState(layout.current.pos);
  const [size, setSize] = useState(layout.current.size);
  const [vp, setVp] = useState({ w: window.innerWidth, h: window.innerHeight });
  const sizeRef = useRef(size);
  sizeRef.current = size;
  const [iconPos, setIconPos] = useState(startIconPositions);
  // порядок слоёв: последний элемент лежит сверху
  const [order, setOrder] = useState(['about', 'projects', 'contacts']);
  const [activeState, setActive] = useState('about');
  // клик по пустому месту рабочего стола: все окна светятся как активные
  const [allActive, setAllActive] = useState(false);
  // история окна проектов: список или страница проекта; кнопки назад/вперёд ходят по ней
  const [nav, setNav] = useState({ stack: ['list'], i: 0 });
  const suppressClick = useRef(false);
  // заставка не показывается, если в системе включено «уменьшить анимацию»
  const [intro, setIntro] = useState(() => !window.matchMedia('(prefers-reduced-motion: reduce)').matches);
  // окна начинают появляться, когда заставка растворяется
  const [booted, setBooted] = useState(!intro);

  const view = nav.stack[nav.i];
  const current = projects.find((p) => p.id === view);
  const canBack = nav.i > 0;
  const canForward = nav.i < nav.stack.length - 1;
  const goTo = (v) =>
    setNav(({ stack, i }) => (stack[i] === v ? { stack, i } : { stack: [...stack.slice(0, i + 1), v], i: i + 1 }));
  const goBack = () => setNav((n) => (n.i > 0 ? { ...n, i: n.i - 1 } : n));
  const goForward = () => setNav((n) => (n.i < n.stack.length - 1 ? { ...n, i: n.i + 1 } : n));
  const topOpen = [...order].reverse().find((id) => open[id]);
  const activeId = open[activeState] ? activeState : topOpen;

  // при переходе между телефоном и десктопом сбрасываем набор открытых окон
  const firstRun = useRef(true);
  useEffect(() => {
    if (firstRun.current) {
      firstRun.current = false;
      return;
    }
    setOpen(isDesktop ? DESKTOP_OPEN : MOBILE_OPEN);
    setActive('about');
  }, [isDesktop]);

  useEffect(() => {
    const onResize = () => setVp({ w: window.innerWidth, h: window.innerHeight });
    window.addEventListener('resize', onResize);
    return () => window.removeEventListener('resize', onResize);
  }, []);

  // где окно реально находится на экране
  const shown = (id) => ({
    x: clamp(pos[id].x, 100 - size[id].w, vp.w - 100),
    y: clamp(pos[id].y, 0, vp.h - 40),
  });

  const focus = useCallback((id) => {
    setAllActive(false);
    setActive(id);
    setOrder((o) => (o[o.length - 1] === id ? o : [...o.filter((x) => x !== id), id]));
  }, []);

  const openWin = useCallback(
    (id) => {
      setOpen((prev) => {
        if (isDesktop) return { ...prev, [id]: true };
        // на телефоне about / contacts / projects открываются по одному
        return { about: false, contacts: false, projects: false, [id]: true };
      });
      focus(id);
    },
    [isDesktop, focus],
  );

  const closeWin = useCallback(
    (id) => {
      setOpen((prev) => ({ ...prev, [id]: false }));
      // закрыл папку проектов — история переходов забывается, при следующем открытии список с нуля
      if (id === 'projects') setNav({ stack: ['list'], i: 0 });
    },
    [],
  );

  useEffect(() => {
    const onKey = (e) => {
      if (e.key === 'Escape' && activeId) closeWin(activeId);
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [activeId, closeWin]);

  const onBarPointerDown = (id) => (e) => {
    if (!isDesktop || e.button !== 0 || e.target.closest('button, a')) return;
    const { x: ox, y: oy } = shown(id);
    beginDrag(e, (dx, dy) => {
      const vw = window.innerWidth;
      const vh = window.innerHeight;
      setPos((p) => ({
        ...p,
        [id]: { x: clamp(ox + dx, 100 - size[id].w, vw - 100), y: clamp(oy + dy, 0, vh - 40) },
      }));
    });
  };

  const onResizeDown = (id, dir) => (e) => {
    if (!isDesktop || e.button !== 0) return;
    e.preventDefault();
    const start = { ...shown(id), ...size[id] };
    const min = MIN[id];
    const maxW = MAX[id]?.w ?? Infinity;
    const vertical = id !== 'contacts'; // высота окна контактов считается по содержимому
    beginDrag(e, (dx, dy) => {
      const vw = window.innerWidth;
      const vh = window.innerHeight;
      let { x, y, w, h } = start;
      if (dir.includes('e')) w = start.w + dx;
      if (dir.includes('w')) w = start.w - dx;
      if (vertical && dir.includes('s')) h = start.h + dy;
      if (vertical && dir.includes('n')) h = start.h - dy;
      w = Math.min(Math.max(min.w, w), Math.min(vw, maxW));
      if (vertical) h = Math.min(Math.max(min.h, h), vh);
      if (dir.includes('w')) x = start.x + start.w - w;
      if (vertical && dir.includes('n')) y = start.y + start.h - h;
      if (y < 0) {
        if (vertical) h += y;
        y = 0;
      }
      setSize((s) => ({ ...s, [id]: { w, h: vertical ? h : null } }));
      setPos((p) => ({ ...p, [id]: { x, y } }));
    });
  };

  const onIconPointerDown = (id) => (e) => {
    if (!isDesktop || e.button !== 0) return;
    const { x: ox, y: oy } = iconPos[id];
    const [w, h] = ICONS[id].size;
    beginDrag(
      e,
      (dx, dy) => {
        setIconPos((p) => ({
          ...p,
          [id]: { x: clamp(ox + dx, 0, window.innerWidth - w), y: clamp(oy + dy, 0, window.innerHeight - h) },
        }));
      },
      (moved) => {
        suppressClick.current = moved;
      },
    );
  };

  const onIconClick = (id) => () => {
    if (suppressClick.current) {
      suppressClick.current = false;
      return;
    }
    openWin(id);
  };

  const winProps = (id) => ({
    id,
    dim: isDesktop && !allActive && activeId !== id,
    onActivate: () => focus(id),
    onClose: () => closeWin(id),
    onBarPointerDown: onBarPointerDown(id),
    resizeDirs: isDesktop ? (id === 'contacts' ? ['e', 'w'] : ['n', 's', 'e', 'w', 'ne', 'nw', 'se', 'sw']) : null,
    onResizeDown: (dir) => onResizeDown(id, dir),
    style: isDesktop
      ? {
          left: shown(id).x,
          top: shown(id).y,
          width: size[id].w,
          height: size[id].h ?? undefined,
          zIndex: 10 + order.indexOf(id),
        }
      : { zIndex: 10 + order.indexOf(id) },
  });

  // на телефоне окна лежат в одной колонке, на десктопе — свободно по экрану
  const Stack = isDesktop ? Fragment : 'div';
  const stackProps = isDesktop ? {} : { className: 'stack' };

  return (
    <>
    {intro && <TvIntro onReveal={() => setBooted(true)} onDone={() => setIntro(false)} />}
    <main
      className="desktop"
      data-mode={isDesktop ? 'desktop' : 'mobile'}
      data-boot={booted ? 'on' : 'off'}
      onPointerDown={(e) => {
        if (e.target === e.currentTarget) setAllActive(true);
      }}
    >
      <div className="brand">
        <h1 className="brand__title">Project_</h1>
        <p className="brand__aka">
          aka LeftySH
          <RabbitEgg />
        </p>
      </div>

      {Object.entries(ICONS).map(([id, d]) => (
        <DesktopIcon
          key={id}
          id={id}
          label={d.label}
          on={d.on}
          off={d.off}
          isOn={open[id]}
          dim={isDesktop && open[id] && !allActive && activeId !== id}
          style={isDesktop ? { left: iconPos[id].x, top: iconPos[id].y } : undefined}
          onPointerDown={onIconPointerDown(id)}
          onClick={onIconClick(id)}
        />
      ))}

      <Stack {...stackProps}>
      {open.about && (
        <Window {...winProps('about')} title={WINDOWS.about.title}>
          <AboutBody />
        </Window>
      )}

      {open.contacts && (
        <Window {...winProps('contacts')} title={WINDOWS.contacts.title}>
          <ContactsBody />
        </Window>
      )}

      {open.projects && (
        <Window
          {...winProps('projects')}
          title={current ? `MY PROJECTS / ${current.file.toUpperCase()}` : WINDOWS.projects.title}
          titleNode={
            current ? (
              <>
                <button type="button" className="win__crumb" onClick={() => goTo('list')}>
                  MY PROJECTS
                </button>
                <span className="win__sep"> / </span>
                {current.file.toUpperCase()}
              </>
            ) : null
          }
          tools={<NavButtons canBack={canBack} canForward={canForward} onBack={goBack} onForward={goForward} />}
        >
          {current ? <ProjectBody project={current} /> : <ProjectsBody onSelect={goTo} />}
        </Window>
      )}
      </Stack>
    </main>
    </>
  );
}
