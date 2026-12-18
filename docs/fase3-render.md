# Fase 3: segundo nombre migrado, `render`

Estado: 18 dic 2026.

## Qué se cambió

`src/ui.js`: `function render(){…}` pasó a `var render=function(){…};`. Las 23 reasignaciones de los demás archivos no cambiaron.

## Por qué no cambia el comportamiento

- No hay lecturas de nivel superior de `render` antes de su declaración (posición 63): el análisis con el AST no encontró ninguna.
- Estructura del build: solo cambia esa sentencia.

## Verificación

- `npm run typecheck`: 624 → 594. Son 23 TS2630 de `render` (519 → 496) y 7 TS2556 de envolturas de `render` cuyo `...spread` ahora está tipado.
- Ningún error nuevo.
- Vitest 2/2.
- Barrida de 49 hojas: igual que antes, sin fallos de `insertBefore` ni errores de página.
- Funciones de disposición: sin fallos.
- Prueba de toque en iPhone correcta.
- Línea base de envolturas: 519 → 496.
