# Fase 2, paso 2: inventario de envoltorios (TS2630)

Medido con `npm run typecheck` sobre el commit de partida `9874e99`, el 17 dic 2026.
Solo es un inventario: no se cambió ningún archivo de envoltorios en este paso.

## Cifras

- Errores TS2630 (`Cannot assign to 'X' because it is a function`): **548**.
- Archivos con al menos un TS2630: **124**.
- Nombres de función distintos reasignados: **252**. De ellos, 170 se reasignan una sola vez y 82 más de una vez.
- Los seis archivos citados en la tarea (`engine_v17r.js`, `ui_v19c.js`, `ui_v19b.js`, `ui_v19d.js`, `ui_v23d.js`, `ui_v19a.js`) suman **92** errores, el 17 % del total. **No concentran la mayoría**: el resto está repartido entre los otros ~118 archivos.

## Funciones más reasignadas (en todo el proyecto)

| Veces | Función |
|---:|---|
| 29 | `showSettings` |
| 23 | `render` |
| 18 | `ageUp` |
| 15 | `openSheetRaw` |
| 15 | `mkMonthEnd` |
| 14 | `renderView` |
| 13 | `renderSel` |
| 10 | `openSheet` |
| 9 | `clockUI`, `careerOptions` |
| 8 | `showPlace` |
| 7 | `showStart` |
| 6 | `simWorld`, `showModal`, `showBizD`, `closeSheet`, `clockAdvance`, `bzMonth` |

## Los seis archivos citados

| Archivo | Errores | Funciones reasignadas (veces) |
|---|---:|---|
| `engine_v17r.js` | 19 | `mkMonthEnd`, `cbWeighRisk`, `cbTrain`, `cbTourney`, `cbSpar`, `cbSetup`, `cbRound`, `cbPromOffers`, `cbMkOffer`, `cbInit`, `cbGym`, `cbFinish`, `cbEnsure`, `cbAutoManage`, `cbApply`, `cbAmReq`, `cbAmFight`, `careerOptions`, `ageUp` (1 cada una) |
| `ui_v19c.js` | 18 | `showSettings` (2), `showNationDipV` (2), `showEconomyV`, `showEconomy`, `showDiplomacyV`, `showArmiesV`, `setupLeader`, `render`, `relSummary`, `rankTab`, `openSheet`, `mpopShow`, `mpopHTML`, `log`, `coverHTML`, `cabTab` (1 cada una) |
| `ui_v19b.js` | 15 | `showSettings` (2), `renderView`, `pxOn`, `plClubs`, `openSheetRaw`, `mpopShow`, `mpopHTML`, `ftClubCard`, `coverHide`, `coverHTML`, `coverBind`, `closeSheet`, `cityReg`, `applyTheme` (1 cada una) |
| `ui_v19d.js` | 14 | `tweenMoney`, `tone`, `toast`, `showSettings`, `showServices`, `showDesk`, `showBizD`, `showBiz`, `showBanks`, `openSheetRaw`, `mpopShow`, `lotFlush`, `log`, `animateMonth` (1 cada una) |
| `ui_v23d.js` | 13 | `tickerUI`, `showSettings`, `showPlace`, `showMarket`, `setView`, `setMapMode`, `renderSel`, `render`, `railUpdate`, `onMapPick`, `mtickUI`, `clockUI`, `autoUI` (1 cada una) |
| `ui_v19a.js` | 13 | `showSettings` (2), `slLoad`, `showStock`, `showStart`, `showModal`, `showBizD`, `renderSel`, `openSheetRaw`, `ftClubCard`, `closeSheet`, `clockUI`, `autoUI` (1 cada una) |

## Patrón

Cada versión envuelve la función anterior con una asignación `nombre = function(...)` (CLAUDE.md: «cada versión envuelve funciones anteriores declaradas con `function nombre(){}`»). TypeScript no permite asignar a una declaración de función, así que cada envoltorio produce un TS2630. En el navegador es válido y **no debe cambiarse** sin una prueba de la cadena completa: el orden de carga de `build.js` decide qué capa es la final.

## Qué NO se hizo en este paso

- No se editó ningún archivo de envoltorios.
- Para eliminar estos errores habrá que elegir una estrategia (por ejemplo, declarar los nombres como `var` con tipo de función en `types/globals.d.ts`, o convertir cada cadena en un único objeto `hooks`). Eso se decide en el siguiente paso, con prueba de carga del juego.

## Tipo de `$` (decisión final del paso 2)

Primero se tipó `$` como `any`: `ui.js` quedó en 0, pero el total bajó 190 y 172 de esas bajas eran errores ajenos silenciados. Se revirtió. Ahora `$` es `HTMLElement & { [k: string]: any, disabled?: boolean }`: las propiedades expando y `disabled` siguen aceptadas, y el resto de la comprobación queda activa.

Resultado: 1.446 → 1.387 (−59). Desglose: `ui.js` −18 (TS2339 −15, TS2538 −2, TS2363 −1); otros archivos −41 TS2339 (propiedades que el índice `[k: string]` aún admite). Ese −41 sigue siendo una pequeña pérdida de comprobación, aceptada a propósito.
