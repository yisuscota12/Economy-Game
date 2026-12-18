# Fase 3: diecisieteavo nombre migrado, `showModal`

Estado: 18 dic 2026.

`src/ui.js`: `function showModal(html,bind){…}` pasó a `var showModal=function(html,bind){…};`. Declaración en la posición 63; las primeras lecturas de nivel superior están desde la 81.

Verificación: estructura del build (solo esa sentencia); typecheck 440 → 434, sin errores nuevos; Vitest 2/2; barrida de 49 hojas igual; funciones de disposición sin fallos. Línea base de envolturas: 354 → 348.

## Prueba de toque: falla registrada

En la corrida 2 de 5 (esta tanda), el primer toque (160,200, sobre el canvas del mapa, `CANVAS#lc`) no seleccionó ninguna provincia en 1,1 s. Los otros tres toques de esa corrida sí funcionaron, y no hubo tareas largas. Es la primera vez que queda registrado el detalle. Sin reproducirla con fiabilidad, no se conoce la causa. El siguiente paso es registrar los eventos de puntero del mapa durante ese primer toque.
