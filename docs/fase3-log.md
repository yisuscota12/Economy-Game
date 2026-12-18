# Fase 3: log como variable

- Archivo: `src/engine.js` (única declaración, posición 0 de la lista `engine`).
- Cambio: `function log(t,c){…}` → `var log=function(t,c){…};`
- Motivo: cuatro envolturas la reasignan (`ui_v19c.js`, `ui_v19d.js` y otras dos).
- Orden de carga: la primera lectura de nivel superior está en la posición 98 (`ui_v19c.js`). Es seguro.
- TS2630: 319 → 315. Errores totales: 398 → 394.
- Verificación: `node build.js`; `npx vitest run` 2/2; `comprobar_envolturas` con línea base 315; barrido de hojas sin fallos de insertBefore ni errores de página; funciones auxiliares sin fallos; prueba de toque sin errores; `ec21test`, `nat23test`, `bztest`, `cbtest`, `ecotest`, `agtest` idénticos a HEAD (excluidos campos de tiempo).
