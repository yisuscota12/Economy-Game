# Investigación: error insertBefore al abrir Ajustes

Estado: 17 dic 2026. Corrección aplicada en `src/ui_v12b.js` (ver «Aplicada» al final).

## Síntoma

Al abrir Ajustes (menú Más → Ajustes) aparece en consola:
`NotFoundError: Failed to execute 'insertBefore' on 'Node': The node before which the new node is to be inserted is not a child of this node.`
Afecta a las dos versiones (antes y después de la fase 3).

## Causa

1. `src/ui_v30a.js` agrupa las hojas en `<details class="v30">` y mueve los elementos a `<div class="v30b">`. Desde entonces los `.item` ya no son hijos directos de la hoja.
2. `src/ui_v12b.js:31` (envoltorio de `showSettings`) hace `const f=b.querySelector('.item'); if(f) b.insertBefore(x,f);`. `querySelector` encuentra el primer `.item` aunque esté anidado, y `insertBefore` exige que la referencia sea hijo directo de `b`. Lanza.
3. La excepción sube por la cadena de envoltorios de `showSettings` y **corta la cadena**: los envoltorios que vienen después no se ejecutan. Por eso faltan ajustes.

## Efecto medido

- Juego actual: la hoja tiene **5** ajustes (Sonido y música, Avance rápido, Periódico del año, Efectos del mapa, Carreteras en el mapa).
- Con la corrección de prueba (en una copia del scratchpad): **25** ajustes. Entre los que faltan: Diálogos con causa, Sonido, Mapa: sensibilidad, Portada, Divisa, Partidas guardadas, Resumen del año, Animaciones, Partículas, entre otros.

## Corrección propuesta

Una línea en `src/ui_v12b.js:31`:

    if(f) b.insertBefore(x,f);  →  if(f&&f.parentNode) f.parentNode.insertBefore(x,f); else b.append(x);

Inserta junto al primer `.item` dentro de su propio grupo. Probada en una copia: 0 errores y los mismos 25 ajustes que la prueba de «añadir al final». El orden de los ajustes cambia entre ambas variantes; cuál debe quedar es una decisión de diseño.

## Otros riesgos

- El mismo patrón (`insertBefore` con referencia de `querySelector`) no aparece en otro sitio. Hay 30 usos de `insertBefore`; no todos se revisaron.
- El cambio en `ui_v30a.js` (plegar) rompió supuestos de otros módulos que insertan junto a elementos de la hoja. Vale la pena revisar qué otras hojas se pliegan y qué insertan.

## Aplicada

Se cambió la línea de `ui_v12b.js` por la corrección propuesta. Verificación en el build real: Ajustes muestra 25 opciones y 0 errores; Vitest 2/2; prueba de toque en iPhone correcta; comparación estructural: solo cambia esa sentencia; chequeo de envolturas sin cambios (519). El orden de las opciones cambió (ahora cada una queda junto a las de su grupo); si se quiere otro orden, es una decisión de diseño aparte.

## Revisión de los otros usos de insertBefore (30 llamadas)

Se clasificó cada llamada por la referencia que usa, y después se ejecutó en el build real.

**Seguros** (la referencia es hijo del mismo padre, o el padre es el de la referencia): `firstChild`, `nextSibling`/`after` de un nodo del mismo contenedor, `parentNode.insertBefore`, `children[n]`, `parentElement`. Son la mayoría.

**Dependientes de estado** (la referencia es `first`, `st`, `lt`, `rest`, `anchor`, `sect`, `ref`, o viene de `querySelector`): pueden fallar igual que el corregido si el elemento queda anidado en un grupo plegado. Están en ui_v11, ui_v12, ui_v13, ui_v14, ui_v15, ui_v15b, ui_v16, ui_v16c, ui_v17a, ui_v18a (L110), ui_v19b, ui_v20a, ui_v23d, ui_v24a (L103), ui_v25o y ui_v26s.

