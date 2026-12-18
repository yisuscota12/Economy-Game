# Fase 3: quinto nombre migrado, `mkMonthEnd`

Estado: 18 dic 2026.

`src/engine_v13.js`: `function mkMonthEnd(){…}` pasó a `var mkMonthEnd=function(){…};`. Declaración en la posición 13; sin lecturas de nivel superior antes ni en ella.

Verificación: estructura del build (solo esa sentencia); typecheck 559 → 541 (-15 TS2630 y -3 TS2556 de envolturas de mkMonthEnd que ahora tienen tipo), sin errores nuevos; Vitest 2/2; `ec21test` y `nat23test` iguales a su salida guardada (el gancho mensual se ejercita aquí); `bztest`, `cbtest`, `ecotest` y `agtest` iguales; barrida de 49 hojas igual; prueba de toque correcta. Línea base de envolturas: 463 → 448.
