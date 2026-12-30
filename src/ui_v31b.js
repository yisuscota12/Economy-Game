/* ===== v3.1c — nada se desliza: tarjeta de provincia completa, subcategorías y páginas ‹ ›. Solo interfaz. ===== */
(function(){
const st=document.createElement('style');st.textContent=`
.v31off{display:none!important}
html body #sheetIn#sheetIn .v31off,html body #selInfo#selInfo .v31off{display:none!important}
body.land.vpa .app{top:8px!important;max-height:calc(100dvh - 16px)!important;height:calc(100dvh - 16px)!important}
body.land .app.v31np #v4np{display:none!important}
body.land.vpa .app>#topCard,body.land.vpa .app>.ibrow{display:none!important}
body.land.vpa .app #natBody .ideo{font-size:12px;line-height:1.25;padding:4px 8px;margin:2px 0}
body.land.vpa .app #natBody .ideo .s{font-size:11px;margin:0}
body.land.vpa .app #natBody .sect{margin:2px 0!important}
body.land.vpa .app.v31np #v4np{display:none!important}
body.land.vpa .app #natBody .ezc{padding:4px 10px!important;margin:2px 0!important}
body.land.vpa .app #natBody .ezc:not(.v31open)>*:not(.ezh){display:none!important}
body.land.vpa .app #natBody.v31two{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:4px;align-content:start}
body.land.vpa .app #natBody.v31two>*:not(.prow):not(.mn){grid-column:1/-1}
body.land.vpa .app #natBody>:is(.prow,.mn){margin:0!important;padding:4px 6px!important;font-size:11.5px;min-width:0}
body.land.vpa .app #natTabs button{min-height:0!important;height:26px;padding-top:0!important;padding-bottom:0!important}

.v31bar{display:flex;gap:5px;margin:4px 0 6px;grid-column:1/-1}
.v31bar button{flex:1;min-width:0;min-height:30px;border-radius:10px;border:0;background:var(--c);color:#fff;font-weight:800;font-size:11.5px;opacity:.72;padding:2px 3px;line-height:1.1}
.v31bar button.on{opacity:1;box-shadow:0 0 0 2px #fff,0 0 0 4px var(--c)}
.v31pg{display:flex;align-items:center;justify-content:center;gap:14px;margin-top:4px;grid-column:1/-1;font-weight:800;font-size:12px;color:var(--ink)}
.v31pg button{width:54px;height:28px;border-radius:999px;border:0;background:#1763c6;color:#fff;font-size:17px;font-weight:900}
.v31pg button:disabled{opacity:.3}
/* tarjeta de provincia: a toda la altura, ciudad entera a la izquierda */
html body.land div.v31selbox.v31selbox.v31selbox{position:fixed!important;top:8px!important;bottom:auto!important;right:8px!important;left:auto!important;width:min(62vw,520px)!important;height:calc(100dvh - 16px)!important;max-height:none!important;transform:none!important;margin:0!important;z-index:40!important;overflow:hidden!important;background:#fffdf7!important;border:2px solid #1763c6!important;border-radius:18px!important}
body.land .v31selbox #selInfo{max-height:100%!important;height:100%;overflow:hidden!important;padding:4px 8px}
body.land .v31selbox #selInfo summary{min-height:28px!important;padding:2px 34px 2px 0!important}
body.land .v31selbox .v30b{display:block!important;padding:0!important}
body.land .v31selbox .v30b>.scn{float:left;width:42%}
body.land .v31selbox .v30b>.scn svg{width:100%!important;height:auto!important;display:block;border-radius:12px}
body.land .v31selbox .v30b>*:not(.scn){margin-left:44%!important;min-width:0}
body.land .v31selbox .v31bar{margin-top:2px}
body.land .v31selbox .mini-actions{display:grid!important;grid-template-columns:1fr 1fr;gap:5px}
/* fichas y listas compactas */
body.land #sheetIn .v30b.v31hb>.ezc{display:none}
body.land #sheetIn.v31plh>.mpt{display:none}
body.land #sheetIn.v31plh{position:relative}
body.land #sheetIn.v31plh>.shx{position:absolute;right:6px;top:2px;width:auto;margin:0;z-index:2}
body.land #sheetIn.v31plh>.plh{padding-right:150px;margin:0 0 4px}
body.land #sheetIn .plg{grid-template-columns:repeat(3,minmax(0,1fr))!important;gap:4px}
body.land #sheetIn .plg .plt{min-height:0!important;padding:3px 6px!important}
body.land #sheetIn .plg .plt i{display:none}
body.land #sheetIn .v30b>button.item .s{display:-webkit-box;-webkit-line-clamp:2;-webkit-box-orient:vertical;overflow:hidden}
`;document.head.appendChild(st);
const COL=['#1c7a3d','#e8433a','#1763c6','#8a3fd1','#0b8f82','#c06a00'];
const $q=(e,s)=>e.querySelector(s);
/* ---- páginas: oculta lo que no cabe y añade ‹ n/m › ---- */
function units(el,max,out){[...el.children].forEach(c=>{if(c.classList.contains('v31pg')||c.classList.contains('v31bar')||c.classList.contains('v31fix')||!c.offsetHeight)return;
  if(c.offsetHeight>max&&c.children.length>1&&!c.matches('button'))units(c,max,out);else out.push(c);});return out;}
function pager(host,bottom,sel){ /* pagina lo que va después de la barra de subcategorías y de la cabecera */
  host.querySelectorAll(':scope>.v31pg').forEach(x=>x.remove());host.querySelectorAll('.v31off').forEach(x=>x.classList.remove('v31off'));
  if(!host.offsetHeight)return;const kids=[...host.children],bar=$q(host,':scope>.v31bar');
  const body=kids.slice(bar?kids.indexOf(bar)+1:0).filter(e=>e.offsetHeight&&!e.matches(sel||'.v31fix,.v31pg'));
  if(!body.length)return;let low=0;body.forEach(e=>low=Math.max(low,e.getBoundingClientRect().bottom));if(low<=bottom+1)return;
  const top=body[0].getBoundingClientRect().top,max=Math.max(56,bottom-top-36),U=[];
  body.forEach(c=>{if(c.offsetHeight>max&&c.children.length>1&&!c.matches('button'))units(c,max,U);else U.push(c);});
  const R=U.map(u=>u.getBoundingClientRect()),pages=[[]];let t0=R[0].top;
  U.forEach((u,i)=>{if(pages[pages.length-1].length&&R[i].bottom-t0>max){pages.push([]);t0=R[i].top;}pages[pages.length-1].push(u);});
  if(pages.length<2)return;let n=0;const nav=document.createElement('div');nav.className='v31pg';
  nav.innerHTML='<button type="button" aria-label="Anterior">‹</button><span></span><button type="button" aria-label="Siguiente">›</button>';
  const [a,lab,b]=nav.children;const show=()=>{pages.forEach((p,i)=>p.forEach(u=>u.classList.toggle('v31off',i!==n)));lab.textContent=(n+1)+' / '+pages.length;a.disabled=!n;b.disabled=n===pages.length-1;};
  a.onclick=e=>{e.stopPropagation();n--;show();};b.onclick=e=>{e.stopPropagation();n++;show();};host.appendChild(nav);show();}
/* ---- subcategorías ---- */
const ACT=[['😴 Descanso',/siesta|vacacion|dormir|descans/i],['📚 Estudio',/estudi|leer|curso|clase/i],['💪 Salud',/gimnas|m[eé]dico|deport|salud|dieta/i],['❤️ Social',/familia|contacto|pareja|hijo|amig|boda|casar/i],['💼 Más',/./]];
const PROV=[['📊 Cifras',e=>e.matches('.plg,.hint')],['☕ Recursos',e=>e.matches('.sect,.plr')],['🌿 Entorno',e=>e.matches('.gvn')],['⚡ Acciones',e=>e.matches('.pla')]];
const SEL=[['📋 Resumen',e=>e.matches('.sih,.sik,.mem:not(.v23m)')],['🏛 Gobierno',e=>e.matches('.gvt,.gvx')],['🌿 Terreno',e=>e.matches('.mem.v23m,br')],['⚡ Acciones',e=>e.matches('.mini-actions')]];
function defs(box,inSel){const kids=[...box.children];
  if(inSel)return SEL;
  if(kids.some(e=>e.matches('.plg')))return PROV;
  if(box.classList.contains('v30b')&&kids.filter(e=>e.matches('button.item')).length>5&&kids.some(e=>/Tiempo libre/.test(e.textContent)))
    return ACT.map(([l,re])=>[l,e=>e.matches('button.item')&&ACT.find(x=>x[1].test((($q(e,'.t'))||e).textContent))[0]===l]);
  return null;}
const SEL_ON=new Map();
function organize(box,inSel){const D=defs(box,inSel);if(!D)return;
  [...box.childNodes].forEach(n=>{if(n.nodeType===3&&n.textContent.trim()){const d=document.createElement('div');d.className='mem v31txt';n.before(d);d.appendChild(n);}});
  let bar=$q(box,':scope>.v31bar');
  const key=inSel?'sel':D===PROV?'prov':'act';
  const tagged=[];[...box.children].forEach(e=>{if(e===bar||e.classList.contains('scn')||e.classList.contains('v31pg'))return;const i=D.findIndex(d=>d[1](e));if(i>=0){e.dataset.v31c=i;tagged.push(e);}else if(inSel&&tagged.length&&!e.classList.contains('v31bar')){e.dataset.v31c=0;tagged.push(e);}else delete e.dataset.v31c;});
  box.classList.remove('v31hb');
  const have=[...new Set(tagged.filter(e=>e.tagName!=='BR').map(e=>+e.dataset.v31c))].sort();if(have.length<2)return;
  const sig=have.join();
  if(!bar||bar.dataset.sig!==sig){if(bar)bar.remove();bar=document.createElement('div');bar.className='v31bar';bar.dataset.sig=sig;
    have.forEach(i=>{const b=document.createElement('button');b.type='button';b.textContent=D[i][0];b.dataset.i=i;b.style.setProperty('--c',COL[i]);
      b.onclick=e=>{e.stopPropagation();SEL_ON.set(key,i);fit();};bar.appendChild(b);});
    tagged[0].before(bar);}
  box.classList.add('v31hb');
  let cur=SEL_ON.get(key);if(!have.includes(cur))cur=have[0];
  bar.querySelectorAll('button').forEach(b=>b.classList.toggle('on',+b.dataset.i===cur));
  tagged.forEach(e=>e.classList.toggle('v31hide',+e.dataset.v31c!==cur));}
const st2=document.createElement('style');st2.textContent='.v31hide,html body #sheetIn#sheetIn .v31hide,html body #selInfo#selInfo .v31hide{display:none!important}';document.head.appendChild(st2);
let busy=0,obs=null;
document.addEventListener('click',e=>{const h=e.target.closest&&e.target.closest('#natBody .ezc .ezh');if(h&&!e.target.closest('button')){h.parentElement.classList.toggle('v31open');setTimeout(()=>fit(),30);}},true);
function watch(){if(!obs)return;['sheetIn','selInfo','natBody','log'].forEach(id=>{const e=$(id);if(e)obs.observe(e,{childList:true,subtree:true,attributes:true,attributeFilter:['open']});});}
function fit(){if(busy)return;busy=1;if(obs)obs.disconnect();
  try{if(!document.body.classList.contains('land'))return;
    /* marcas por clase en vez de :has(), que en Safari recalcula todo el documento */
    {const s0=$('sheetIn');if(s0)s0.classList.toggle('v31plh',!!$q(s0,':scope>.plh'));
     const nb=$('natBody'),ap=document.querySelector('.app');if(nb&&ap){const rp=$q(nb,':scope>.v31rp');
      ap.classList.toggle('v31np',rp?!!$q(nb,':scope>.v31rp.on:not([data-k=cifras])'):true);nb.classList.toggle('v31two',!!$q(nb,':scope>.prow,:scope>.mn'));}}
    const sh=$('sheet'),sin=$('sheetIn');
    if(sin&&sh&&sin.offsetHeight&&!$q(sin,':scope>.v31cats')){
      const box=$q(sin,':scope>details>.v30b')||sin;box.querySelectorAll('.v31off').forEach(x=>x.classList.remove('v31off'));sin.querySelectorAll('.v31pg').forEach(x=>x.remove());
      sin.querySelectorAll('.shx,.plh,.mpt,.ntabs').forEach(x=>x.classList.add('v31fix'));
      organize(box,false);sh.scrollTop=0;const r=sh.getBoundingClientRect();pager(box,r.bottom-8);}
    else if(sin&&sh&&sin.offsetHeight){const pane=$q(sin,':scope>.v31tiles.on');if(pane)pager(pane,sh.getBoundingClientRect().bottom-8);}
    const si=$('selInfo');if(si){const card=si.parentElement,box=$q(si,':scope>details>.v30b');card.classList.toggle('v31selbox',!!box);
      if(box&&si.offsetHeight){organize(box,true);const r=card.getBoundingClientRect();
        pager(box,r.bottom-20,'.scn,.v31fix,.v31pg');}}
    /* fichas Personaje / País */
    const app=document.querySelector('.app');if(app&&app.offsetHeight){app.scrollTop=0;const bt=app.getBoundingClientRect().bottom-10;
      let host=null;if(document.body.classList.contains('vpa')){const nb=$('natBody');if(nb)host=$q(nb,':scope>.v31rp.on')||nb;}else if(app.dataset.v31==='hist')host=$('log');
      app.querySelectorAll('#natBody .v31pg,#log>.v31pg').forEach(x=>x.remove());app.querySelectorAll('#natBody .v31off,#log .v31off').forEach(x=>x.classList.remove('v31off'));
      if(host)pager(host,bt);}
  }catch(e){console.warn('v31b',e);}finally{busy=0;if(obs){obs.takeRecords();watch();}}}
let tm=0;const later=()=>{if(tm)return;tm=requestAnimationFrame(()=>{tm=0;const t=performance.now();fit();window.V31T=(window.V31T||[]);V31T.push(Math.round(performance.now()-t));});};
const later2=later;
document.addEventListener('click',e=>{const t=e.target;if(t&&t.closest&&t.closest('.v31vt,.v31sub,.v31cats,#natTabs,#viewTabs,.bottom,#topCard'))later2();},true);
{const _rv=renderView;renderView=function(){const r=_rv.apply(this,arguments);later2();return r;};}
obs=new MutationObserver(later);watch();
addEventListener('resize',later);
{const _o=openSheetRaw;openSheetRaw=function(){const r=_o.apply(this,arguments);later2();return r;};}
{const _r=renderSel;renderSel=function(){const r=_r.apply(this,arguments);later2();return r;};}
})();
