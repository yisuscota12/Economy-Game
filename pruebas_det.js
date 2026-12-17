// Arnés de pruebas (solo node, no entra en imperio.html): hace determinista la simulación sin tocar el juego.
// - Math.random usa una semilla y se instala ANTES de cargar los módulos (algún módulo lo llama al cargar).
// - Date.now avanza 1 ms por llamada desde una hora fija. El juego lo usa para ids (engine_v04.js: 'n'+(Date.now()%1e6)).
//   Se fija DENTRO del contexto de vm: el Date de vm no es el del proceso.
// - Las mediciones de tiempo de las pruebas (p10, mediana, etc.) cuentan llamadas a Date.now en este modo, no ms reales:
//   sirven para comparar corridas, no para medir rendimiento.
// Uso: vm.createContext(ctx); require('./pruebas_det.js').fijar(vm, ctx, semilla);  // antes de runInContext
function fijar(vm, ctx, semilla) {
  vm.runInContext(
    '(function(){var s=' + (semilla >>> 0 || 7) + ';' +
    'Math.random=function(){s=(s*1103515245+12345)%2147483648;return s/2147483648;};' +
    'var t=1700000000000;Date.now=function(){return t+=1;};})()', ctx);
  return ctx;
}
module.exports = { fijar };
