# Fase 3: décimo nombre migrado, `clockUI`

Estado: 18 dic 2026.

`src/ui_v12.js`: `function clockUI(){…}` pasó a `var clockUI=function(){…};`. Declaración en la posición 72; las primeras lecturas de nivel superior están en la 79.

Verificación: estructura del build (solo esa sentencia); typecheck 488 → 479, sin errores nuevos; Vitest 2/2; barrida de 49 hojas igual; funciones de disposición sin fallos; prueba de toque correcta. Como es de interfaz, las pruebas de motor no lo ejercitan. Línea base de envolturas: 402 → 393.
