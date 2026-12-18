# Fase 3: resumen de la migración de envolturas (TS2630)

## Resultado
- TS2630 ("Cannot assign to X because it is a function"): **327 → 0**.
- Errores de tipos totales (`npm run typecheck`): **402 → 70**. Los 70 restantes son de tipos ordinarios, no de envolturas.
- Línea base de `comprobar_envolturas.js` (`docs/envolturas_base.json`): **0**.
- `imperio.html` tras la migración: 14.76 MB (límite 16 MB).

## Qué se hizo
Cada función declarada con `function NAME(){}` que después reasignaban envolturas (`const _x=NAME; NAME=function(...){…}`) se convirtió en `var NAME=function(){…};`. Así TypeScript ya no la trata como función no asignable. No se cambió ningún cuerpo de función: solo la cabecera y el `;` final.

Condición de seguridad, comprobada para cada nombre antes de migrar: la declaración va antes de cualquier lectura de nivel superior en el orden de carga de `build.js`. Así `var` no lee `undefined` al cargar.

## Cómo se verificó cada cambio
Para cada archivo (o nombre, en la primera parte):
1. `node --check` y `node build.js`, con tamaño de `imperio.html` menor de 16 MB.
2. `npm run typecheck`: el conteo de TS2630 debe bajar.
3. `npx vitest run`: 2/2.
4. `comprobar_envolturas.js --actualizar`.
5. Pruebas de motor (`ec21test`, `nat23test`, `bztest`, `cbtest`, `ecotest`, `agtest`) comparadas con HEAD previo a la migración, excluyendo campos de tiempo.
6. Barrido de 49 hojas: sin fallos de `insertBefore`, sin errores de página.
7. Funciones auxiliares que llaman a `insertBefore`: sin fallos.
8. Prueba de toque (iPhone emulado): sin errores.

Si una ronda fallaba, el bucle revertía ese archivo y se detenía.

## Orden de trabajo
1. **Primera parte, por nombre (22 commits):** los nombres con más reasignaciones, uno por commit (`showSettings`, `render`, `ageUp`, `openSheetRaw`, `mkMonthEnd`, `renderView`, `renderSel`, `openSheet`, `careerOptions`, `clockUI`, `showPlace`, `clockAdvance`, `simWorld`, `showStart`, `bzMonth`, `closeSheet`, `showModal`, `showBizD`, `showEconomy`, `provColor`, `showBiz`, `ecoBonus`, `netWorth`, `log`, `shCtx`).
2. **Segunda parte, por archivo declarante (60 commits):** se decidió migrar todos los nombres de un mismo archivo en un solo commit, con la verificación completa por archivo. El script `migrar_fn.js` se extendió para reconocer `async function` (necesario para `slSave1`, en `ui_v17a.js`).

## Incidencias
- Un fallo de herramienta en la verificación de `vitest` se debió a `grep -q` con `pipefail` (SIGPIPE), no a la migración. Se corrigió capturando la salida antes de filtrarla.
- Los únicos diffs en las pruebas de motor eran campos de tiempo (`ms`, `comp_ms`, `entradas_ms`, `mes_ms`).

## Pendiente fuera de esta fase
- Los 70 errores de tipos ordinarios restantes (por ejemplo, aritmética con `string | number` en `engine_v16.js`).
- Pendientes previos ya documentados: pantalla negra en iPhone (faltan datos del dueño), fallo de toque en el borde superior del mapa (`docs/investigacion-toque.md`), y `nk26test.js` (fallo previo a estos cambios).

## Errores de tipos restantes (70 → 0)
Tras la migración quedaban 70 errores de tipos ordinarios. Se resolvieron sin cambiar comportamiento:
- **Marcas en funciones** (`_shk`, `_t`, `m`): declaradas en `types/globals.d.ts` como propiedades opcionales de `Function`. Solo tipos.
- **Variables estrechadas a `never`** (`let x=null` asignada dentro de un callback): cast `/** @type {any} */(null)` en el inicializador.
- **Aritmética con `string | number`** (datos de tablas): cast `/** @type {any} */( )` en el operando marcado por el error.
- **Retornos `void` usados como valor** (`MKTAB_FN`): cast en la función capturada.
- **Tabla `BZ`** (`lg` ausente en el tipo): cast en los dos objetos del `push`.
- **`showBzMarket`** (llamado con argumento, declarado sin parámetros): `@type` con `nid?` en su declaración.

Comprobación: el JavaScript emitido por TypeScript, con paréntesis redundantes eliminados, es idéntico al de HEAD en los 13 archivos modificados. Resultado: `npm run typecheck` sin errores; verificación completa en verde.

### Ajustes tras la revisión
- `lg` de la tabla `BZ`: el tipo de `BZ` (`src/data_v14.js`) declara ahora `lg?: string` mediante un `@typedef` (`BzDef`); se quitaron los casts del `push` en `src/engine_v24a.js`.
- `m` de `cbElo`: ya no está en la interfaz global `Function`; se usa un cast local `/** @type {any} */(cbElo).m` en `src/engine_v16b.js`.
- `BzDef` (`src/data_v14.js`): ya no tiene índice genérico. Declara los 14 campos obligatorios y los opcionales que usan los datos (`ed`, `hit`, `rate`, `re`, `fin`, `out`, `roy`, `lg`), con sus tipos reales; `in` es `[string,number][]`.
