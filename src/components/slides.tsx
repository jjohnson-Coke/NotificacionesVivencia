import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import { Fragment, useEffect, useState, type CSSProperties } from 'react';
import { FECHA_VALIDACION, asIs, journey, lineaDelTiempo, portada, toBe, type Momento } from '../content';
import { BadgeNuevo, BrandArc, Chrome, CountUp, EASE, Header, Item, Stagger, fmt } from './ui';

/* ═════════════════════════ Slide 1 · Portada ═════════════════════════ */

export function Slide1() {
  return (
    <div className="slide dark">
      <BrandArc id="arc-portada" style={{ right: 0, bottom: 0 }} opacity={0.42} />
      <Stagger
        className="slide-inner"
        style={{ justifyContent: 'center', paddingLeft: 160, paddingRight: 560 }}
        delay={0.15}
      >
        <Item
          style={{ fontSize: 22, fontWeight: 700, letterSpacing: '0.16em', color: 'var(--turquesa)', display: 'flex', alignItems: 'center', gap: 16 }}
        >
          <span style={{ width: 36, height: 4, borderRadius: 2, background: 'linear-gradient(90deg,#00A9CE,#1DD2DD)' }} />
          {portada.etiqueta}
        </Item>
        <Item style={{ fontSize: 132, fontWeight: 800, lineHeight: 1, letterSpacing: '-0.035em', marginTop: 34 }}>
          {portada.titulo}
        </Item>
        <Item style={{ fontSize: 38, fontWeight: 400, lineHeight: 1.35, color: 'var(--navy-texto-suave)', marginTop: 40, maxWidth: 1080 }}>
          {portada.subtitulo}
        </Item>
      </Stagger>
      <div style={{ position: 'absolute', left: 160, bottom: 72, fontSize: 22, fontWeight: 500, color: 'var(--navy-texto-suave)' }}>
        {portada.pie}
      </div>
    </div>
  );
}

/* ═════════════════════════ Slide 2 · As Is ═════════════════════════ */

const rowLabel: CSSProperties = { fontSize: 22, fontWeight: 700, marginBottom: 14 };

export function Slide2() {
  return (
    <div className="slide light">
      <Chrome />
      <Stagger className="slide-inner">
        <Header etiqueta={asIs.etiqueta} titulo={asIs.titulo} />

        <div style={{ marginTop: 48 }}>
          <Item style={{ ...rowLabel, color: 'var(--gris)' }}>{asIs.filaEquipos.titulo}</Item>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: 24 }}>
            {asIs.filaEquipos.tarjetas.map((t, i) => (
              <Item key={i} className="card" style={{ padding: '24px 34px 26px' }}>
                <div style={{ fontSize: 80, fontWeight: 800, lineHeight: 1, letterSpacing: '-0.03em' }}>
                  <CountUp to={t.valor} />
                  {t.sufijo && <span style={{ fontSize: 52 }}>{fmt(t.sufijo)}</span>}
                </div>
                <div style={{ fontSize: 22, fontWeight: 500, color: 'var(--gris)', marginTop: 12, lineHeight: 1.35 }}>{t.texto}</div>
              </Item>
            ))}
          </div>
        </div>

        <Item
          style={{
            marginTop: 36,
            background: 'var(--navy)',
            borderRadius: 22,
            padding: '22px 34px 26px',
            color: '#fff',
            position: 'relative',
            overflow: 'hidden',
          }}
        >
          <div style={{ position: 'absolute', left: 0, top: 0, bottom: 0, width: 8, background: 'linear-gradient(180deg,#00A9CE,#1DD2DD)' }} />
          <div style={{ ...rowLabel, color: 'var(--turquesa)' }}>{asIs.filaVivencia.titulo}</div>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: 24 }}>
            {asIs.filaVivencia.tarjetas.map((t, i) => (
              <div key={i} style={{ borderLeft: i ? '1.5px solid rgba(255,255,255,0.14)' : 'none', paddingLeft: i ? 34 : 0 }}>
                <div style={{ fontSize: 80, fontWeight: 800, lineHeight: 1, color: 'var(--cian)', letterSpacing: '-0.03em' }}>
                  {t.prefijo}
                  <CountUp to={t.valor} delay={0.6} />
                </div>
                <div style={{ fontSize: 22, fontWeight: 500, marginTop: 10, color: '#fff' }}>{t.texto}</div>
              </div>
            ))}
          </div>
        </Item>

        <Item className="card" style={{ marginTop: 36, padding: '26px 34px', display: 'flex', alignItems: 'center', gap: 48 }}>
          <div style={{ display: 'flex', gap: 22, alignItems: 'flex-start', flexShrink: 0 }}>
            {asIs.callout.sobres.map((s, i) => (
              <div key={i} style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 8, width: s.tipo === 'manual' ? 200 : 110 }}>
                <Envelope manual={s.tipo === 'manual'} />
                <span style={{ fontSize: 18, fontWeight: s.tipo === 'manual' ? 700 : 500, color: s.tipo === 'manual' ? 'var(--navy)' : 'var(--gris)', whiteSpace: 'nowrap' }}>
                  {fmt(s.etiqueta)}
                </span>
              </div>
            ))}
          </div>
          <div style={{ fontSize: 27, fontWeight: 600, lineHeight: 1.4 }}>{fmt(asIs.callout.texto)}</div>
        </Item>
      </Stagger>
    </div>
  );
}

