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
