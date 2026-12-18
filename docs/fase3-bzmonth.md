# Fase 3: quinceavo nombre migrado, `bzMonth`

Estado: 18 dic 2026.

`src/engine_v14.js`: `function bzMonth(p,b){…}` pasó a `var bzMonth=function(p,b){…};`. Declaración en la posición 15; las primeras lecturas de nivel superior están en la 40 (engine_v21a.js).

Verificación: estructura del build (solo esa sentencia); typecheck 452 → 446, sin errores nuevos; Vitest 2/2; `ec21test` y `nat23test` iguales a su salida guardada; `bztest`, `cbtest`, `ecotest` y `agtest` iguales; barrida de 49 hojas igual; funciones de disposición sin fallos; prueba de toque correcta. Línea base de envolturas: 366 → 360.
