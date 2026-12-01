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


// Размеры и положение окон взяты из макета 1920x1080 (Frame 155)
const DESIGN_W = 1920;
const DESIGN_H = 1080;

const WINDOWS = {
  about: { title: 'ABOUT ME', x: 590, y: 589, w: 740, h: 460 },
  contacts: { title: 'CONTACTS', x: 390, y: 908, w: 292, h: 81 },
  projects: { title: 'MY PROJECTS', x: 1254, y: 106, w: 529, h: 438 },
};

const ICONS = {
  about: { x: 50, y: 50, size: [93, 73], label: 'about me.txt', off: icons.aboutOff, on: icons.aboutOn },
  contacts: { x: 175, y: 50, size: [93, 73], label: 'contacts.txt', off: icons.contactsOff, on: icons.contactsOn },
  projects: { x: 303, y: 55, size: [86, 68], label: 'my projects', off: icons.projectsOff, on: icons.projectsOn },
};

// минимальные размеры окон при изменении размера
const MIN = {
  about: { w: 300, h: 160 },
  contacts: { w: 200, h: 70 },
  projects: { w: 320, h: 200 },
};

const DESKTOP_OPEN = { about: true, contacts: true, projects: true };
const MOBILE_OPEN = { about: true, contacts: false, projects: false };
const MOBILE_MQ = '(min-width: 768px)';

const clamp = (v, min, max) => Math.min(Math.max(v, min), Math.max(min, max));

function startPositions() {
  const vw = window.innerWidth;
  const vh = window.innerHeight;
  const out = {};
  for (const [id, d] of Object.entries(WINDOWS)) {
    out[id] = {
      x: clamp(Math.round((d.x * vw) / DESIGN_W), 0, vw - d.w),
      y: clamp(Math.round((d.y * vh) / DESIGN_H), 0, vh - d.h),
    };
  }
  return out;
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
  const [pos, setPos] = useState(startPositions);
  const [size, setSize] = useState(() =>
    Object.fromEntries(Object.entries(WINDOWS).map(([id, d]) => [id, { w: d.w, h: d.h }])),
  );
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

  // не даём окнам уехать за экран при ресайзе
  useEffect(() => {
    const onResize = () => {
      const vw = window.innerWidth;
      const vh = window.innerHeight;
      setPos((p) => {
        const n = {};
        for (const id of Object.keys(p)) {
          n[id] = { x: clamp(p[id].x, 100 - sizeRef.current[id].w, vw - 100), y: clamp(p[id].y, 0, vh - 40) };
        }
        return n;
      });
    };
    window.addEventListener('resize', onResize);
    return () => window.removeEventListener('resize', onResize);
  }, []);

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
    const { x: ox, y: oy } = pos[id];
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
    const start = { ...pos[id], ...size[id] };
    const min = MIN[id];
    beginDrag(e, (dx, dy) => {
      const vw = window.innerWidth;
      const vh = window.innerHeight;
      let { x, y, w, h } = start;
      if (dir.includes('e')) w = start.w + dx;
      if (dir.includes('w')) w = start.w - dx;
      if (dir.includes('s')) h = start.h + dy;
      if (dir.includes('n')) h = start.h - dy;
      w = Math.min(Math.max(min.w, w), vw);
      h = Math.min(Math.max(min.h, h), vh);
      if (dir.includes('w')) x = start.x + start.w - w;
      if (dir.includes('n')) y = start.y + start.h - h;
      if (y < 0) {
        h += y;
        y = 0;
      }
      setSize((s) => ({ ...s, [id]: { w, h } }));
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
    resizeDirs: isDesktop ? ['n', 's', 'e', 'w', 'ne', 'nw', 'se', 'sw'] : null,
    onResizeDown: (dir) => onResizeDown(id, dir),
    style: isDesktop
      ? {
          left: pos[id].x,
          top: pos[id].y,
          width: size[id].w,
          height: size[id].h,
          zIndex: 10 + order.indexOf(id),
        }
      : { zIndex: 10 + order.indexOf(id) },
  });

  // на телефоне окна лежат в одной колонке, на десктопе — свободно по экрану
  const Stack = isDesktop ? Fragment : 'div';
  const stackProps = isDesktop ? {} : { className: 'stack' };

  return (
    <>
    {intro && <TvIntro onDone={() => setIntro(false)} />}
    <main
      className="desktop"
      data-mode={isDesktop ? 'desktop' : 'mobile'}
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
