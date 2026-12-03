/**
 * TODO el contenido de la presentación vive aquí: textos, cifras y notas.
 * Edita este archivo sin tocar los componentes.
 *
 * Convenciones:
 *  - Escribe los espacios normales; al mostrar, el espacio antes de «%» y entre
 *    cifra y unidad (48 h, 7 días) se vuelve no separable automáticamente.
 *  - Si cambias una cifra, corre `npm test`: valida que todo siga cuadrando.
 */

/** Fecha límite de validación. Mientras esté vacía se muestra «[fecha]» resaltada en violeta. */
export const FECHA_VALIDACION = '9 de diciembre';

export const marca = {
  pieIzquierda: 'TEC360 · Experiencia de Aprendedores',
  pieDerecha: 'VPAF · Aprendizaje para el Futuro',
};

/* ───────────────────────── Slide 1 · Portada ───────────────────────── */

export const portada = {
  nav: 'Portada',
  etiqueta: 'SESIÓN DE ALINEACIÓN · VIVENCIA',
  titulo: 'Estrategia de notificaciones',
  subtitulo: 'De lo que hoy recibe el aprendedor a lo que va a vivir: qué cambia para Vivencia.',
  pie: 'Journeys y Experiencia · VPAF · Noviembre 2026',
  notas:
    'Bienvenida. Objetivo de la sesión (30 min): ver juntos qué cambia para Vivencia entre lo que hoy recibe el aprendedor (As Is) y lo que va a vivir (To Be). Venimos a validar, no a imponer.',
};

/* ───────────────────────── Slide 2 · As Is ───────────────────────── */

export const asIs = {
  nav: 'Lo que vimos',
  etiqueta: '1 · LO QUE VIMOS (AS IS)',
  titulo: 'Revisamos el 100 %: 131 correos',
  /** Datos base de la radiografía (los 4 equipos). */
  base: { total: 131, requierenAjuste: 86, manuales: 111 },
  filaEquipos: {
    titulo: 'Los 4 equipos',
    tarjetas: [
      { valor: 131, sufijo: '', texto: 'correos de Marketing, Comercial, Vivencia y Normatividad' },
      { valor: 66, sufijo: ' %', texto: 'requieren algún ajuste (86 correos)' },
      { valor: 85, sufijo: ' %', texto: 'se envían a mano (111 correos)' },
    ],
  },
  /** Datos base de Vivencia. */
  vivencia: { registrados: 10, manuales: 9, sinDueno: 2 },
  filaVivencia: {
    titulo: 'En Vivencia',
    tarjetas: [
      { prefijo: '', valor: 10, sufijo: '', texto: 'correos registrados' },
      { prefijo: '', valor: 9, sufijo: '', texto: 'se envían a mano' },
      { prefijo: '+', valor: 2, sufijo: '', texto: 'bienvenidas automáticas sin dueño' },
    ],
  },
  callout: {
    texto:
      'Hoy el aprendedor recibe 3 «bienvenidas» antes de empezar: 2 automáticas sin dueño y 1 manual 24 h antes que repite casi todo.',
    sobres: [
      { tipo: 'sinDueno', etiqueta: 'sin dueño' },
      { tipo: 'sinDueno', etiqueta: 'sin dueño' },
      { tipo: 'manual', etiqueta: 'manual · 24 h antes' },
    ] as const,
  },
  notas:
    '≈5 min. Revisamos el 100 % de las comunicaciones de los 4 equipos: 131 correos. 2 de cada 3 requieren algún ajuste y el 85 % sale a mano. En Vivencia, 9 de 10 correos salen a mano. El caso más claro: las 3 bienvenidas. Si da tiempo, mostrar la ficha del Kit de bienvenida en «Ejemplos de correos». No es culpa de nadie: nadie veía el journey completo.',
};

/* ───────────────────────── Slide 3 · To Be ───────────────────────── */

export type DecisionId = 'fusionar' | 'redisenar' | 'automatizar' | 'mantener' | 'crear';

