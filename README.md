# Radiografía de correos · Sesión de alineación con Vivencia

Presentación web (Vite + React + TypeScript + Framer Motion).

- Editar textos, cifras y notas: `src/content.ts` (la fecha de validación es `FECHA_VALIDACION`).
- Local: `npm install` y luego `npm run dev`.
- Pruebas de consistencia de cifras: `npm test`.
- HTML único para compartir: `npm run build` → `dist/index.html` (se abre con doble clic, sin internet).

Controles: → ← Espacio Re Pág / Av Pág · swipe · F pantalla completa · N notas · Inicio / Fin.
El número de slide queda en la URL (`#3`).

## Deploy en Cloudflare

El proyecto está configurado como **Cloudflare Worker con assets estáticos** (`wrangler.jsonc`), que sirve `dist/`.

### Opción A · Conectar el repo (recomendada, deploy automático en cada push)
1. Cloudflare → **Workers & Pages** → **Create** → **Import a repository** → elegir `NotificacionesVivencia`.
2. Configuración de build:
   - Build command: `npm run build`
   - Deploy command: `npx wrangler deploy`
   - Rama de producción: `main`
3. Guardar y desplegar. Queda en `https://notificaciones-vivencia.<tu-subdominio>.workers.dev`.

### Opción B · Desde tu computadora
```bash
npm install
npx wrangler login
npm run deploy
```

### Si prefieres Cloudflare Pages
Build command `npm run build`, output directory `dist`, variable `NODE_VERSION=22`.
