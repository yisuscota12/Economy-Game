# Revisión de las 17 funciones declaradas dos o más veces

Estado: 17 dic 2026. Sin cambios en `src/` ni en `types/`. Para cada nombre: la declaración activa es la última en su `<script>` (la que se ejecuta), y las anteriores son código muerto (ver `fase1-inventario-envoltorios.md`).

## Veredicto general

Las 17 anteriores son **versiones previas que la última reemplaza** (reescritura o ampliación del mismo módulo). No hay una versión «buena» escondida. Para cada una comparé qué llama la versión anterior y no llama la activa:

| Nombre | Activa | Anteriores | Veredicto |
|---|---|---|---|
| treasuryIncome | engine_v09.js:107 | engine_v04.js:18, engine_v08.js:90 | Reemplazo. Sin pérdida de llamadas. |
| mpCap | engine_v09.js:72 | engine_v07.js:66 | Reemplazo. Sin pérdida. |
| ecoBonus | engine_v09.js:106 | engine_v08.js:75 | Reemplazo. Sin pérdida. |
| bzCanOpen | engine_v21a.js:13 | engine_v14.js:85 | **Intencional.** La v2.1a quitó el tope de empresas (CONTEXTO_IA.md, punto 73: «`bzCanOpen` se reemplazó completa sin el tope»). |
| mapDpr | ui_v30a.js:55 | map.js:29 | Reemplazo. Sin pérdida. |
| setMapMode | ui_v09.js:135 | map.js:150, ui_v08.js:126 | Reemplazo. Sin pérdida. |
| doDeclare | ui_v07.js:142 | ui.js:73 | Reemplazo. Sin pérdida. |
| doPeace | ui_v07.js:150 | ui.js:75 | Reemplazo. Sin pérdida. |
| conference | ui_v09.js:101 | ui.js:78, ui_v07.js:156 | **Intencional.** La activa usa `openSheetRaw` (la anterior, `openSheet`). |
| fastForward | ui_v08.js:62 | ui_v04.js:118, ui_v07.js:22 | Reemplazo. Sin pérdida. |
| advanceTurn | ui_v08.js:57 | ui_v07.js:11 | Reemplazo. Sin pérdida. |
| afterMonth | ui_v08.js:52 | ui_v07.js:14 | **Intencional.** `sfx(...)` pasó a `sfxWar` y se agregó `animateMonth`. |
| autoRest | ui_v08.js:70 | ui_v07.js:18 | Reemplazo. Sin pérdida. |
| renderCmd | ui_v08.js:84 | ui_v07.js:30 | Reemplazo. Sin pérdida. |
| drawArmies | ui_v08.js:14 | ui_v07.js:46 | **Intencional.** La activa delega en `renderArmies` (ui_v08.js:15), que cubre las mismas funciones (`cmdNat`, `armyById`, `hostile`, `rgbOf`, `kShort`) y agrega `drawFrontArrows`, `armyVisible` y `armyPos`. |
| onMapPick | ui_v08.js:76 | ui_v07.js:64 | **Intencional.** Usa `cmdNat()` en lugar de `myArmies()` (que no está definida en ningún archivo), y suena con `sfxWar`. |
| bodySVG | ui_v26h.js:51 | ui_v26g.js:33 | Reemplazo. Sin pérdida. |

Las cuatro intencionales (`bzCanOpen`, `conference`, `afterMonth`, `drawArmies`) y `onMapPick` tienen una justificación registrada o se ven en el código activo. Ninguna parece un bug.

## Nota sobre `myArmies`

`ui_v07.js` llama a `myArmies()` en `onMapPick`, pero esa función no está definida en ningún archivo. Como la versión de `ui_v07` es código muerto, no se ejecuta. Pero si alguien la reactivara, fallaría.

## Qué sigue

Como las anteriores no se ejecutan nunca, **borrarlas no cambia el comportamiento**. Eso queda para una fase aparte, con la misma prueba de equivalencia que usamos antes: comparar la función activa antes y después, y las pruebas deterministas. No se borra nada en esta revisión.

## Resultado de la eliminación

- **Borradas 20 declaraciones muertas** en 9 archivos (`engine_v04`, `engine_v07`, `engine_v08`, `map.js`, `ui.js`, `ui_v04`, `ui_v07`, `ui_v08`, `ui_v26g`). Se verificó con el AST: 4.272 sentencias de nivel superior iguales en los 5 `<script>` del build, 20 quitadas, 0 agregadas.
- **Conservada una: `bzCanOpen` en `engine_v14.js`** (ahora ya no es necesaria; ver abajo). En el build completo está muerta (la activa es `engine_v21a.js`), pero `bztest.js` carga solo hasta `engine_v16` y ahí es la única definición. Al quitarla, `bztest` fallaba con `ReferenceError`. Para no cambiar las expectativas de esa prueba, se dejó. Otra opción es que `bztest` cargue el build completo; eso cambia lo que prueba, así que no lo hice sin preguntar.
- Pruebas: Vitest 2/2; `ec21test` y `nat23test` iguales a su salida guardada; todas las pruebas deterministas iguales salvo tiempos (`bztest` igual tras restaurar su función); `nk26test` sigue fallando igual que antes.
- **Prueba de toque en iPhone:** falló de forma intermitente (3 veces en unas 14 corridas, en distintos momentos, incluida una tras reconstruir). En 5 corridas seguidas pasó. No se capturó la fila que falló, así que no está diagnosticado; hay que hacer que la prueba registre el toque que falla.

- **Actualización:** `bztest.js` ahora carga el build completo, igual que `ec21test.js`. Ya no depende de un prefijo de módulos, así que `bzCanOpen` de `engine_v14.js` también puede borrarse. Su salida cambia (93 líneas) porque ahora usa el código actual; es determinista (dos corridas iguales).
