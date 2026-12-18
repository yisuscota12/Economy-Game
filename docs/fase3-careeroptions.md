# Fase 3: noveno nombre migrado, `careerOptions`

Estado: 18 dic 2026.

`src/engine.js`: `function careerOptions(){…}` pasó a `var careerOptions=function(){…};`. Declaración en la posición 0; las primeras lecturas de nivel superior están en la 17.

Verificación: estructura del build (solo esa sentencia); typecheck 497 → 488, sin errores nuevos; Vitest 2/2; `ec21test` y `nat23test` iguales a su salida guardada; `bztest`, `cbtest`, `ecotest` y `agtest` iguales; barrida de 49 hojas igual; funciones de disposición sin fallos; prueba de toque correcta. Línea base de envolturas: 411 → 402.
