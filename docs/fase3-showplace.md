# Fase 3: undécimo nombre migrado, `showPlace`

Estado: 18 dic 2026.

`src/ui_v19a.js`: `function showPlace(rid,tab){…}` pasó a `var showPlace=function(rid,tab){…};`. Declaración en la posición 95; las primeras lecturas de nivel superior están en la 103.

Verificación: estructura del build (solo esa sentencia); typecheck 479 → 471, sin errores nuevos; Vitest 2/2; barrida de 49 hojas igual; funciones de disposición sin fallos. Prueba de toque: falló una vez en la primera corrida de esta tanda y en las tres corridas siguientes pasó; la falla sigue sin diagnóstico. Línea base de envolturas: 393 → 384.