**Prueba ejecutada en el build real:**
- Se abrieron 49 hojas (`show*`) con `insertBefore` instrumentado. Ninguna produjo un fallo de `insertBefore`. Algunas lanzaron excepciones de estado (`showBizNew`, `showBuild`, `showFB`, `showEvent`) porque no había negocio, provincia ni evento seleccionados; no son de este tipo, pero esas rutas no quedaron cubiertas.
- Se llamaron 28 funciones de disposición (`v3Place`, `v3Restore`, `lgCv`, `glsRoot`, `sbPut`, `dqUI`, `vsUI`, `tickerUI`, `applyTheme`, `v30Fold`, `renderView`, entre otras). Ninguna produjo un fallo de `insertBefore`. `v3Mark`, `v3ClkPrep` y `abMake` lanzaron excepciones de estado, no de `insertBefore`. `cpxDraw` y `v3Apply` no existen como globales.

**Conclusión:** en los caminos que se pudieron ejecutar, no hay otro fallo de `insertBefore`. No es una garantía: las rutas dependientes de estado (negocio, provincia, evento, guerra) no se ejercitaron.

**Recomendación preventiva (no aplicada):** cambiar a la misma forma de padre en ui_v18a.js:110 y ui_v24a.js:103, que buscan la referencia con `querySelector`. No hay evidencia de que fallen hoy.

## Corrección preventiva aplicada

- `src/ui_v18a.js:110`: `if(st)b.insertBefore(x,st)` → `if(st&&st.parentNode)st.parentNode.insertBefore(x,st)`.
- `src/ui_v24a.js:103`: `if(lt)mm.insertBefore(x,lt)` → `if(lt&&lt.parentNode)lt.parentNode.insertBefore(x,lt)`.

Verificación: solo cambian esas dos sentencias en el build; Vitest 2/2; barrida de hojas sin fallos de `insertBefore` ni errores de página; funciones de disposición sin fallos; prueba de toque en iPhone correcta.

## Auditoría por estados (fase 3, revisión posterior)

Hay 61 llamadas a `insertBefore` en el build (30 líneas de código fuente).

**Barrido de estados (24 meses reales de partida, negocio creado, todas las hojas y `render()` en cada mes):**
- 0 fallos de `insertBefore`, 0 errores de página.
- Las hojas que fallan sin estado (`showBizNew`, `showBuild`, `showFB`, `showPerson`, `showCB`, `showEvent`) fallan antes de llegar a cualquier `insertBefore`; no son de esta clase de error.

**Cobertura (V8, 24 meses):** 31 de 61 llamadas se ejecutaron. Las 30 restantes:
- **Menú «Más» (`ui_v11`…`ui_v17a`):** usan `b.querySelector('.item')` como referencia dentro de `sheetIn`. `v30Fold` excluye el menú (`#mFam`) del plegado, así que la referencia es hijo directo. Verificado al pulsar «Más»: el primer ítem es hijo directo y no hay fallos. Esta protección depende de una convención entre módulos: si el menú gana un `<h3>`, vuelve la clase de fallo de Ajustes.
- **`ui_v19b.js:249`:** la rama de respaldo `b.insertBefore(x, b.querySelector('.item'))` es inalcanzable: `#sMfx` se crea siempre en `ui_v04.js:110`.
- **Referencias por padre o por vecino (`ref.parentNode.insertBefore`, `ref.after`, `root.firstChild`, `ov.children[4]`):** seguras por construcción si la referencia existe.
- **Capa v3 (`ui_v23d.js`):** se activa en horizontal con altura ≤ 520 px. Girar el teléfono de horizontal a vertical y de vuelta (cuatro cambios) no produce fallos ni errores de página, y las hojas se abren bien después.

**Pendiente sin verificar:** el menú «Tu carrera» (`ui_v16`) solo aparece con una carrera de fútbol (`P.fc`); no se ejercitó en la auditoría.

**Recomendación:** hacer preventivo el patrón del menú (inserción relativa al padre, como en la corrección de Ajustes) para no depender de la convención de `#mFam`.

**Corrección preventiva aplicada:** las 11 llamadas del menú «Más» (`ui_v11`, `ui_v12`, `ui_v13`, `ui_v14`, `ui_v15`, `ui_v15b`, `ui_v16`, `ui_v16c`) insertan ahora junto a la referencia con `first.parentNode.insertBefore(…)`, como la corrección de Ajustes. Ya no dependen de que `first` sea hijo directo de `sheetIn`. Verificación: todas las pruebas en verde, menú «Más» sin fallos y barrido de 24 meses sin fallos de `insertBefore` ni errores de página.