export const toBe = {
  nav: 'Antes → después',
  etiqueta: '2 · ANTES → DESPUÉS (TO BE)',
  titulo: 'De 12 correos a 11 momentos, 2 de ellos nuevos',
  antes: 12,
  despues: 11,
  badge: '+2 nuevos',
  leyenda: 'correos hoy (10 + 2 sin dueño) → momentos en el To Be',
  leyendaAntes: 'correos hoy (10 + 2 sin dueño)',
  leyendaDespues: 'momentos en el To Be',
  decisiones: [
    {
      id: 'fusionar' as DecisionId,
      verbo: 'Fusionar',
      valor: 3,
      texto:
        'Kit de bienvenida 7 días antes (une las 2 bienvenidas sin dueño), un solo correo de reposición y cierre de programa con bloque de ceremonia.',
      nuevo: false,
    },
    {
      id: 'redisenar' as DecisionId,
      verbo: 'Rediseñar',
      valor: 2,
      texto: 'Recordatorio 48 h antes por WhatsApp + correo corto, y alerta temprana de avance académico.',
      nuevo: false,
    },
    {
      id: 'automatizar' as DecisionId,
      verbo: 'Automatizar',
      valor: 2,
      texto: '«Confirma tus datos para tu diploma» y recordatorio de encuesta solo a quien falta.',
      nuevo: false,
    },
    {
      id: 'mantener' as DecisionId,
      verbo: 'Mantener',
      valor: 2,
      texto: 'Encuesta de módulo y estatus final si no acredita.',
      nuevo: false,
    },
    {
      id: 'crear' as DecisionId,
      verbo: 'Crear',
      valor: 2,
      texto: 'Bienvenida a la comunidad de egresados y «Tu siguiente paso», 60 días después de concluir.',
      nuevo: true,
    },
  ],
  sumaEtiqueta: '= 11 momentos',
  reparto: {
    titulo: 'Cómo se reparten los 11 momentos',
    principales: { valor: 7, texto: 'principales: todos los reciben' },
    excepciones: { valor: 4, texto: 'excepciones: solo si ocurre' },
    nuevos: { valor: 2, texto: '2 nuevos para la continuidad' },
  },
  notas:
    '≈12 min. Vivencia gana un rol de anfitrión: asume el Kit de bienvenida (hoy sin dueño), pasa a WhatsApp lo que es recordatorio y suma 2 momentos nuevos de continuidad. Pregunta directa: ¿algo de esto no es viable? Nota: la radiografía marca 0 correos de Vivencia que requieren ajuste, aunque el To Be cambia varios; aclararlo si sale.',
};

/* ───────────────────────── Slide 4 · Línea del tiempo ───────────────────────── */

export type Tipo = 'P' | 'E';

export interface Momento {
  nombre: string;
  disparador: string;
  tipo: Tipo; // P = principal, E = excepción
  nuevo?: boolean;
  /** Decisión de la slide 3 de la que proviene (sirve para validar la consistencia). */
  decision: DecisionId;
  /**
   * Importancia del aviso. Criterio de canales:
   *  alta  → 2 canales (WhatsApp para que lo vea + correo o Cypher para que quede registro);
   *          lo sensible (no acredita) va solo por correo, que es privado y formal.
   *  media → un canal directo (WhatsApp para recordatorios cortos; correo + Cypher para trámites).
   *  baja  → un solo canal, sin saturar (Cypher para lo académico de rutina).
   */
  importancia: 'alta' | 'media' | 'baja';
  /** Por dónde se envía: canales principales (píldora) y canal de apoyo (texto gris). */
  canales: Canales;
}

export interface Canales {
  principal: string[];
  apoyo?: { canal: string; nota?: string };
}

export interface Columna {
  tramo: string;
  /** Texto que acompaña a «Vivencia · …» en el encabezado. Debe empezar con el número de momentos. */
  conteo: string;
  /** Las columnas con grupo se agrupan bajo una llave superior. */
  grupo?: 'propuesta';
  momentos: Momento[];
}

