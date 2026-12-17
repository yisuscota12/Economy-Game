# Fase 1: inventario de envolturas (TS2630)

Estado: 17 dic 2026. Sin cambios en `src/` ni `types/`. El inventario completo está en `docs/fase1-inventario.json` (una fila por error, con nombre, archivo, línea y posición de carga según `build.js`).

## Criterio de aceptación

- **548 filas**, igual al total de TS2630. ✔
- **252 nombres**, cada uno con su declaración `function` original. Ninguno queda sin declaración. ✔
- Cada `src/*.js` (186) está incluido en `build.js`. Ninguno queda huérfano. ✔

## Hallazgo: 17 funciones declaradas dos o más veces

En JavaScript, cuando dos declaraciones `function nombre(){}` están en el mismo `<script>`, **gana la última**, incluso para las llamadas que ocurren antes en el código (lo verifiqué con un ejemplo mínimo). `build.js` mete `engine` y `ui` en dos `<script>` distintos, y cada duplicado está dentro de uno de ellos. Por eso **las declaraciones anteriores son código muerto**: nunca se ejecutan.

| Nombre | Declaraciones (archivo:línea) |
|---|---|
| `treasuryIncome` | engine_v04.js:18, engine_v08.js:90, engine_v09.js:107 |
| `mpCap` | engine_v07.js:66, engine_v09.js:72 |
| `ecoBonus` | engine_v08.js:75, engine_v09.js:106 |
| `bzCanOpen` | engine_v14.js:85, engine_v21a.js:13 |
| `mapDpr` | map.js:29, ui_v30a.js:55 |
| `setMapMode` | map.js:150, ui_v08.js:126, ui_v09.js:135 |
| `doDeclare` | ui.js:73, ui_v07.js:142 |
| `doPeace` | ui.js:75, ui_v07.js:150 |
| `conference` | ui.js:78, ui_v07.js:156, ui_v09.js:101 |
| `fastForward` | ui_v04.js:118, ui_v07.js:22, ui_v08.js:62 |
| `advanceTurn` | ui_v07.js:11, ui_v08.js:57 |
| `afterMonth` | ui_v07.js:14, ui_v08.js:52 |
| `autoRest` | ui_v07.js:18, ui_v08.js:70 |
| `renderCmd` | ui_v07.js:30, ui_v08.js:84 |
| `drawArmies` | ui_v07.js:46, ui_v08.js:14 |
| `onMapPick` | ui_v07.js:64, ui_v08.js:76 |
| `bodySVG` | ui_v26g.js:33, ui_v26h.js:51 |

**Qué significa:** en cada caso sólo la última declaración tiene efecto. Hay que confirmar, nombre por nombre, si esa es la versión que debe quedar. Si no, el juego ya está haciendo algo distinto de lo que dice el código anterior. Es un riesgo a revisar antes de migrar, no un bug que se pueda arreglar a ciegas.

Hipótesis sin verificar: los duplicados de `ui_v07`/`ui_v08` (`onMapPick`, `renderCmd`, …) podrían ser copias antiguas que nunca se borraron. Hay que comprobarlo antes de tocarlos.

## Dónde están las envolturas

Top 25 nombres por número de reasignaciones (TS2630):

| Reasignaciones | Nombre | Declaración |
|---:|---|---|
| 29 | showSettings | ui_v04.js:106 |
| 23 | render | ui.js:42 |
| 18 | ageUp | engine.js:467 |
| 15 | mkMonthEnd | engine_v13.js:207 |
| 15 | openSheetRaw | ui.js:91 |
| 14 | renderView | ui_v09.js:24 |
| 13 | renderSel | ui.js:21 |
| 10 | openSheet | ui_v09.js:5 |
| 9 | careerOptions | engine.js:579 |
| 9 | clockUI | ui_v12.js:29 |
| 8 | showPlace | ui_v19a.js:195 |
| 7 | showStart | ui.js:178 |
| 6 | bzMonth | engine_v14.js:95 |
| 6 | clockAdvance | engine_v12.js:23 |
| 6 | closeSheet | ui.js:92 |
| 6 | showBizD | ui_v14.js:36 |
| 6 | showModal | ui.js:168 |
| 6 | simWorld | engine.js:256 |
| 5 | provColor | map.js:134 |
| 5 | showBiz | ui_v14.js:20 |
| 5 | showEconomy | ui_v09.js:75 |
| 4 | advanceUnit | ui_v12.js:33 |
| 4 | blockedTurn | ui_v07.js:10 |
| 4 | coverHTML | ui_v19a.js:25 |
| 4 | ecoBonus | engine_v08.js:75, engine_v09.js:106 |

## Siguiente paso

Fase 2 (congelar): un chequeo que falle si aparece una envoltura nueva. Antes, conviene decidir qué hacer con los 17 duplicados (confirmar cuál versión se ejecuta y borrar el código muerto), porque cambia la lista de cadenas que la migración debe respetar.
