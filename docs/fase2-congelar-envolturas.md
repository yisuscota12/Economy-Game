# Fase 2: congelar las envolturas

Estado: 17 dic 2026. Sin cambios en el juego.

## Qué hace

`npm run envolturas` (o `node comprobar_envolturas.js`) cuenta los TS2630 por archivo y nombre y los compara con `docs/envolturas_base.json`. Falla si aparece un par archivo-nombre que no está en la línea base, o si uno sube su conteo. Compara por archivo y nombre, no por línea, así que mover código no lo dispara.

## Verificación

- Hoy: `OK: 548 envolturas, sin nuevas`.
- Prueba negativa: se añadió una envoltura nueva a `ui_v20a.js`; el chequeo falló con `subió: ui_v20a.js|ageUp 1→2` y salió con código 1. Al restaurar el archivo, volvió a pasar.

## Cuándo actualizar la línea base

Solo después de una migración aprobada que baje el número, con `node comprobar_envolturas.js --actualizar`. Nunca para aceptar una envoltura nueva.

## Pendiente

El chequeo no corre solo: falta llamarlo desde la verificación habitual (por ejemplo, antes de cada commit o en el pipeline, si lo hay).
