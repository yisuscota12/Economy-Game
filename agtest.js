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
console.log('abrir sin dinero (50 USD):', X(`(()=>{const d=P.dinero;P.dinero=50;const k=agOpen();P.dinero=d;return k;})()`));
console.log('abrir:', X(`agOpen()`), ' dinero tras fundar:', Math.round(X('P.dinero')));
console.log('abrir otra vez:', X(`agOpen()`));
console.log('subir a nivel 2:', X(`agUp()`), ' nivel:', X('P.ag.lvl'));
const FL=X(`lgFlows().filter(f=>!f.dom&&(f.na==='${nid}'||f.nb==='${nid}')).sort((a,b)=>b.v-a.v).map(f=>[Math.round(f.v/1e6),+f.tc0.toFixed(3)])`);console.log('flujos (MUSD/año, tc0) top 8:',JSON.stringify(FL.slice(0,8)),' total',FL.length);
const nf=X(`(G.lg&&G.lg.v)?1:0`);
for(let m=0;m<12*Y;m++){X(`ensureClock();clockAdvance(31,{});P.event=null;P.dlg=null;P.alive=true;P.age=30;P.s.salud=90;`);
  if(m%6===5){const r=X(`JSON.stringify({ids:P.ag.ids.length,ing:Math.round(P.ag.ing),gas:Math.round(P.ag.gas),rep:+P.ag.rep.toFixed(2),din:Math.round(P.dinero),lvl:P.ag.lvl})`);console.log('mes',m+1,r);}}
console.log('factor de un envío gestionado (debe ser < 1):', X(`P.ag.ids.length?agPlayerF({id:P.ag.ids[0],dom:0,na:'x',nb:'y'}).toFixed(3):'sin envíos'`));
console.log('NaN en agencia:', X(`JSON.stringify(P.ag).includes('NaN')`));
