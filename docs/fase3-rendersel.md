# Fase 3: séptimo nombre migrado, `renderSel`

Estado: 18 dic 2026.

`src/ui.js`: `function renderSel(){…}` pasó a `var renderSel=function(){…};`. Declaración en la posición 63; las primeras lecturas de nivel superior están en la 75.

Nota: `renderCmd` figuraba en el inventario con 9 reasignaciones, pero esas estaban en el código muerto de `ui_v07.js` que se borró en la fase 1. Ya no tenía envolturas, así que no se migró (un cambio así no aporta nada).

Verificación: estructura del build (solo esa sentencia); typecheck 520 → 507, sin errores nuevos; Vitest 2/2; barrida de 49 hojas igual; funciones de disposición sin fallos; prueba de toque correcta. Línea base de envolturas: 434 → 421.
