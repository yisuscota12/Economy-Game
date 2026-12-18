# Fase 3: dieciseisavo nombre migrado, `closeSheet`

Estado: 18 dic 2026.

`src/ui.js`: `function closeSheet(){…}` pasó a `var closeSheet=function(){…};`. Declaración en la línea 81; las primeras lecturas de nivel superior están en archivos posteriores (desde la posición 78).

Verificación: estructura del build (solo esa sentencia); typecheck 446 → 440, sin errores nuevos; Vitest 2/2; barrida de 49 hojas igual; funciones de disposición sin fallos; prueba de toque correcta. Línea base de envolturas: 360 → 354.
