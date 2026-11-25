import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import { useCallback, useEffect, useLayoutEffect, useRef, useState } from 'react';
import { slidesMeta } from './content';
import { Slide1, Slide2, Slide3, Slide4, Slide5 } from './components/slides';
import { EASE, fmt } from './components/ui';

const SLIDES = [Slide1, Slide2, Slide3, Slide4, Slide5];
const N = SLIDES.length;
const IDLE_MS = 2500;

const clamp = (i: number) => Math.max(0, Math.min(N - 1, i));
const fromHash = () => {
  const n = parseInt(window.location.hash.replace('#', ''), 10);
  return Number.isFinite(n) ? clamp(n - 1) : 0;
};

function useScale() {
  const [s, setS] = useState(1);
  useLayoutEffect(() => {
    const f = () => setS(Math.min(window.innerWidth / 1920, window.innerHeight / 1080));
    f();
    window.addEventListener('resize', f);
    return () => window.removeEventListener('resize', f);
  }, []);
  return s;
}

type FsDoc = Document & { webkitFullscreenElement?: Element; webkitExitFullscreen?: () => void };
type FsEl = HTMLElement & { webkitRequestFullscreen?: () => void };
const fsElement = () => document.fullscreenElement ?? (document as FsDoc).webkitFullscreenElement ?? null;
function toggleFullscreen() {
  const d = document as FsDoc;
  if (fsElement()) (document.exitFullscreen ? document.exitFullscreen() : d.webkitExitFullscreen?.());
  else {
    const el = document.documentElement as FsEl;
    if (el.requestFullscreen) el.requestFullscreen().catch(() => {});
    else el.webkitRequestFullscreen?.();
  }
}

