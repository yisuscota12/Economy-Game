# Fase 3: sexto nombre migrado, `renderView`

Estado: 18 dic 2026.

`src/ui_v09.js`: `function renderView(){…}` pasó a `var renderView=function(){…};`. Declaración en la posición 69; ninguna lectura de nivel superior antes ni en ella.

Verificación: estructura del build (solo esa sentencia); typecheck 541 → 520 (14 TS2630 y 7 TS2556 de envolturas de `renderView`), sin errores nuevos; Vitest 2/2; barrida de 49 hojas igual que antes, sin fallos de `insertBefore` ni errores de página; funciones de disposición sin fallos; prueba de toque correcta. Como `renderView` es de interfaz, las pruebas de motor no lo ejercitan.
