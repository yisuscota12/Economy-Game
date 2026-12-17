// Prueba de la agencia del jugador (v2.6n, parte 2b-iii): node agtest.js [years=3] [c=MEX] [mode=realista] [seed=7]
// Funda la agencia, sube de nivel, avanza meses y muestra comisiones, costo, envíos gestionados, reputación y NaN.
const fs=require('fs'),vm=require('vm');const D=__dirname+'/';const args=Object.fromEntries(process.argv.slice(2).map(a=>a.split('=')));
const Y=+(args.years||3),nid=args.c||'MEX',mode=args.mode||'realista';let s0=+(args.seed||7);
const all=fs.readFileSync(D+'build.js','utf8').split('\n').find(l=>l.startsWith('const engine')).match(/src\/[a-z0-9_]+\.js/g);
const DATA={MAP:JSON.parse(fs.readFileSync(D+'raw/map2.json')),WORLD:JSON.parse(fs.readFileSync(D+'raw/world.json')),TERR:JSON.parse(fs.readFileSync(D+'raw/terr.json')),SPLIT:JSON.parse(fs.readFileSync(D+'raw/split.json'))};
const ctx=Object.assign({},DATA,{console,Math,JSON,Object,Array,Set,Map,String,Number,isFinite,Float32Array,Float64Array,Int16Array,Int32Array,Uint8Array,Date});
vm.createContext(ctx);require('./pruebas_det.js').fijar(vm,ctx,+((process.argv.find(a=>a.startsWith('seed='))||'seed=7').split('=')[1]));vm.runInContext(all.map(f=>fs.readFileSync(D+f,'utf8')).join('\n')+'\n;this.X=function(s){return eval(s);};',ctx);const X=ctx.X;
ctx.Math=Object.create(Math);ctx.Math.random=()=>{s0=(s0*1103515245+12345)%2147483648;return s0/2147483648;};X('Math=this.Math');
X(`G=newWorld('${mode}');ensureIdeoAll();`);const rs=X(`Object.keys(G.regions).filter(x=>G.regions[x].o==='${nid}').sort((a,b)=>G.regions[b].pop-G.regions[a].pop)`);
X(`P=newPlayer({first:'Prueba',surname:'Natura',sex:'F',r:'${rs[0]}',age:0});P.age=30;G.day=0;ensureV14();dlgRoll=function(){return 0};P.dinero=500000;`);
// Prueba de las rutas del jugador (v2.6n, parte 2b-iv): node rutest.js [years=1] [c=MEX] [seed=7]
// Usa el mismo mundo que agtest.js. Simula que todas las provincias tienen carretera, puerto y aeropuerto
// (solo para probar reglas, costos y efectos; la infraestructura real la verifica el juego).
X(`P.dinero=500000;agOpen();agUp();Object.values(G.regions).forEach(x=>{x.b=Object.assign(x.b||{},{carr:1,puerto:1,aero:1});});`);
const pairs=X(`(()=>{const o=[];for(const a of Object.keys(RG)){if(G.regions[a]&&RG[a].adj)for(const b of RG[a].adj){if(o.length<40&&G.regions[b]&&G.regions[a].o!==G.regions[b].o)o.push([a,b]);}}return o;})()`);
console.log('rutMax con agencia nivel', X('P.ag.lvl'), '=>', X('rutMax()'), 'rutas');
const d0=X('P.dinero');
let ok=0,why='';
for(const [a,b] of pairs){const r=X(`rutCreate('${a}','${b}','ter')`);if(/^Trazaste/.test(r))ok++;else{why=r;break;}}
console.log('rutas trazadas por tierra:', ok, '| motivo de paro:', why);
console.log('dinero tras trazar (esperado -', ok*5000, '):', X('P.dinero')-d0);
const m0=X('P.dinero');X('rutMonth()');console.log('mantenimiento mensual (esperado -', ok*300, '):', X('P.dinero')-m0);
console.log('reglas en pareja sin costa:', X(`rutRule('${pairs[0][0]}','${pairs[0][0]}','mar').why`));
const flow=X(`lgFlows().find(f=>!f.dom&&f.m==='ter')`);
if(flow){console.log('ejemplo de envío por tierra', flow.id, 'factor de ruta', X(`rutF(lgFlows().find(f=>!f.dom&&f.m==='ter'))`));}
console.log('factor de flete, nación MEX:', X(`rutBizRed('${nid}')`));
X(`rutRemove(P.rut[0].id)`);console.log('tras quitar una ruta, rutas:', X('rutList().length'));
const bad=X(`[P.dinero,rutMax(),rutF(lgFlows()[0]||{f:1})].some(v=>!isFinite(v))`);console.log('NaN:', bad?'SÍ':'no');
// caso positivo: envío entre las dos naciones de una ruta del mismo modo
const hit=X(`(()=>{const r=rutList()[0];if(!r)return null;const na=G.regions[r.a].o,nb=G.regions[r.b].o;const f=lgFlows().find(f=>!f.dom&&f.m===r.m&&((f.na===na&&f.nb===nb)||(f.na===nb&&f.nb===na)));if(!f)return {sin:'ningún envío entre esas naciones'};return {id:f.id,factor:rutF(f),rutas:rutList().filter(x=>x.m===f.m).length};})()`);
console.log('envío con ruta:', JSON.stringify(hit));
console.log('mar en pareja sin costa/puerto:', X(`rutRule('${pairs[0][0]}','${pairs[0][1]}','mar').why`));
// caso positivo real: un envío aéreo existente entre dos naciones; trazamos una ruta aérea entre una provincia de cada una
const pos=X(`(()=>{const f=lgFlows().find(f=>!f.dom&&f.m==='aer');if(!f)return {sin:'sin envíos aéreos'};
  const ra=regionsOf(f.na)[0],rb=regionsOf(f.nb)[0];const f0=rutF(f);const msg=rutCreate(ra,rb,'aer');
  return {id:f.id,valor_MUSD:Math.round(f.v/1e6*10)/10,factor_antes:f0,factor_despues:rutF(f),flete_MEX:rutBizRed(f.na),msg};})()`);
console.log('caso positivo:', JSON.stringify(pos));
// límites por dueño: empresa 2 rutas base, agencia 2 + nivel
X(`P.rut=[];`);
const own=X(`(()=>{const out=[];const p=[];for(const a of Object.keys(RG)){if(RG[a].adj)for(const b of RG[a].adj){if(p.length<6&&G.regions[b])p.push([a,b]);}}
  for(const [a,b] of p){out.push(rutCreate(a,b,'ter','b:TEST'));}
  const emp=rutOwn('b:TEST').length;const agr=rutCreate(p[5][0],p[5][1],'ter','ag');
  return {empresa_rutas:emp,tope_empresa:rutMaxOf('b:TEST'),mensaje_empresa_4a:out[3],agencia:agr,agencia_rutas:rutOwn('ag').length};})()`);
console.log('por dueño:', JSON.stringify(own));
const q=X(`rutRemove(P.rut[0].id);P.rut.length`);console.log('tras quitar una:', q);
