# Fase 3: tercer nombre migrado, `ageUp`

Estado: 18 dic 2026.

## Qué se cambió

`src/engine.js`: `function ageUp(){…}` pasó a `var ageUp=function(){…};`. Declaración en la posición 0 del build; la primera lectura de nivel superior (engine_v12.js) está en la posición 10, así que el orden de carga no cambia.

## Verificación

- Estructura del build: solo cambian las sentencias de `render` y de `ageUp` respecto al commit anterior.
- `npm run typecheck`: 594 → 574 (-18 TS2630 de `ageUp`), sin errores nuevos.
- Vitest 2/2.
- `ec21test` y `nat23test`: salida idéntica a la guardada (son pruebas de motor, así que ejercitan `ageUp`).
- `bztest`, `cbtest`, `ecotest`, `agtest`: idénticas a la salida del build completo anterior (excepto tiempos).
- Barrida de 49 hojas: igual que antes, sin fallos de `insertBefore` ni errores de página.
- Línea base de envolturas: 496 → 478.

## Prueba de toque

Falló una vez de cuatro en esta tanda, sin diagnóstico. En seis corridas seguidas posteriores, ninguna falló. Sigue pendiente registrar el detalle de la fila que falla.
