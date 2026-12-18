# Fase 3: tredécimo nombre migrado, `simWorld`

Estado: 18 dic 2026.

`src/engine.js`: `function simWorld(){…}` pasó a `var simWorld=function(){…};`. Declaración en la posición 0; las primeras lecturas de nivel superior están en la 13 (engine_v13.js).

Verificación: estructura del build (solo esa sentencia); typecheck 465 → 459, sin errores nuevos; Vitest 2/2; `ec21test` y `nat23test` iguales a su salida guardada; `bztest`, `cbtest`, `ecotest` y `agtest` iguales; barrida de 49 hojas igual; funciones de disposición sin fallos; prueba de toque correcta. Línea base de envolturas: 379 → 373.