function Envelope({ manual }: { manual: boolean }) {
  const fill = manual ? '#00A9CE' : '#E9EEF5';
  const stroke = manual ? '#00A9CE' : '#9AA5B8';
  const flap = manual ? '#FFFFFF' : '#9AA5B8';
  return (
    <svg width="76" height="54" viewBox="0 0 76 54" aria-hidden>
      <rect x="1.5" y="1.5" width="73" height="51" rx="7" fill={fill} stroke={stroke} strokeWidth="2.5" />
      <path d="M5 7 L38 31 L71 7" fill="none" stroke={flap} strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

/* ═════════════════════════ Slide 3 · To Be ═════════════════════════ */

function TwelveToEleven() {
  const reduce = useReducedMotion();
  const [phase, setPhase] = useState(0);
  useEffect(() => {
    const t1 = window.setTimeout(() => setPhase(1), reduce ? 400 : 1100);
    const t2 = window.setTimeout(() => setPhase(2), reduce ? 700 : 1750);
    return () => {
      window.clearTimeout(t1);
      window.clearTimeout(t2);
    };
  }, [reduce]);
  const n = phase === 0 ? toBe.antes : toBe.despues;
  const off = reduce ? 0 : 90;
  return (
    <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'flex-start' }}>
      <div style={{ position: 'relative', height: 250, width: '100%', overflow: 'hidden' }}>
        <AnimatePresence initial={false}>
          <motion.div
            key={n}
            className="num"
            initial={{ y: off, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            exit={{ y: -off, opacity: 0 }}
            transition={{ duration: 0.6, ease: EASE }}
            style={{ position: 'absolute', left: -8, top: 0, fontSize: 250, fontWeight: 800, lineHeight: 1, letterSpacing: '-0.01em', color: '#fff' }}
          >
            {n}
          </motion.div>
        </AnimatePresence>
      </div>
      <div style={{ height: 44, marginTop: 6 }}>
        <AnimatePresence>
          {phase === 2 && (
            <motion.div
              initial={{ opacity: 0, scale: reduce ? 1 : 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.4, ease: EASE }}
              style={{ transformOrigin: 'left center' }}
            >
              <BadgeNuevo>
                <span style={{ fontSize: 22 }}>{toBe.badge}</span>
              </BadgeNuevo>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
}

export function Slide3() {
  const r = toBe.reparto;
  const total = r.principales.valor + r.excepciones.valor;
  const nuevoStart = r.principales.valor - r.nuevos.valor; // los nuevos son los últimos de los principales
  const gap = 6;
  return (
    <div className="slide light">
      <Chrome />
      <Stagger className="slide-inner">
        <Header etiqueta={toBe.etiqueta} titulo={toBe.titulo} />

        <div style={{ display: 'grid', gridTemplateColumns: '500px 1fr', gap: 56, marginTop: 36, flex: 1, minHeight: 0 }}>
          <Item
            style={{ background: 'var(--navy)', borderRadius: 24, padding: '34px 40px', color: '#fff', display: 'flex', flexDirection: 'column', justifyContent: 'center' }}
          >
            <TwelveToEleven />
            <div style={{ fontSize: 24, lineHeight: 1.45, color: 'var(--navy-texto-suave)', marginTop: 22 }}>
              <span>{toBe.leyendaAntes}</span>
              <span style={{ color: 'var(--turquesa)', fontWeight: 700 }}> → </span>
              <span style={{ color: '#fff', fontWeight: 700 }}>{toBe.leyendaDespues}</span>
            </div>
          </Item>

          <Item className="card" style={{ padding: '10px 36px 14px', display: 'flex', flexDirection: 'column', justifyContent: 'center' }}>
            {toBe.decisiones.map((d, i) => (
              <div
                key={d.id}
                style={{
                  display: 'grid',
                  gridTemplateColumns: '64px 220px 1fr',
                  alignItems: 'center',
                  gap: 20,
                  padding: '16px 0',
                  borderTop: i ? '1.5px solid var(--borde)' : 'none',
                }}
              >
                <div style={{ fontSize: 54, fontWeight: 800, lineHeight: 1, textAlign: 'right' }}>
                  <CountUp to={d.valor} delay={0.5 + i * 0.08} duration={0.8} />
                </div>
                <div style={{ fontSize: 27, fontWeight: 800, display: 'flex', alignItems: 'center', gap: 12 }}>
                  {d.verbo}
                  {d.nuevo && <BadgeNuevo>{lineaDelTiempo.etiquetaNuevo}</BadgeNuevo>}
                </div>
                <div style={{ fontSize: 21, lineHeight: 1.38, color: 'var(--gris)' }}>{fmt(d.texto)}</div>
              </div>
            ))}
            <div style={{ display: 'flex', alignItems: 'center', gap: 20, borderTop: '2.5px solid var(--navy)', paddingTop: 10, marginTop: 2 }}>
              <div style={{ fontSize: 26, fontWeight: 800 }}>{toBe.sumaEtiqueta}</div>
            </div>
          </Item>
        </div>

        {/* Franja: reparto de los 11 momentos */}
        <Item style={{ display: 'grid', gridTemplateColumns: '500px 1fr', gap: 56, marginTop: 28, alignItems: 'end' }}>
          <div style={{ fontSize: 24, fontWeight: 700, lineHeight: 1.3, paddingBottom: 46 }}>{r.titulo}</div>
          <div>
            {/* Llave sobre 2 de los 7 principales */}
            <div style={{ position: 'relative', height: 50 }}>
              <div
                style={{
                  position: 'absolute',
                  bottom: 0,
                  left: `calc(${(nuevoStart / total) * 100}% + ${gap / 2}px)`,
                  width: `calc(${(r.nuevos.valor / total) * 100}% - ${gap}px)`,
                }}
              >
                <div style={{ position: 'absolute', bottom: 18, left: '50%', transform: 'translateX(-50%)', whiteSpace: 'nowrap', fontSize: 19, fontWeight: 700, display: 'flex', alignItems: 'center', gap: 8 }}>
                  <span style={{ width: 10, height: 10, borderRadius: '50%', background: 'var(--turquesa)' }} />
                  {r.nuevos.texto}
                </div>
                <div style={{ height: 12, borderTop: '3px solid var(--turquesa)', borderLeft: '3px solid var(--turquesa)', borderRight: '3px solid var(--turquesa)', borderRadius: '6px 6px 0 0' }} />
              </div>
            </div>
            <div style={{ display: 'flex', gap, height: 46, marginTop: 4 }}>
              {Array.from({ length: total }, (_, i) => {
                const principal = i < r.principales.valor;
                return (
                  <div
                    key={i}
                    style={{
                      flex: 1,
                      borderRadius: 8,
                      background: principal ? 'var(--cian)' : 'var(--violeta-bg)',
                      border: principal ? 'none' : '3px dashed var(--violeta)',
                    }}
                  />
                );
              })}
            </div>
            <div style={{ display: 'flex', gap, marginTop: 12, fontSize: 21 }}>
              <div style={{ flex: r.principales.valor }}>
                <b className="num" style={{ fontSize: 24 }}>{r.principales.valor}</b> {r.principales.texto}
              </div>
              <div style={{ flex: r.excepciones.valor }}>
                <b className="num" style={{ fontSize: 24 }}>{r.excepciones.valor}</b> {r.excepciones.texto}
              </div>
            </div>
          </div>
        </Item>
      </Stagger>
    </div>
  );
}

/* ═════════════════════════ Slide 4 · Línea del tiempo ═════════════════════════ */

const LINE_W = 5;
const dashed = `repeating-linear-gradient(180deg, var(--violeta) 0 9px, transparent 9px 16px)`;

function MomentRow({ m, delay }: { m: Momento; delay: number }) {
  const reduce = useReducedMotion();
  const principal = m.tipo === 'P';
  return (
    <div style={{ display: 'flex', gap: 18, alignItems: 'stretch' }}>
      <motion.div
        aria-hidden
        initial={reduce ? { opacity: 0 } : { clipPath: 'inset(0 0 100% 0)' }}
        animate={reduce ? { opacity: 1 } : { clipPath: 'inset(0 0 0% 0)' }}
        transition={{ duration: reduce ? 0.3 : 0.45, delay, ease: 'easeOut' }}
        style={{ width: LINE_W, flexShrink: 0, borderRadius: 3, background: principal ? 'var(--cian)' : dashed }}
      />
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.35, delay: delay + 0.1 }}
        style={{ padding: '2px 0 4px' }}
      >
        <div style={{ fontSize: 22, fontWeight: principal ? 700 : 400, lineHeight: 1.25 }}>
          {m.nombre}
          {m.nuevo && (
            <>
              {' '}
              <BadgeNuevo>{lineaDelTiempo.etiquetaNuevo}</BadgeNuevo>
            </>
          )}
        </div>
        <div style={{ fontSize: 19, color: 'var(--gris)', lineHeight: 1.35, marginTop: 3 }}>{fmt(m.disparador)}</div>
        <div style={{ display: 'flex', flexWrap: 'wrap', alignItems: 'center', gap: '6px 8px', marginTop: 6 }}>
          <CanalPill canales={m.canales.principal} />
          {m.canales.apoyo && (
            <span style={{ fontSize: 18, color: 'var(--gris)' }}>
              + {m.canales.apoyo.canal}
              {m.canales.apoyo.nota ? ` (${m.canales.apoyo.nota})` : ''}
            </span>
          )}
        </div>
      </motion.div>
    </div>
  );
}

export function Slide4() {
  const cols = lineaDelTiempo.columnas;
  const groupCount = cols.filter((c) => c.grupo === 'propuesta').length;
  const template = cols.map((c) => (c.momentos.length > 3 ? '1.45fr' : '1fr')).join(' ');
  let order = 0;
  return (
    <div className="slide light">
      <Chrome />
      <Stagger className="slide-inner">
        <Header etiqueta={lineaDelTiempo.etiqueta} titulo={lineaDelTiempo.titulo} />

        <div style={{ display: 'grid', gridTemplateColumns: template, columnGap: 36, marginTop: 16, flex: 1, minHeight: 0, gridTemplateRows: 'auto auto 1fr' }}>
          {/* Llave «Vivencia de propuesta de valor» */}
          <Item style={{ gridColumn: `1 / span ${groupCount}`, position: 'relative', height: 50 }}>
            <div style={{ fontSize: 21, fontWeight: 700, color: 'var(--navy)', textAlign: 'center', letterSpacing: '0.01em' }}>
              {lineaDelTiempo.grupoPropuesta}
            </div>
            <svg width="100%" height="22" viewBox="0 0 100 22" preserveAspectRatio="none" style={{ position: 'absolute', left: 0, bottom: 0 }} aria-hidden>
              <path d="M0.3 21 V8 H100 M99.7 21 V8" fill="none" stroke="#7880CC" strokeWidth="2.5" vectorEffect="non-scaling-stroke" />
              <path d="M50 8 V1" fill="none" stroke="#7880CC" strokeWidth="2.5" vectorEffect="non-scaling-stroke" />
            </svg>
          </Item>
          <div style={{ gridColumn: `${groupCount + 1} / -1` }} />

          {cols.map((c, ci) => (
            <Item key={`h${ci}`} style={{ gridRow: 2, padding: '12px 0 12px', borderBottom: '2px solid var(--borde)', marginBottom: 16 }}>
              <div style={{ fontSize: 26, fontWeight: 800 }}>{c.tramo}</div>
              <div style={{ fontSize: 20, fontWeight: 600, color: 'var(--gris)', marginTop: 4 }}>Vivencia · {c.conteo}</div>
            </Item>
          ))}

          {cols.map((c, ci) => (
            <div key={`c${ci}`} style={{ gridRow: 3, display: 'flex', flexDirection: 'column', gap: 12 }}>
              {c.momentos.map((m, mi) => {
                const delay = 0.45 + order++ * 0.11;
                return <MomentRow key={mi} m={m} delay={delay} />;
              })}
            </div>
          ))}
        </div>

        <Item style={{ display: 'flex', justifyContent: 'space-between', gap: 24, fontSize: 18, color: 'var(--navy)', alignItems: 'center', whiteSpace: 'nowrap', paddingTop: 16, borderTop: '1.5px solid var(--borde)' }}>
          <LegendItem line={<span style={{ width: 34, height: LINE_W, borderRadius: 3, background: 'var(--cian)' }} />} text={lineaDelTiempo.leyenda.principal} />
          <LegendItem
            line={<span style={{ width: 34, height: LINE_W, background: 'repeating-linear-gradient(90deg, var(--violeta) 0 8px, transparent 8px 13px)' }} />}
            text={lineaDelTiempo.leyenda.excepcion}
          />
          <LegendItem line={<BadgeNuevo>{lineaDelTiempo.etiquetaNuevo}</BadgeNuevo>} text={lineaDelTiempo.leyenda.nuevo.replace(/^Nuevo:\s*/, '')} />
          <span style={{ display: 'inline-flex', alignItems: 'center', gap: 10 }}>
            <CanalPill canales={[lineaDelTiempo.leyenda.canalEjemplo]} />
            <span>{lineaDelTiempo.leyenda.canal}</span>
            <span style={{ color: 'var(--gris)' }}>{lineaDelTiempo.leyenda.apoyo}</span>
          </span>
        </Item>
      </Stagger>
    </div>
  );
}

/** Píldora única de canales: «Correo + WhatsApp»; el tramo de Cypher va sombreado en menta. */
function CanalPill({ canales }: { canales: string[] }) {
  const esPortal = (c: string) => c.toLowerCase().startsWith('cypher');
  const soloPortal = canales.every(esPortal);
  return (
    <span className={`pill-canal${soloPortal ? ' solo-portal' : ''}`}>
      {canales.map((c, i) => (
        <Fragment key={c}>
          {i > 0 && <span>{'\u00a0+\u00a0'}</span>}
          <span className={esPortal(c) ? 'seg-portal' : undefined}>{c}</span>
        </Fragment>
      ))}
    </span>
  );
}

function LegendItem({ line, text }: { line: React.ReactNode; text: string }) {
  const [head, ...rest] = text.split(':');
  return (
    <span style={{ display: 'inline-flex', alignItems: 'center', gap: 12 }}>
      {line}
      <span>
        {rest.length ? (
          <>
            <b>{head}:</b>
            {rest.join(':')}
          </>
        ) : (
          text
        )}
      </span>
    </span>
  );
}

/* ═════════════════════════ Slide 5 · Journey ═════════════════════════ */

const NOTCH = 30;

export function Slide5() {
  const n = journey.etapas.length;
  return (
    <div className="slide light">
      <Chrome />
      <BrandArc id="arc-cierre" style={{ right: 0, bottom: 0 }} opacity={0.16} />
      <Stagger className="slide-inner">
        <Header etiqueta={journey.etiqueta} titulo={journey.titulo} />

        <div style={{ display: 'flex', marginTop: 44, height: 236 }}>
          {journey.etapas.map((e, i) => {
            const viv = !!e.vivencia;
            const first = i === 0;
            const last = i === n - 1;
            const clip = `polygon(0 0, calc(100% - ${last ? 0 : NOTCH}px) 0, 100% 50%, calc(100% - ${last ? 0 : NOTCH}px) 100%, 0 100%, ${first ? 0 : NOTCH}px 50%)`;
            return (
              <Item
                key={i}
                style={{
                  flex: viv ? 1.45 : 1,
                  marginLeft: first ? 0 : -NOTCH + 8,
                  clipPath: clip,
                  background: viv ? 'var(--navy)' : '#E4EAF3',
                  color: viv ? '#fff' : 'var(--navy)',
                  padding: `0 ${last ? 26 : NOTCH + 14}px 0 ${first ? 28 : NOTCH + 18}px`,
                  display: 'flex',
                  flexDirection: 'column',
                  justifyContent: 'center',
                  borderRadius: first ? '16px 0 0 16px' : last ? '0 16px 16px 0' : 0,
                }}
              >
                <div style={{ fontSize: 22, fontWeight: viv ? 800 : 700, lineHeight: 1.22, color: viv ? '#fff' : 'var(--gris)' }}>{e.nombre}</div>
                <div style={{ fontSize: 18, fontWeight: 500, marginTop: 6, color: viv ? 'var(--navy-texto-suave)' : 'var(--gris)' }}>{e.equipos}</div>
                {e.vivencia && (
                  <div style={{ marginTop: 10, display: 'flex', alignItems: 'baseline', gap: 8 }}>
                    <span style={{ fontSize: 40, fontWeight: 800, color: 'var(--cian)', lineHeight: 1 }}>
                      <CountUp to={e.vivencia.valor} delay={0.6} />
                    </span>
                    <span style={{ fontSize: 18, fontWeight: 600, color: 'var(--turquesa)' }}>{e.vivencia.texto}</span>
                  </div>
                )}
              </Item>
            );
          })}
        </div>

        <Item style={{ fontSize: 30, fontWeight: 800, marginTop: 56 }}>{journey.subtitulo}</Item>
        <div style={{ display: 'grid', gridTemplateColumns: `repeat(${journey.acuerdos.length}, 1fr)`, gap: 24, marginTop: 22 }}>
          {journey.acuerdos.map((a, i) => (
            <Item key={i} className="card" style={{ padding: '26px 28px 28px', position: 'relative', overflow: 'hidden' }}>
              <div style={{ position: 'absolute', top: 0, left: 0, right: 0, height: 5, background: 'var(--grad-cv)' }} />
              <div className="num" style={{ fontSize: 40, fontWeight: 800, lineHeight: 1, letterSpacing: '-0.02em' }}>
                {String(i + 1).padStart(2, '0')}
              </div>
              <div style={{ fontSize: 25, fontWeight: 800, marginTop: 14 }}>{a.titulo}</div>
              <div style={{ fontSize: 21, color: 'var(--gris)', lineHeight: 1.4, marginTop: 8 }}>
                <WithFecha text={a.texto} />
              </div>
            </Item>
          ))}
        </div>
      </Stagger>
    </div>
  );
}

function WithFecha({ text }: { text: string }) {
  const parts = text.split('{fecha}');
  if (parts.length === 1) return <>{text}</>;
  const definida = FECHA_VALIDACION.trim() !== '';
  return (
    <>
      {parts.map((p, i) => (
        <Fragment key={i}>
          {p}
          {i < parts.length - 1 &&
            (definida ? (
              <b style={{ color: 'var(--navy)' }}>{FECHA_VALIDACION}</b>
            ) : (
              <span
                style={{
                  background: 'var(--violeta-bg)',
                  border: '2px solid var(--violeta)',
                  color: 'var(--navy)',
                  fontWeight: 700,
                  padding: '0 8px',
                  borderRadius: 6,
                  whiteSpace: 'nowrap',
                }}
              >
                [fecha]
              </span>
            ))}
        </Fragment>
      ))}
    </>
  );
}
