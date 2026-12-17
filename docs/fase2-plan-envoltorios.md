# Fase 2, paso 4: plan para los envoltorios (TS2630)

Estado medido el 17 dic 2026, sobre la rama `claude/amazing-curie-1nadsx` (commit `219ecdd`). Esto es un plan: no cambia código. Hace falta tu aprobación antes de tocar los archivos.

## Qué mide el problema

- **548 errores TS2630** (`Cannot assign to 'X' because it is a function`) en **124 archivos**.
- **252 nombres** de función distintos se reasignan. **45** se reasignan tres veces o más.
- Los más reasignados: `showSettings` (29), `render` (23), `ageUp` (18), `openSheetRaw` (15), `mkMonthEnd` (15), `renderView` (14), `renderSel` (13).
- Hay además **36 TS2556** (`...spread` dentro de envoltorios `function(...a){ _x(...a) }`), **22** errores de propiedades añadidas a funciones (`_shk`, `_t`, `cbElo.m`) y **24** tipos `never` que salen de envoltorios.
- El orden de carga está fijado en listas explícitas de `build.js` (líneas 68 a 71 y siguientes). Cada envoltorio se ejecuta al cargar, así que el último archivo de la lista decide la versión final.

## Por qué no se arregla solo con tipos

TypeScript no permite asignar a una declaración `function`. No hay anotación JSDoc que cambie eso, y declararlas de nuevo en `types/globals.d.ts` produce «identificador duplicado». Cualquier solución real cambia el código: la forma en que se declara o se registra cada función.

## Opciones

**A. Renombrar y encadenar (cambio mínimo).** Cada cadena `nombre = function…` pasa a una variable de la cadena: la declaración original queda como `function nombre_v0(){}`, cada envoltorio se declara como `const nombre_vN = …` y al final `var nombre = nombre_vFinal`.
- Pro: el comportamiento es casi igual y se puede hacer archivo por archivo.
- Contra: si algún archivo llama a `nombre` antes de que se cargue el suyo, el orden importa. Hay que demostrar que ninguna llamada ocurre antes de cargar, por nombre.

**B. Registro explícito.** Cada versión registra su envoltorio: `hook('render', function…)`, y el motor llama a la cadena registrada.
- Pro: el tipo queda claro y el orden se vuelve explícito.
- Contra: cambia muchas llamadas en 124 archivos. Es el cambio más grande y el más difícil de revisar.

**C. Dejar TS2630 fuera del verificador.** Excluir de `tsconfig` los archivos con envoltorios.
- Pro: el número baja de inmediato.
- Contra: excluye 124 de 136 archivos. No mejora la comprobación real, solo la esconde.

**Recomendación: A, por fases, con B solo para las cadenas que sigan creciendo.** A es el cambio que da más comprobación por línea modificada y se puede verificar por nombre.

## Prerrequisito: pruebas deterministas

Las pruebas de simulación no son reproducibles ni con la misma semilla (`ec21test.js seed=7` dio resultados distintos en dos corridas del mismo código). Sin eso no se puede demostrar que una migración no cambia el comportamiento. Antes de empezar:
1. Hacer que `Math.random` y la hora (`Date.now`, `performance.now`) usen la semilla en las pruebas de `node`, no en el juego.
2. Confirmar que dos corridas con la misma semilla son idénticas.

## Fases (solo si apruebas A)

0. **Pruebas deterministas** (ver arriba). Criterio: dos corridas iguales.
1. **Inventario por nombre** con un script: para cada nombre, la lista ordenada de (archivo, línea, posición en `build.js`). Criterio: el inventario coincide con los 548 errores.
2. **Congelar.** Un chequeo que falle si aparece una envoltura nueva. Criterio: no sube el número de TS2630.
3. **Migrar por nombre**, de los más reasignados a los menos. En cada nombre: cambiar solo ese nombre, verificar que la cadena final es la misma (comparando la lista de definiciones con la de antes) y que las pruebas deterministas dan el mismo resultado. Criterio por nombre: `node build.js`, Vitest, las pruebas de simulación con la misma semilla y el toque en iPhone.
4. **Spreads y propiedades de funciones** (36 TS2556, 22 `_shk`/`_t`). Se resuelven al migrar cada nombre.

## Riesgos

- Llamadas que ocurren al cargar (en `build.js`, o dentro de un módulo que se ejecuta antes de su envoltorio). Hay que buscarlas por nombre antes de mover cada uno.
- El guardado (`imperioVida_v3`, `imperioCfg`) no se toca en ninguna fase.
- Cada fase se revierte con un commit.

## Decisiones que necesito de ti

1. ¿Apruebas la opción A (recomendada), la B o la C?
2. ¿Empiezo por la fase 0 (pruebas deterministas)? Es el único cambio que no toca el juego.
