# Fase 3: duodécimo nombre migrado, `clockAdvance`

Estado: 18 dic 2026.

`src/engine_v12.js`: `function clockAdvance(n,opt){…}` pasó a `var clockAdvance=function(n,opt){…};`. Declaración en la posición 10; las primeras lecturas de nivel superior están en la 11 (engine_v12b.js).

Verificación: estructura del build (solo esa sentencia); typecheck 471 → 465, sin errores nuevos; Vitest 2/2; `ec21test` y `nat23test` iguales a su salida guardada; `bztest`, `cbtest`, `ecotest` y `agtest` iguales; barrida de 49 hojas igual; funciones de disposición sin fallos; prueba de toque correcta. Línea base de envolturas: 385 → 379.
