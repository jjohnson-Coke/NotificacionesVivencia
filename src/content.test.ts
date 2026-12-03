import { describe, expect, it } from 'vitest';
import { asIs, journey, lineaDelTiempo, toBe } from './content';

const columnas = lineaDelTiempo.columnas;
const momentos = columnas.flatMap((c) => c.momentos);
const leadingInt = (s: string) => parseInt(s, 10);

describe('Línea del tiempo (slide 4)', () => {
  it('2 + 5 + 2 + 2 = 11 momentos', () => {
    expect(columnas.map((c) => c.momentos.length)).toEqual([2, 5, 2, 2]);
    expect(momentos.length).toBe(11);
    expect(momentos.length).toBe(toBe.despues);
  });

  it('principales = 7, excepciones = 4, nuevos = 2 dentro de los principales', () => {
    const p = momentos.filter((m) => m.tipo === 'P');
    const e = momentos.filter((m) => m.tipo === 'E');
    const n = momentos.filter((m) => m.nuevo);
    expect(p.length).toBe(7);
    expect(e.length).toBe(4);
    expect(p.length + e.length).toBe(11);
    expect(n.length).toBe(2);
    expect(n.every((m) => m.tipo === 'P')).toBe(true);
    // Coinciden con la franja de la slide 3
    expect(toBe.reparto.principales.valor).toBe(p.length);
    expect(toBe.reparto.excepciones.valor).toBe(e.length);
    expect(toBe.reparto.nuevos.valor).toBe(n.length);
  });

  it('«Vivencia · N» de cada columna coincide con su número real de momentos', () => {
    for (const c of columnas) expect(leadingInt(c.conteo)).toBe(c.momentos.length);
  });

  it('los 3 tramos de Vivencia de propuesta de valor suman 9 (dato de la slide 5)', () => {
    const tramos = columnas.filter((c) => c.grupo === 'propuesta');
    expect(tramos.length).toBe(3);
    const suma = tramos.reduce((a, c) => a + c.momentos.length, 0);
    expect(suma).toBe(9);
    const etapa = journey.etapas.find((e) => e.nombre === lineaDelTiempo.grupoPropuesta);
    expect(etapa?.vivencia?.valor).toBe(suma);
    const continuidad = journey.etapas.find((e) => e.nombre === 'Continuidad');
    expect(continuidad?.vivencia?.valor).toBe(columnas[3].momentos.length);
  });
});

describe('Decisiones (slide 3)', () => {
  it('3 + 2 + 2 + 2 + 2 = 11', () => {
    expect(toBe.decisiones.map((d) => d.valor)).toEqual([3, 2, 2, 2, 2]);
    expect(toBe.decisiones.reduce((a, d) => a + d.valor, 0)).toBe(11);
  });

  it('cada decisión agrupa exactamente sus momentos de la línea del tiempo', () => {
    for (const d of toBe.decisiones) {
      expect(momentos.filter((m) => m.decision === d.id).length).toBe(d.valor);
    }
  });

  it('«Crear» son los 2 momentos nuevos', () => {
    expect(momentos.filter((m) => m.decision === 'crear').every((m) => m.nuevo)).toBe(true);
  });
});

describe('As Is', () => {
  it('Vivencia: 10 correos + 2 sin dueño = 12; 9 de 10 se envían a mano', () => {
    const v = asIs.vivencia;
    expect(v.registrados + v.sinDueno).toBe(12);
    expect(toBe.antes).toBe(v.registrados + v.sinDueno);
    expect(v.manuales).toBe(9);
    expect(v.manuales).toBeLessThanOrEqual(v.registrados);
    expect(asIs.filaVivencia.tarjetas.map((t) => t.valor)).toEqual([v.registrados, v.manuales, v.sinDueno]);
  });

  it('86/131 ≈ 66 % y 111/131 ≈ 85 %', () => {
    const { total, requierenAjuste, manuales } = asIs.base;
    expect(Math.round((requierenAjuste / total) * 100)).toBe(66);
    expect(Math.round((manuales / total) * 100)).toBe(85);
    const [t0, t1, t2] = asIs.filaEquipos.tarjetas;
    expect(t0.valor).toBe(total);
    expect(t1.valor).toBe(Math.round((requierenAjuste / total) * 100));
    expect(t2.valor).toBe(Math.round((manuales / total) * 100));
    expect(t1.texto).toContain(`(${requierenAjuste} correos)`);
    expect(t2.texto).toContain(`(${manuales} correos)`);
  });
});

describe('Canales (slide 4)', () => {
  it('cada momento dice por dónde se envía', () => {
    for (const m of momentos) expect(m.canales.principal.length).toBeGreaterThan(0);
  });

  it('solo canales que existen (sin «Invitación»)', () => {
    const validos = ['Correo', 'WhatsApp', 'Cypher', 'Comunidad'];
    for (const m of momentos) {
      for (const c of m.canales.principal) expect(validos).toContain(c);
      if (m.canales.apoyo) expect(validos).toContain(m.canales.apoyo.canal);
    }
  });

  it('lo de importancia baja va por un solo canal', () => {
    for (const m of momentos.filter((x) => x.importancia === 'baja')) expect(m.canales.principal.length).toBe(1);
  });
});
