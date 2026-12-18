# Fase 3: catorceavo nombre migrado, `showStart`

Estado: 18 dic 2026.

`src/ui.js`: `function showStart(fresh,keepWorld){…}` pasó a `var showStart=function(fresh,keepWorld){…};`. Declaración en la línea 167 del mismo archivo; la única lectura de nivel superior en `ui.js` es la llamada `showStart(!hadSave)` en la línea 209, que se ejecuta después. Las demás lecturas de nivel superior están en archivos posteriores.

Verificación: estructura del build (solo esa sentencia); typecheck 459 → 452, sin errores nuevos; Vitest 2/2; barrida de 49 hojas igual; prueba de toque correcta; funciones de disposición sin fallos. Línea base de envolturas: 373 → 366.