export default function App() {
  const [[index, dir], setState] = useState<[number, number]>(() => [fromHash(), 0]);
  const [notes, setNotes] = useState(false);
  const [isFs, setIsFs] = useState(false);
  const [active, setActive] = useState(true);
  const [barHover, setBarHover] = useState(false);
  const scale = useScale();
  const reduce = useReducedMotion();
  const idleTimer = useRef<number>();
  const touch = useRef<{ x: number; y: number } | null>(null);

  const go = useCallback((target: number) => {
    setState(([cur]) => {
      const t = clamp(target);
      return t === cur ? [cur, 0] : [t, t > cur ? 1 : -1];
    });
  }, []);
  const next = useCallback(() => setState(([c]) => (c < N - 1 ? [c + 1, 1] : [c, 0])), []);
  const prev = useCallback(() => setState(([c]) => (c > 0 ? [c - 1, -1] : [c, 0])), []);

  // URL ↔ slide
  useEffect(() => {
    const h = `#${index + 1}`;
    if (window.location.hash !== h) history.replaceState(null, '', h);
  }, [index]);
  useEffect(() => {
    const f = () => go(fromHash());
    window.addEventListener('hashchange', f);
    return () => window.removeEventListener('hashchange', f);
  }, [go]);

  // Teclado (incluye presentadores inalámbricos: Re Pág / Av Pág)
  useEffect(() => {
    const f = (e: KeyboardEvent) => {
      if (e.metaKey || e.ctrlKey || e.altKey) return;
      switch (e.key) {
        case 'ArrowRight':
        case 'PageDown':
        case 'ArrowDown':
          e.preventDefault();
          next();
          break;
        case ' ':
          e.preventDefault();
          e.shiftKey ? prev() : next();
          break;
        case 'ArrowLeft':
        case 'PageUp':
        case 'ArrowUp':
          e.preventDefault();
          prev();
          break;
        case 'Home':
          go(0);
          break;
        case 'End':
          go(N - 1);
          break;
        case 'f':
        case 'F':
          toggleFullscreen();
          break;
        case 'n':
        case 'N':
          setNotes((v) => !v);
          break;
      }
    };
    window.addEventListener('keydown', f);
    return () => window.removeEventListener('keydown', f);
  }, [next, prev, go]);

  // Pantalla completa
  useEffect(() => {
    const f = () => setIsFs(!!fsElement());
    document.addEventListener('fullscreenchange', f);
    document.addEventListener('webkitfullscreenchange', f);
    return () => {
      document.removeEventListener('fullscreenchange', f);
      document.removeEventListener('webkitfullscreenchange', f);
    };
  }, []);

  // Controles que se desvanecen tras 2.5 s sin mover el mouse
  const wake = useCallback(() => {
    setActive(true);
    window.clearTimeout(idleTimer.current);
    idleTimer.current = window.setTimeout(() => setActive(false), IDLE_MS);
  }, []);
  useEffect(() => {
    wake();
    window.addEventListener('mousemove', wake);
    window.addEventListener('pointerdown', wake);
    return () => {
      window.removeEventListener('mousemove', wake);
      window.removeEventListener('pointerdown', wake);
      window.clearTimeout(idleTimer.current);
    };
  }, [wake]);

  const showControls = active || barHover;
  const Current = SLIDES[index];
  const dx = reduce ? 0 : 70;

  return (
    <div
      className={`viewport${showControls ? '' : ' idle'}`}
      onTouchStart={(e) => (touch.current = { x: e.touches[0].clientX, y: e.touches[0].clientY })}
      onTouchEnd={(e) => {
        if (!touch.current) return;
        const ddx = e.changedTouches[0].clientX - touch.current.x;
        const ddy = e.changedTouches[0].clientY - touch.current.y;
        touch.current = null;
        if (Math.abs(ddx) > 50 && Math.abs(ddx) > Math.abs(ddy) * 1.3) (ddx < 0 ? next : prev)();
      }}
    >
      <div className="stage" style={{ transform: `translate(-50%, -50%) scale(${scale})` }}>
        <AnimatePresence initial={false} custom={dir}>
          <motion.div
            key={index}
            className="slide"
            custom={dir}
            variants={{
              enter: (d: number) => ({ x: d * dx, opacity: 0 }),
              center: { x: 0, opacity: 1 },
              exit: (d: number) => ({ x: -d * dx, opacity: 0 }),
            }}
            initial="enter"
            animate="center"
            exit="exit"
            transition={{ duration: 0.45, ease: EASE }}
          >
            <Current />
          </motion.div>
        </AnimatePresence>
      </div>

      <button
        className="fs-btn"
        style={{ opacity: showControls ? 1 : 0 }}
        aria-label={isFs ? 'Salir de pantalla completa' : 'Pantalla completa'}
        onClick={(e) => {
          toggleFullscreen();
          e.currentTarget.blur();
        }}
      >
        {isFs ? <IconContract /> : <IconExpand />}
        <span className="fs-tip">{isFs ? 'Salir de pantalla completa' : 'Pantalla completa'}</span>
      </button>

      {notes && (
        <aside className="notes" aria-live="polite">
          <h2>
            <span>Notas del presentador · {slidesMeta[index].nav}</span>
            <span>N para ocultar</span>
          </h2>
          <p>{fmt(slidesMeta[index].notas)}</p>
        </aside>
      )}

      <nav
        className="progress"
        aria-label="Avance de la presentación"
        onMouseEnter={() => setBarHover(true)}
        onMouseLeave={() => setBarHover(false)}
      >
        <div className="progress-track">
          <motion.div
            className="progress-fill"
            initial={false}
            animate={{ scaleX: (index + 1) / N }}
            transition={reduce ? { duration: 0.2 } : { type: 'spring', stiffness: 140, damping: 24 }}
          />
          {barHover &&
            slidesMeta.map((s, i) => (
              <button
                key={i}
                className={`progress-dot${i === index ? ' current' : ''}`}
                style={{ left: `${((i + 0.5) / N) * 100}%` }}
                onClick={(e) => {
                  go(i);
                  e.currentTarget.blur();
                }}
                aria-label={`Ir a ${i + 1}: ${s.nav}`}
              >
                <span className="progress-label">
                  {i + 1} · {s.nav}
                </span>
              </button>
            ))}
        </div>
        <div className="progress-count" style={{ opacity: showControls ? 1 : 0 }}>
          {index + 1} / {N}
        </div>
      </nav>
    </div>
  );
}

function IconExpand() {
  return (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden>
      <path d="M4 9V4h5M20 9V4h-5M4 15v5h5M20 15v5h-5" />
    </svg>
  );
}
function IconContract() {
  return (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden>
      <path d="M9 4v5H4M15 4v5h5M9 20v-5H4M15 20v-5h5" />
    </svg>
  );
}
