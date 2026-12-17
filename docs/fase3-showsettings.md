# Fase 3: primer nombre migrado, `showSettings`

Estado: 17 dic 2026.

## Qué se cambió

`src/ui_v04.js`: la declaración `function showSettings(){…}` pasó a `var showSettings=function(){…};` (expresión anónima, con `;`). Ningún otro archivo cambió: las 29 envolturas siguen siendo asignaciones `showSettings = function…` en sus archivos, pero ahora el nombre es una variable, así que TypeScript ya no las reporta.

## Por qué no cambia el comportamiento

- Con `function`, el nombre se eleva (hoisting) y existe desde el inicio del script. Con `var`, existe pero vale `undefined` hasta que se ejecuta su asignación. Eso solo importa si algo lo lee antes.
- Se comprobó con el AST: la primera referencia de nivel superior (la que se ejecuta al cargar) está en la posición 73 del build; la declaración está en la 65. Ninguna lectura ocurre antes de que se asigne.
- La expresión es anónima a propósito. Con nombre, el cuerpo que se llama a sí mismo se ligaría a la función original y no a la envoltura activa.

## Verificación

- Comparación estructural del build (5 `<script>`): 4.270 sentencias iguales, 1 quitada (la función) y 1 agregada (la `var`).
- `npm run typecheck`: 653 → 624, exactamente las 29 reasignaciones; ningún error nuevo.
- Vitest 2/2; prueba de toque en iPhone correcta.
- Abrir Ajustes desde Más en la versión anterior y en la nueva: mismo contenido («Ajustes», «Sonido y música»).
- Línea base de envolturas actualizada: 548 → 519.

## Error de página que ya existía

Al abrir Ajustes aparece en ambas versiones: `Failed to execute 'insertBefore' on 'Node': The node before which the new node is to be inserted is not a child of this node.` La hoja se abre igual, pero el error está en el código y no lo causó esta migración. Hay que investigarlo antes de dar por bueno el panel de ajustes.
