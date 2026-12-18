# Fase 3: dieciochoavo nombre migrado, `showBizD`

Estado: 18 dic 2026.

`src/ui_v14.js`: `function showBizD(i){…}` pasó a `var showBizD=function(i){…};`. Declaración en la posición 75; las primeras lecturas de nivel superior están desde la 95.

Verificación: estructura del build (solo esa sentencia); typecheck 434 → 425 (-6 TS2630 y -3 TS2556 de envolturas de showBizD que ahora tienen tipo), sin errores nuevos; Vitest 2/2; barrida de 49 hojas igual; funciones de disposición sin fallos. Línea base de envolturas: 348 → 342.

La prueba de toque de esta corrida pasó; la falla intermitente registrada en `docs/fase3-showmodal.md` sigue sin diagnosticar.
