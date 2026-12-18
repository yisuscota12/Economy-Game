# Investigación: fallas intermitentes del toque sobre el mapa

Estado: 18 dic 2026. Solo documentación; no hay cambios en `src/`.

## Qué se midió

Prueba de toque en iPhone 11 horizontal (emulado), en cargas limpias. Se registraron los eventos de puntero, el elemento bajo el dedo y la provincia seleccionada.

## Causa 1 (resuelta en la prueba): toques sobre controles de interfaz

En 6 de 80 cargas, el toque cayó sobre la barra de zoom (`.zoom`, con + − ⟲ ⛶) o sobre la tarjeta «Te conviene» (`#ezTip`, botón `ezgo`), que el juego muestra encima del mapa. El juego se comportó bien: el toque llegó al control que estaba debajo. La prueba elegía puntos sin revisar esos controles.

Corrección en la prueba (fuera del repositorio): se descartan los puntos dentro de esos controles, se cierra la tarjeta antes de tocar y se revisa el elemento bajo el dedo justo antes del toque.

## Causa 2 (no resuelta): selección de una provincia vecina en el borde superior

Con la corrección anterior, 3 de 15 corridas fallan en el mismo sitio: toques en y=109, sobre el borde superior del mapa. El punto calculado da una provincia (USA1 o CAN1b) y el juego selecciona la vecina (USA32 o CAN1).

Lo que se descartó:
- No es un control encima: el elemento bajo el dedo es el canvas del mapa (`CANVAS#lc`).
- No es movimiento de cámara al inicio: la prueba espera a que la vista deje de cambiar antes de calcular el punto, y la falla sigue (3 de 15).
- El mapa elige la provincia en `pointerup` (`src/map.js:347`), con las coordenadas de ese evento, que coinciden con las del toque.

Lo que no se sabe: por qué `pickAt` da una provincia en el cálculo y otra en el `pointerup`. La hipótesis más probable es que la vista cambie entre ambos momentos. No está confirmada.

## Siguiente paso

Registrar, en el propio `pointerup` del mapa y durante unas pruebas, los valores de `vb` y del identificador devuelto por `pickAt`. Así se verá si la vista cambia. Probar también en un iPhone real, porque la emulación no reproduce todo lo que hace Safari.
