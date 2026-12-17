# Fase 0: pruebas de simulación deterministas

Estado: 17 dic 2026. Sin cambios en `src/` ni en `types/`: solo arnés de pruebas en `node`. `imperio.html` no cambia.

## Qué causaba la variación

Dos causas, ambas ajenas al juego en el navegador:

1. **Azar antes de la semilla.** Algunos módulos llaman a `Math.random` al cargarse. La prueba instalaba su semilla después de cargar los módulos, así que esas llamadas usaban azar real.
2. **Reloj real dentro del juego.** `engine_v04.js` construye ids con `'n'+(Date.now()%1e6)`, y el orden de algunas listas depende de esos ids. Un `Date` de `vm` no es el del proceso, así que hay que fijarlo dentro del contexto.

## Arnés: `pruebas_det.js`

Función `fijar(vm, ctx, semilla)`, que se llama justo después de `vm.createContext(ctx)` y antes de cargar los módulos:
- instala `Math.random` con la misma semilla lineal que ya usaban las pruebas;
- hace que `Date.now` avance 1 ms por llamada desde una hora fija.

Usa las mismas líneas en las 21 pruebas. La semilla se lee de `seed=N` en la línea de comandos (por omisión, 7). El juego no se toca.

## Resultados

Cada prueba se corrió dos veces con los mismos argumentos.

| Prueba | Resultado |
|---|---|
| `ec21test.js years=3 c=MEX seed=7` | Igual, salvo campos `*_ms` (tiempos reales de la prueba) |
| `nat23test.js years=2 seeds=1,2 c=MEX` | Igual (0 líneas distintas) |
| `agtest`, `ar26test`, `bztest`, `cb17test`, `dq18test`, `ecotest`, `fctest`, `rk26test`, `rutest`, `wartest` | Igual (0 líneas distintas) |
| `cbtest`, `dlgtest`, `fmtest`, `ft17test`, `fttest`, `jbtest`, `mktest` | Igual, salvo campos de tiempo (`ms`, `segundos`, `ms_*`) |
| `sim.js n=2 years=5 seed=7` | Igual (tamaño pequeño: `n=2 years=5`) |
| `nk26test.js` | **Falla igual en la versión confirmada (`git stash`): `TypeError: Cannot read properties of null (reading 'm')`.** No lo causa este cambio. |

Prueba de que la semilla sí importa: `nat23test` con semilla 1 frente a 3 difiere en 72 líneas, y `ec21test` con semilla 7 frente a 8 en 118.

## Lo que no es determinista (y por qué es aceptable)

- Los campos de tiempo (`ms`, `segundos`, `comp_ms`, `mes_ms`, `ms_sim`) miden con el reloj real de la prueba o del proceso. Son informativos. Para compararlas corridas, ignórense esas líneas.
- `sim.js` con los valores por omisión tarda más de 120 s. Por eso la comprobación se hizo con `n=2 years=5`.

## Cómo verificar

```
node ec21test.js years=3 c=MEX seed=7 > a.txt
node ec21test.js years=3 c=MEX seed=7 > b.txt
diff a.txt b.txt     # solo deben diferir las líneas *_ms
```

## Pendiente antes de la fase 1 de envolturas

- Arreglar `nk26test.js` (falla en la versión confirmada, no por este cambio).
- Usar `seed=N` en cualquier prueba nueva que dependa de azar.
