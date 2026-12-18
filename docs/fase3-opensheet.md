# Fase 3: octavo nombre migrado, `openSheet`

Estado: 18 dic 2026.

`src/ui_v09.js`: `function openSheet(h,bind){…}` pasó a `var openSheet=function(h,bind){…};`. Declaración en la posición 69; las primeras lecturas de nivel superior están en la 98.

Verificación: estructura del build (solo esa sentencia); typecheck 507 → 497, sin errores nuevos; Vitest 2/2; barrida de 49 hojas igual; funciones de disposición sin fallos; prueba de toque correcta. Línea base de envolturas: 421 → 411.
