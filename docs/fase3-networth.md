# Fase 3: netWorth como variable

- Archivo: `src/engine.js` (única declaración, posición 0 de la lista `engine`).
- Cambio: `function netWorth(p){…}` → `var netWorth=function(p){…};`
- Motivo: cuatro envolturas la reasignan (`engine_v13.js`, `engine_v14.js`, `engine_v15.js`, `engine_v15b.js`).
- Orden de carga: la primera lectura de nivel superior está en la posición 13 (`engine_v13.js`). Las referencias en `engine_v04.js` están dentro de funciones flecha que no se ejecutan al cargar. Es seguro.
- TS2630: 323 → 319. Errores totales: 402 → 398.
- Verificación: `node build.js`; `npx vitest run` 2/2; `comprobar_envolturas` con línea base 319; barrido de hojas sin fallos de insertBefore ni errores de página; funciones auxiliares sin fallos; prueba de toque sin errores; `ec21test`, `nat23test`, `bztest`, `cbtest`, `ecotest`, `agtest` idénticos a HEAD (excluidos campos de tiempo).
