# Fase 3: vigesimoprimer nombre migrado, `showBiz`

Estado: 18 dic 2026.

`src/ui_v14.js`: `function showBiz(){…}` pasó a `var showBiz=function(){…};`. Declaración en la posición 75; las primeras lecturas de nivel superior están desde la 99.

Verificación: estructura del build (solo esa sentencia); typecheck 415 → 406, sin errores nuevos; Vitest 2/2; barrida de 49 hojas igual; funciones de disposición sin fallos; prueba de toque correcta en esta corrida. Línea base de envolturas: 332 → 327.
