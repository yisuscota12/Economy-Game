# Fase 3: diecinueveavo nombre migrado, `showEconomy`

Estado: 18 dic 2026.

`src/ui_v09.js`: `function showEconomy(){…}` pasó a `var showEconomy=function(){…};`. Declaración en la posición 69; las primeras lecturas de nivel superior están desde la 74.

Verificación: estructura del build (solo esa sentencia); typecheck 425 → 420 (-5 TS2630, sin cambio en TS2556), sin errores nuevos; Vitest 2/2; barrida de 49 hojas igual; funciones de disposición sin fallos; prueba de toque correcta. Línea base de envolturas: 342 → 337.
