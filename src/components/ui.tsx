import { animate, motion, useReducedMotion, type MotionStyle, type Variants } from 'framer-motion';
import { useEffect, useState, type CSSProperties, type ReactNode } from 'react';
import { marca } from '../content';

export const EASE = [0.22, 1, 0.36, 1] as const;

/** Espacio no separable antes de «%» y entre cifra y unidad (48 h, 7 días, 30 min). */
export function fmt(s: string): string {
  return s.replace(/(\d) (?=%|h\b|días\b|min\b)/g, '$1 ');
}

/** Contenedor que escalona la entrada de sus hijos <Item>. */
export function Stagger({
  children,
  className,
  style,
  delay = 0.1,
}: {
  children: ReactNode;
  className?: string;
  style?: CSSProperties;
  delay?: number;
}) {
  const v: Variants = { hidden: {}, show: { transition: { staggerChildren: 0.07, delayChildren: delay } } };
  return (
    <motion.div className={className} style={style as MotionStyle} variants={v} initial="hidden" animate="show">
      {children}
    </motion.div>
  );
}

export function useItemVariants(): Variants {
  const reduce = useReducedMotion();
  return {
    hidden: { opacity: 0, y: reduce ? 0 : 18 },
    show: { opacity: 1, y: 0, transition: { duration: reduce ? 0.3 : 0.5, ease: EASE } },
  };
}

export function Item({
  children,
  className,
  style,
}: {
  children?: ReactNode;
  className?: string;
  style?: CSSProperties;
}) {
  const variants = useItemVariants();
  return (
    <motion.div className={className} style={style as MotionStyle} variants={variants}>
      {children}
    </motion.div>
  );
}

/** Cifra con count-up. Con prefers-reduced-motion muestra el valor final directamente. */
export function CountUp({ to, delay = 0.35, duration = 1.1 }: { to: number; delay?: number; duration?: number }) {
  const reduce = useReducedMotion();
  const [v, setV] = useState(reduce ? to : 0);
  useEffect(() => {
    if (reduce) {
      setV(to);
      return;
    }
    const c = animate(0, to, { duration, delay, ease: [0.16, 1, 0.3, 1], onUpdate: (x) => setV(Math.round(x)) });
    return () => c.stop();
  }, [to, delay, duration, reduce]);
  return <span className="num">{v}</span>;
}

export function Header({ etiqueta, titulo }: { etiqueta: string; titulo: string }) {
  return (
    <>
      <Item className="eyebrow">{etiqueta}</Item>
      <Item className="title">{fmt(titulo)}</Item>
    </>
  );
}

export function Chrome() {
  return (
    <>
      <div className="stripe" />
      <div className="footer">
        <span>{marca.pieIzquierda}</span>
        <span>{marca.pieDerecha}</span>
      </div>
    </>
  );
}

export function BadgeNuevo({ children = 'Nuevo' }: { children?: ReactNode }) {
  return <span className="badge-nuevo">{children}</span>;
}

/** Arco de marca cian → turquesa para portada y cierre. */
export function BrandArc({ style, opacity = 1, id }: { style?: CSSProperties; opacity?: number; id: string }) {
  return (
    <svg width="900" height="900" viewBox="0 0 900 900" style={{ position: 'absolute', pointerEvents: 'none', opacity, ...style }} aria-hidden>
      <defs>
        <linearGradient id={id} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#00A9CE" />
          <stop offset="1" stopColor="#1DD2DD" />
        </linearGradient>
      </defs>
      <circle cx="900" cy="900" r="620" fill="none" stroke={`url(#${id})`} strokeWidth="110" opacity="0.9" />
      <circle cx="900" cy="900" r="470" fill="none" stroke={`url(#${id})`} strokeWidth="3" opacity="0.6" />
    </svg>
  );
}
