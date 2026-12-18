# Fase 3: cuarto nombre migrado, `openSheetRaw`

Estado: 18 dic 2026.

`src/ui.js`: `function openSheetRaw(html,bind){…}` pasó a `var openSheetRaw=function(html,bind){…};`. Declaración en la posición 63; no hay lecturas de nivel superior antes ni en ella.

Verificación: estructura del build (solo esa sentencia respecto al commit anterior); typecheck 574 → 559 (-15 TS2630), sin errores nuevos; Vitest 2/2; barrida de 49 hojas igual que antes, sin fallos de `insertBefore` ni errores de página; funciones de disposición sin fallos. Línea base de envolturas: 478 → 463.
