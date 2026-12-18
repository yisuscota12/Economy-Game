# Fase 3: shCtx como variable

- Archivo: `src/engine_v21b.js` (única declaración, posición 41 de la lista `engine`).
- Cambio: `function shCtx(n){…}` → `var shCtx=function(n){…};`
- Motivo: cuatro envolturas la reasignan (`engine_v23a.js`, `engine_v24a.js`, `engine_v24c.js` y otra).
- Orden de carga: la primera lectura de nivel superior está en la posición 43 (`engine_v23a.js`). Es seguro.
- TS2630: 315 → 311. Errores totales: 394 → 390.
- Verificación: `node build.js`; `npx vitest run` 2/2; `comprobar_envolturas` con línea base 311; barrido de hojas sin fallos de insertBefore ni errores de página; funciones auxiliares sin fallos; prueba de toque sin errores; `ec21test`, `nat23test`, `bztest`, `cbtest`, `ecotest`, `agtest` idénticos a HEAD (excluidos campos de tiempo).
