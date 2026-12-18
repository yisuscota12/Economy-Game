# Fase 3: vigésimo nombre migrado, `provColor`

Estado: 18 dic 2026.

`src/map.js`: `function provColor(id){…}` pasó a `var provColor=function(id){…};`. Declaración en la posición 64; las primeras lecturas de nivel superior están desde la 75.

Verificación: estructura del build (solo esa sentencia); typecheck 420 → 415, sin errores nuevos; Vitest 2/2; barrida de 49 hojas sin fallos; funciones de disposición sin fallos.

Prueba de toque: 3 corridas, 1 falla. Es la falla abierta de `docs/investigacion-toque.md` (selección de una provincia vecina en la esquina superior del mapa), no una falla nueva. Línea base de envolturas: 337 → 332.