export const lineaDelTiempo = {
  nav: 'Línea del tiempo',
  etiqueta: '3 · TU LÍNEA DEL TIEMPO',
  titulo: 'Dónde viven tus correos',
  grupoPropuesta: 'Vivencia de propuesta de valor',
  columnas: [
    {
      tramo: 'Antes de iniciar',
      conteo: '2',
      grupo: 'propuesta',
      momentos: [
        { nombre: 'Kit de bienvenida', disparador: '7 días antes del inicio', tipo: 'P', decision: 'fusionar', importancia: 'alta',
          canales: { principal: ['Correo', 'WhatsApp'] } },
        {
          nombre: 'Recordatorio con acceso directo',
          disparador: '48 h antes del inicio',
          tipo: 'P',
          decision: 'redisenar',
          importancia: 'media',
          canales: { principal: ['WhatsApp'], apoyo: { canal: 'Correo', nota: 'solo si no tiene WhatsApp' } },
        },
      ],
    },
    {
      tramo: 'Durante el programa',
      conteo: '5',
      grupo: 'propuesta',
      momentos: [
        {
          nombre: 'Confirma tus datos para tu diploma',
          disparador: 'al registrar calificaciones del módulo 1',
          tipo: 'P',
          decision: 'automatizar',
          importancia: 'alta',
          canales: { principal: ['Cypher', 'WhatsApp'] },
        },
        { nombre: 'Encuesta de módulo', disparador: 'al cerrar cada módulo', tipo: 'P', decision: 'mantener', importancia: 'baja',
          canales: { principal: ['Cypher'] } },
        {
          nombre: 'Recordatorio de encuesta',
          disparador: '6 h antes del cierre, solo a quien falta',
          tipo: 'E',
          decision: 'automatizar',
          importancia: 'media',
          canales: { principal: ['WhatsApp'], apoyo: { canal: 'Correo', nota: 'solo si no tiene WhatsApp' } },
        },
        {
          nombre: 'Alerta temprana de avance',
          disparador: '1.ª inasistencia o entrega pendiente',
          tipo: 'E',
          decision: 'redisenar',
          importancia: 'alta',
          canales: { principal: ['WhatsApp', 'Correo'] },
        },
        {
          nombre: 'Un solo correo de reposición',
          disparador: 'al confirmar alta en reposición',
          tipo: 'E',
          decision: 'fusionar',
          importancia: 'media',
          canales: { principal: ['Correo', 'Cypher'] },
        },
      ],
    },
    {
      tramo: 'Cierre',
      conteo: '2',
      grupo: 'propuesta',
      momentos: [
        {
          nombre: 'Cierre de programa con ceremonia',
          disparador: 'al terminar la última sesión',
          tipo: 'P',
          decision: 'fusionar',
          importancia: 'alta',
          canales: { principal: ['Correo', 'WhatsApp'] },
        },
        { nombre: 'Estatus final y opciones', disparador: 'si no acredita', tipo: 'E', decision: 'mantener', importancia: 'alta',
          canales: { principal: ['Correo'] } },
      ],
    },
    {
      tramo: 'Continuidad',
      conteo: '2 nuevos',
      momentos: [
        {
          nombre: 'Bienvenida a la comunidad de egresados',
          disparador: 'después de recibir la insignia',
          tipo: 'P',
          nuevo: true,
          decision: 'crear',
          importancia: 'media',
          canales: { principal: ['Comunidad'], apoyo: { canal: 'WhatsApp', nota: 'opt-in' } },
        },
        {
          nombre: 'Tu siguiente paso',
          disparador: '60 días después de concluir',
          tipo: 'P',
          nuevo: true,
          decision: 'crear',
          importancia: 'baja',
          canales: { principal: ['Correo'] },
        },
      ],
    },
  ] as Columna[],
  leyenda: {
    principal: 'Línea continua: principal, la reciben todos',
    excepcion: 'Línea punteada: excepción, solo si ocurre',
    nuevo: 'Nuevo: momento que hoy no existe',
    canalEjemplo: 'Correo',
    canal: 'canal principal',
    apoyo: '+ canal de apoyo',
  },
  etiquetaNuevo: 'Nuevo',
  notas:
    '≈3 min. Recorre de izquierda a derecha: antes de iniciar, durante el programa, cierre y continuidad. Línea sólida: lo reciben todos; línea punteada: solo si ocurre. Los 2 de continuidad son nuevos. Canales según importancia: lo crítico va por 2 canales (WhatsApp para que lo vea y correo o Cypher para que quede registro), los recordatorios cortos por WhatsApp, lo académico de rutina solo en Cypher y lo sensible (si no acredita) solo por correo.',
};

/* ───────────────────────── Slide 5 · Journey ───────────────────────── */

export interface Etapa {
  nombre: string;
  equipos: string;
  /** Si es de Vivencia, se resalta y muestra el número de momentos. */
  vivencia?: { valor: number; texto: string };
}

export const journey = {
  nav: 'Tu tramo del journey',
  etiqueta: '4 · TU TRAMO DEL JOURNEY',
  titulo: 'Un solo journey, cuatro equipos',
  etapas: [
    { nombre: 'Descubrimiento', equipos: 'Marketing' },
    { nombre: 'Exploración', equipos: 'Comercial' },
    { nombre: 'Definición', equipos: 'Comercial' },
    {
      nombre: 'Vivencia de propuesta de valor',
      equipos: 'Vivencia · Normatividad',
      vivencia: { valor: 9, texto: 'momentos de Vivencia' },
    },
    { nombre: 'Certificación PIDA', equipos: 'Normatividad' },
    { nombre: 'Cierre y reconocimiento', equipos: 'Normatividad' },
    { nombre: 'Continuidad', equipos: 'Vivencia', vivencia: { valor: 2, texto: 'nuevos' } },
  ] as Etapa[],
  subtitulo: 'Lo que necesitamos de Vivencia',
  /** Se numeran en orden (01, 02…). */
  acuerdos: [
    { titulo: 'Confirmar dueños', texto: 'Un responsable por cada envío, sin correos huérfanos.' },
    {
      titulo: 'Fecha de validación',
      /** «{fecha}» se reemplaza por FECHA_VALIDACION (o «[fecha]» si está vacía). */
      texto: 'Respuesta del equipo a más tardar el {fecha}.',
    },
  ],
  notas:
    '≈10 min. Vivencia ocupa las etapas Vivencia de propuesta de valor y Continuidad. Cerrar con los acuerdos y una fecha de validación.',
};

/** Orden de las slides (nombre corto para la barra de avance y notas). */
export const slidesMeta = [portada, asIs, toBe, lineaDelTiempo, journey].map((s) => ({
  nav: s.nav,
  notas: s.notas,
}));
