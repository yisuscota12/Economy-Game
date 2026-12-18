# Fase 3: ecoBonus como variable

- Archivo: `src/engine_v09.js` (única declaración).
- Cambio: `function ecoBonus(n){…}` → `var ecoBonus=function(n){…};`
- Motivo: cuatro envolturas la reasignan (`engine_v13.js`, `engine_v14.js`, `engine_v15b.js`, `engine_v26c.js`).
- Orden de carga: la declaración está en la posición 7 de la lista `engine`; la primera lectura de nivel superior está en la posición 13 (`engine_v13.js`). Es seguro.
- TS2630: 327 → 323. Errores totales: 406 → 402.
- Verificación: `node build.js` (imperio.html 14387 KB); `npx vitest run` 2/2; `comprobar_envolturas` OK con línea base 323; barrido de 49 hojas sin fallos de insertBefore ni errores de página; comprobación de funciones auxiliares sin fallos; prueba de toque sin errores; `ec21test`, `nat23test`, `bztest`, `ecotest`, `agtest` idénticos a HEAD (`cbtest` solo difiere en campos de tiempo `ms`).
