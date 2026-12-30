/* ===== v3.1a — tema «Vivo» (colores alegres), portada «Fiesta» y creación de vida por pestañas sin desplazarse =====
   Solo interfaz: no toca reglas, motor, guardado ni worker. Se carga al final (después de ui_v30c.js). */
(function(){
THEMES.vivo=['🎉 Vivo','Colores alegres: rojo coral, azul, amarillo y turquesa'];
COVERS.fiesta=['🎉','Fiesta'];
const V='html[data-theme=vivo]';
const st=document.createElement('style');st.id='st31a';st.textContent=`
${V}{--bg:#fff3d9;--card:#ffffff;--card2:#eef5ff;--line:#c9d9f2;--line2:#b4c9ec;--ink:#1c2247;--ink2:#2b325c;--mut:#566089;--gold:#c02f22;--act:#ffc928;--act-ink:#2b1a00;
 --teal:#0b7a70;--red:#c8243a;--green:#1c7a3d;--blue:#1763c6;--sel-bg:#ffe9e5;--sel-line:#e8433a;--well:#f4f8ff;--glass:rgba(255,255,255,.97);
 --g-mat:rgba(255,255,255,.94);--g-line:rgba(23,99,198,.28);--g-ink:#1c2247;--g-mut:#566089;--g-acc:#c02f22;--v6bar:rgba(255,255,255,.95);--v3g:rgba(255,255,255,.93);--v4gb:rgba(255,255,255,.9);--v5gb:rgba(255,255,255,.86)}
${V} .btn,${V} .item,${V} .opt,${V} .ntabs button,${V} .chips button{box-shadow:0 2px 0 rgba(23,60,130,.14)}
${V} .modal,${V} .sheet{border:2px solid #1763c6;background:var(--card);color:var(--ink)}
${V} input,${V} select{background:#fff;color:var(--ink);border-color:var(--line2)}
${V} .ntabs button.on,${V} .chips button.on{background:#e8433a!important;color:#fff!important;border-color:#e8433a!important;box-shadow:0 3px 0 #a92d26}
${V} #ageBtn,${V} .btn.gold{box-shadow:0 4px 0 #c98f00}
/* superficies que los módulos anteriores fijan en oscuro */
${V} body.land .modal.modal,${V} body.land .sheet.sheet{background:#fffdf7!important;color:var(--ink);border:2px solid #1763c6!important}
${V} body.land .bottom.bottom.bottom{background:#fff!important;border:2px solid #1763c6!important}
${V} .v5ng .sect{background:transparent}
${V} .v5ng .v5a{background:var(--card2)!important;border:0;padding:6px 8px}
${V} .plh .plx,${V} .plh .plx *{color:#1763c6!important}
${V} .card.topc{--ink:#fff;--ink2:#eef2f7;--mut:#d3dbe6;--green:#6ee7a0;--card:rgba(20,30,70,.55);--card2:rgba(20,30,70,.55);--gold:#ffd93b}
${V} #mapWrap #bnBar .bn,${V} #mapWrap #bnBar .bn b{color:#1c2247!important;text-shadow:none!important}
${V} body.land .bottom .in{background:transparent!important}
${V} .i,${V} [data-help]{color:#1763c6}
${V} #sheetIn .pla.v4ab,${V} #sheetIn .pla.v4ab button,${V} #sheetIn .pla.v4ab button *{color:var(--ink)!important;opacity:1!important}
/* íconos: fichas de color */
${V} .nav svg,${V} .shx svg,${V} #v5per svg{color:inherit}
${V} .nav .ic,${V} .nav>svg,${V} .nav>i{display:inline-flex;align-items:center;justify-content:center;box-sizing:content-box;padding:3px;border-radius:9px;background:#1763c6;color:#fff!important}
${V} .nav:nth-of-type(4n+2) .ic,${V} .nav:nth-of-type(4n+2)>svg{background:#e8433a}
${V} .nav:nth-of-type(4n+3) .ic,${V} .nav:nth-of-type(4n+3)>svg{background:#0b8f82}
${V} .nav:nth-of-type(4n) .ic,${V} .nav:nth-of-type(4n)>svg{background:#8a3fd1}
/* barras de desplazamiento ocultas en todo el juego (se sigue pudiendo deslizar con el dedo) */
*{scrollbar-width:none}*::-webkit-scrollbar{display:none}
/* ---------- portada «Fiesta» ---------- */
#cover.cv-fiesta{background:radial-gradient(circle at 50% 18%,#ffdf5a 0,#ffb02e 16%,#ff5d73 46%,#8a3fd1 74%,#1763c6 100%)!important}
#cover.cv-fiesta #cvC,#cover.cv-fiesta .cv-shade{display:none}
#cover.cv-fiesta::before{content:'';position:absolute;left:-50%;top:-80%;width:200%;height:200%;background:repeating-conic-gradient(from 0deg at 50% 50%,rgba(255,255,255,.14) 0 9deg,transparent 9deg 18deg);animation:v31spin 90s linear infinite;pointer-events:none}
@keyframes v31spin{to{transform:rotate(360deg)}}
.cv-fiesta .cv-logo{background:none;color:#fff;-webkit-text-fill-color:#fff;filter:drop-shadow(0 5px 0 #b3261e) drop-shadow(0 8px 14px rgba(0,0,0,.3))}
.cv-fiesta .cv-glb{stroke:#ffd93b}.cv-fiesta .cv-tag{color:#fff;font-weight:800;text-shadow:0 2px 0 rgba(90,20,90,.55)}
.cv-fiesta .cv-b{background:#fff;color:#1c2247;border:0;box-shadow:0 4px 0 rgba(30,20,90,.35)}
.cv-fiesta .cv-b.gold,.cv-fiesta .cv-cont{background:#ffd93b;color:#2b1a00;border:0;box-shadow:0 5px 0 #b97f00}
.cv-fiesta .cv-fact{background:rgba(255,255,255,.95);color:#1c2247;border:0}.cv-fiesta .cv-fl{color:#c02f22}.cv-fiesta .cv-fs{color:#566089}
.cv-fiesta .cv-sl,.cv-fiesta .cv-foot,.cv-fiesta .cv-lang .f{color:#fff}
.cv-fiesta .cv-lang select,.cv-fiesta .cv-chips button{background:#fff;color:#1c2247;border-color:transparent}
.cv-fiesta .cv-chips button.on{background:#e8433a!important;color:#fff!important;-webkit-text-fill-color:#fff;box-shadow:none;border-color:#fff}
html.v4lt #cover.cv-fiesta::before{animation:none}
@media (prefers-reduced-motion:reduce){#cover.cv-fiesta::before{animation:none}}
@media (orientation:landscape) and (max-height:500px){
 #cover.cv-fiesta .cv-in{max-width:none;flex-direction:row;align-items:center;gap:18px;padding:10px calc(18px + env(safe-area-inset-right)) 10px calc(18px + env(safe-area-inset-left))}
 .cv-fiesta .cv-mid{flex:1}.cv-fiesta .cv-act{flex:1;max-width:420px;max-height:100%;overflow-y:auto;gap:6px}
 .cv-fiesta .cv-logo{font-size:clamp(34px,7vw,60px)}.cv-fiesta .cv-b{padding:9px 12px;font-size:14px}.cv-fiesta .cv-fact{min-height:0;padding:6px 10px}.cv-fiesta .cv-fs,.cv-fiesta .cv-sl{display:none}.cv-fiesta .cv-ft{font-size:12px}}
#cover.cv-fiesta .cv-b:not(.gold){background:#fff!important;color:#1c2247!important}
#cover.cv-fiesta .cv-b.gold,#cover.cv-fiesta #cvNew{background:#ffd93b!important;color:#2b1a00!important;box-shadow:0 5px 0 #b97f00!important}
#cover.cv-fiesta #cvFact{background:rgba(255,255,255,.95)!important;color:#1c2247!important}
#cover.cv-fiesta #cvFact .cv-fl{color:#c02f22!important}#cover.cv-fiesta #cvFact .cv-fs{color:#566089!important}
#cover.cv-fiesta .cv-chips button{background:#fff!important;color:#1c2247!important}
#cover.cv-fiesta .cv-chips button.on{background:#e8433a!important;color:#fff!important}
#cover.cv-fiesta .cv-logo,#cover.cv-fiesta .cv-logo *{color:#fff!important;-webkit-text-fill-color:#fff}
#cover.cv-fiesta .cv-logo{filter:drop-shadow(0 5px 0 #b3261e)}
#cover.cv-fiesta .cv-glb,#cover.cv-fiesta .cv-glb *{stroke:#ffd93b!important}
#cover.cv-fiesta .cv-tag,#cover.cv-fiesta .cv-sl{color:#fff!important}
/* ---------- creación de vida por pestañas ---------- */
.modal.on.v31ng{display:flex!important;flex-direction:column;overflow:hidden!important;padding:8px 12px 0!important}
.v31ng>.v5h{flex:0 0 auto;padding-right:34px;background:transparent!important}
.v31tabs{display:flex;gap:6px;margin:4px 0 6px}.v31tabs button{flex:1;min-height:32px;border-radius:12px;border:2px solid transparent;font-weight:800;font-size:13.5px;color:#fff;background:#1763c6;opacity:.6}
.v31tabs button:nth-child(2){background:#e8433a}.v31tabs button:nth-child(3){background:#0b8f82}.v31tabs button:nth-child(4){background:#8a3fd1}
.v31tabs button.on{opacity:1;border-color:var(--act);box-shadow:0 3px 0 rgba(0,0,0,.25)}
.v31body{flex:1 1 auto;min-height:0;overflow-y:auto}.v31p{display:none}.v31p.on{display:block;animation:cvIn .25s both}
.v31p[data-p=tu].on .v5a{display:grid;grid-template-columns:1fr 1fr;column-gap:10px}.v31p[data-p=tu] .v5a>*{grid-column:1/-1}.v31p[data-p=tu] .v5a>.sect{display:none}
.v31look{display:grid;grid-template-columns:86px minmax(0,1fr);gap:10px}.v31look .v26f-prev{flex-direction:column;align-items:center;margin:0;background:var(--card2);border-radius:14px;padding:4px}
.v31p .v26f-prev svg{width:52px;height:52px}.v31p .v26f-prev svg.v26g-body{width:52px;height:104px}
.v31sub{display:flex;gap:6px;margin-bottom:6px}.v31sub button{flex:1;min-height:30px;border-radius:999px;border:2px solid var(--line2);background:var(--card);color:var(--ink);font-weight:800;font-size:12.5px}
.v31sub button.on{background:var(--act);color:var(--act-ink);border-color:var(--act)}
.v31g{display:none;grid-template-columns:repeat(auto-fit,minmax(300px,1fr));gap:2px 12px}.v31g.on{display:grid}.v31g .v26f-row{margin:0 0 4px;gap:4px;align-items:center}.v31g .v26f-row .lb{flex:0 0 62px}
.v31ng .v26f-sw{width:28px;height:28px;flex:0 0 28px;border-color:rgba(0,0,0,.2)}
.v31ng .v26f-tx{height:28px;min-width:26px;padding:0 6px;background:var(--card2);color:var(--ink);border-color:var(--line2)}.v31ng .v26f-tx.on{background:#1763c6;color:#fff;border-color:#1763c6}
.v31ng>.v5ft{flex:0 0 auto;position:static;margin:4px -12px 0;padding-top:6px!important;padding-bottom:max(6px,env(safe-area-inset-bottom))!important}
.v31ng>.v5ft #sGo{min-height:38px;padding-top:7px;padding-bottom:7px}
.v31p[data-p=game] .sect{display:none}.v31p[data-p=game] .v5b{padding:0;margin:0;border:0;background:transparent!important}.v31p[data-p=game] .modes{margin:0 0 3px}.v31p[data-p=game] .modes>*{min-height:32px;padding:5px}
.v31p[data-p=game] #v5dl,.v31p[data-p=game] #v5dg{font-size:11px;line-height:1.25;margin:0 0 4px}
`;document.head.appendChild(st);

/* La primera vez se activa el aspecto nuevo; en Ajustes y en la portada se puede volver a cualquier otro. */
try{if(!CFG.v31){CFG.v31=1;CFG.theme='vivo';CFG.cover='fiesta';saveCfg();}applyTheme();}catch(e){console.warn('v31a tema',e);}

const G3={cara:['😀 Rostro',['sk','ey','hc','hs','bd','gl']],cuerpo:['💪 Cuerpo',['bh','bk','bm']],ropa:['👕 Ropa',['sh','pr','tt','ac']]};
function v31Start(){const m=$('modal');if(!m||!m.classList.contains('on')||!m.classList.contains('v5ng')||m.querySelector('.v31tabs'))return;
  const a=m.querySelector('.v5a'),b=m.querySelector('.v5b'),g=m.querySelector('.v5g'),mo=m.querySelector('details.v5mo'),box=m.querySelector('#v26fBox'),ft=m.querySelector('.v5ft');
  if(!a||!b||!g||!ft)return;
  const tabs=document.createElement('div');tabs.className='v31tabs';const body=document.createElement('div');body.className='v31body';
  const add=(k,label,nodes)=>{const t=document.createElement('button');t.type='button';t.dataset.t=k;t.textContent=label;tabs.appendChild(t);
    const p=document.createElement('div');p.className='v31p';p.dataset.p=k;nodes.forEach(n=>{if(n)p.appendChild(n);});body.appendChild(p);
    t.onclick=()=>{tabs.querySelectorAll('button').forEach(x=>x.classList.toggle('on',x===t));body.querySelectorAll('.v31p').forEach(x=>x.classList.toggle('on',x===p));body.scrollTop=0;};};
  let look=null;
  if(box){look=document.createElement('div');look.className='v31look';const prev=box.querySelector('#v26fPrev'),right=document.createElement('div');
    const sub=document.createElement('div');sub.className='v31sub';right.appendChild(sub);const used=new Set();
    Object.entries(G3).forEach(([k,[label,keys]],i)=>{const t=document.createElement('button');t.type='button';t.textContent=label;const pane=document.createElement('div');pane.className='v31g';
      keys.forEach(key=>{const el=box.querySelector(`[data-v26k="${key}"]`);const row=el&&el.closest('.v26f-row');if(row){pane.appendChild(row);used.add(row);}});
      sub.appendChild(t);right.appendChild(pane);if(!i){t.classList.add('on');pane.classList.add('on');}
      t.onclick=()=>{sub.querySelectorAll('button').forEach(x=>x.classList.toggle('on',x===t));right.querySelectorAll('.v31g').forEach(x=>x.classList.toggle('on',x===pane));};});
    box.querySelectorAll('.v26f-row').forEach(row=>{if(!used.has(row))right.querySelector('.v31g').appendChild(row);});
    look.id='v26fBox';if(prev)look.appendChild(prev);look.appendChild(right);box.remove();}
  add('tu','👤 Tú',[a]);if(look)add('look','🎨 Aspecto',[look]);add('game','🎯 Partida',[b]);
  const cc=m.querySelector('.v5c');if(mo){mo.open=true;}add('more','⚙️ Más',[cc,mo]);
  g.remove();m.insertBefore(tabs,ft);m.insertBefore(body,ft);m.classList.add('v31ng');
  tabs.firstChild.click();}
{const _st=showStart;showStart=function(){const r=_st.apply(this,arguments);try{v31Start();}catch(e){console.warn('v31a inicio',e);}return r;};}
{const _sm=showModal;showModal=function(){try{const m=$('modal');if(m)m.classList.remove('v31ng');}catch(e){}return _sm.apply(this,arguments);};}

/* ---------- fichas Personaje y País por pestañas ---------- */
const st2=document.createElement('style');st2.textContent=`
.v31vt{display:none}
body.land .app>.v31vt{display:flex;gap:6px;margin:0;position:sticky;top:0;z-index:6}
.v31vt button{flex:1;min-height:30px;border-radius:999px;border:2px solid var(--line2);background:var(--card);color:var(--ink);font-weight:800;font-size:12.5px}
.v31vt button.on{background:#e8433a;border-color:#e8433a;color:#fff}
body.land .app>.ibrow{display:none}
body.land .app[data-v31=estado] .v31hist,body.land .app[data-v31=vida] .v31main,body.land .app[data-v31=vida] #natView,body.land .app[data-v31=hist] .v31main,body.land .app[data-v31=hist] #natView{display:none!important}
body.land .app[data-v31=vida] .v31hist>#log,body.land .app[data-v31=hist] .v31hist>button{display:none!important}
body.land #natTabs{display:grid!important;grid-template-columns:repeat(5,minmax(0,1fr));gap:4px;overflow:visible!important}
body.land #natTabs button{min-height:26px!important;padding:2px!important;font-size:11px!important;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
body.land #natView .v4th{display:none}
body.land #natView .ibrow{display:none}
body.land .v31sub{margin:6px 0}
body.land #natBody .ngrid{grid-template-columns:repeat(3,minmax(0,1fr))!important;gap:4px}
body.land #natBody .ngrid .nst{padding:4px 6px}
.v31rp{display:none}.v31rp.on{display:block}
body.land.vpa .app>.v31vt,body.land.vpa .app>.v31hist{display:none!important}
body.land.vpa .app>#natView{display:block!important}
body.land .v31vt{background:var(--bg);padding:2px 0;border-radius:999px}
body.land .app>#topCard .title-chip{display:none}
body.land .app>#topCard .top,body.land .app>#topCard .ntop{padding-top:6px!important;padding-bottom:6px!important;min-height:0}
body.land .app>#topCard{min-height:0!important}
body.land .app>#topCard .sub,body.land .app>#topCard .y{font-size:11px;line-height:1.25;margin:0}
body.land .app[data-v31=vida] .v31hist{display:grid;grid-template-columns:1fr 1fr;gap:6px;padding:8px}
body.land .app[data-v31=vida] .v31hist>button{margin:0;height:100%}
body.land .app .v31hist #log .lg.big{font-size:14px!important;line-height:1.35;padding:6px 0}
body.land #natView #natBody+*,body.land #natView{padding-top:6px}
body.land #v4np.v4mt{display:grid!important;grid-template-columns:repeat(4,minmax(0,1fr));gap:4px;overflow:visible!important}
body.land #v4np.v4mt>*{min-width:0!important;padding:4px 5px!important}
body.land #v4np.v4mt b{font-size:12px!important;white-space:nowrap}
`;document.head.appendChild(st2);
const VT=[['estado','📊 Estado'],['vida','📜 Decisiones'],['hist','📰 Historia']];
let v31res='cifras';
function v31Panel(){const app=document.querySelector('.app'),top=$('topCard');if(!app||!top||top.parentNode!==app)return;
  let bar=app.querySelector(':scope>.v31vt');
  if(!bar){bar=document.createElement('div');bar.className='v31vt';VT.forEach(([k,t])=>{const b=document.createElement('button');b.type='button';b.dataset.k=k;b.textContent=t;
      b.onclick=()=>{app.dataset.v31=k;bar.querySelectorAll('button').forEach(x=>x.classList.toggle('on',x===b));app.scrollTop=0;};bar.appendChild(b);});
    top.after(bar);app.dataset.v31='estado';bar.firstChild.classList.add('on');}
  app.querySelectorAll(':scope>.card').forEach(c=>{if(c===top||c.id==='natView'||c.classList.contains('mapcard'))return;const h=!!c.querySelector('#log');c.classList.toggle('v31hist',h);c.classList.toggle('v31main',!h);});}
function v31Res(){const body=$('natBody');if(!body||VIEW.v!=='pa'||VIEW.tab!=='res'||body.querySelector(':scope>.v31sub'))return;
  const kids=[...body.children];if(!body.querySelector(':scope>.ngrid'))return;
  const panes={cifras:[],gob:[]},guia=[];let cur='cifras';
  kids.forEach(n=>{if(n.classList.contains('ezc')){guia.push(n);return;}if(n.classList.contains('sect'))cur='gob';panes[cur].push(n);});
  const sub=document.createElement('div');sub.className='v31sub';body.appendChild(sub);
  [['cifras','🔢 Cifras',panes.cifras],['gob','🏛️ Gobierno',panes.gob],['guia','🌱 Guía',guia]].filter(x=>x[2].length).forEach(([k,t,nodes])=>{
    const b=document.createElement('button');b.type='button';b.textContent=t;sub.appendChild(b);
    const p=document.createElement('div');p.className='v31rp';p.dataset.k=k;nodes.forEach(n=>p.appendChild(n));body.appendChild(p);
    const show=()=>{v31res=k;sub.querySelectorAll('button').forEach(x=>x.classList.toggle('on',x===b));body.querySelectorAll(':scope>.v31rp').forEach(x=>x.classList.toggle('on',x===p));};
    b.onclick=show;if(k===v31res)show();});
  if(!body.querySelector(':scope>.v31rp.on'))sub.firstChild.click();}
{const _rv=renderView;renderView=function(){const r=_rv.apply(this,arguments);try{v31Panel();v31Res();}catch(e){console.warn('v31a ficha',e);}return r;};}
{const _r=render;render=function(){const r=_r.apply(this,arguments);try{v31Panel();}catch(e){console.warn('v31a ficha',e);}return r;};}

/* ---------- v3.1b: menú Más en mosaico, listas en dos columnas y colores del mapa ---------- */
const st3=document.createElement('style');st3.textContent=`
${V} body{background:linear-gradient(150deg,#7ec8ff 0,#b9a7ff 55%,#ffb3a7 100%) fixed!important}
${V} .ib,${V} .item .ib{background:#1763c6!important;color:#fff!important;border-color:#1763c6!important}
${V} .shx .hm{width:auto!important;max-width:none!important;white-space:nowrap;background:#ffc928!important;color:#2b1a00!important;border-color:#c98f00!important;font-weight:800}
${V} button.v26h-mas{background:#8a3fd1!important;border:2px solid #fff!important;color:#fff!important;box-shadow:0 3px 0 #5d2394;opacity:1}
${V} #ezTip{background:#fff!important;border:2px solid #ffc928!important;border-radius:14px}
${V} #ezTip .ezl{color:#c02f22!important}
body.land #ezTip{max-width:min(62vw,520px);margin-right:auto!important;font-size:12px}
${V} #bnBar svg{color:#1763c6!important}${V} #bnBar .bn:nth-child(2) svg{color:#1c7a3d!important}${V} #bnBar .bn:nth-child(3) svg{color:#8a3fd1!important}${V} #bnBar .bn:nth-child(4) svg{color:#e8433a!important}
/* listas de opciones: dos columnas e icono en ficha de color */
body.land #sheetIn{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));column-gap:6px;align-content:start}
body.land #sheetIn>*{grid-column:1/-1;min-width:0}
body.land #sheetIn>button.item{grid-column:auto;margin:3px 0}
${V} .item .t svg{box-sizing:content-box;padding:4px;border-radius:9px;background:#1763c6;color:#fff!important;vertical-align:middle;margin-right:4px}
${V} .item:nth-of-type(4n+2) .t svg{background:#e8433a}${V} .item:nth-of-type(4n+3) .t svg{background:#0b8f82}${V} .item:nth-of-type(4n) .t svg{background:#8a3fd1}
.v31cats{display:flex;gap:6px;margin:4px 0 8px}
.v31cats button{flex:1;min-height:34px;border-radius:12px;border:0;color:#fff;font-weight:800;font-size:12.5px;opacity:.78;background:var(--c)}
.v31cats button.on{opacity:1;box-shadow:0 0 0 2px #fff,0 0 0 4px var(--c)}
.v31tiles{display:none;grid-template-columns:repeat(3,minmax(0,1fr));gap:8px}.v31tiles.on{display:grid}
.v31tiles>.item{position:relative}
html body #sheetIn#sheetIn .v31tiles>button.item{display:flex!important;flex-direction:column!important;align-items:center!important;justify-content:center!important;gap:4px;min-height:86px!important;height:auto!important;margin:0!important;padding:8px 4px!important;text-align:center!important;border:2px solid var(--c)!important;border-radius:16px!important;background:#fff!important}
html body #sheetIn#sheetIn .v31tiles>button.item[style*="none"]{display:none!important}
html body #sheetIn#sheetIn .v31tiles .item .s{display:none!important}
html body #sheetIn#sheetIn .v31tiles .item>span:not(.ib){display:flex;flex-direction:column;align-items:center;flex:0 0 auto}
html body #sheetIn#sheetIn .v31tiles .item .t{display:flex!important;flex-direction:column!important;align-items:center!important;gap:5px;font-size:12px!important;line-height:1.15;color:var(--ink)}
html body #sheetIn#sheetIn .v31tiles .item .t svg{width:24px!important;height:24px!important;padding:8px;border-radius:14px;background:var(--c)!important;margin:0!important}
html body #sheetIn#sheetIn .v31tiles .item>.ib{position:absolute;top:4px;right:4px;margin:0;width:16px;height:16px;font-size:10px}
html body #sheetIn#sheetIn .v31tiles>button.item.ezlk{grid-column:1/-1;min-height:0!important}
html body #sheetIn#sheetIn .v31tiles>button.item.ezlk .s{display:block!important;font-size:10.5px}
${V} .ezc .ezh,${V} .ezc .ezh span,${V} .ezc .ezh button{color:#9a5b00!important}
html body #sheetIn#sheetIn .v31tiles .item .t .v31e{font-style:normal;font-size:24px;line-height:1;width:44px;height:44px;display:flex;align-items:center;justify-content:center;border-radius:14px;background:var(--c);color:#fff}
body.land #sheetIn .v30b{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:6px;align-content:start}
body.land #sheetIn .v30b>*{grid-column:1/-1;min-width:0}
body.land #sheetIn .v30b>button.item{grid-column:auto;margin:0;padding:8px 9px;border-radius:14px;border-left:5px solid #1763c6}
body.land #sheetIn .v30b>button.item:nth-of-type(4n+2){border-left-color:#e8433a}body.land #sheetIn .v30b>button.item:nth-of-type(4n+3){border-left-color:#0b8f82}body.land #sheetIn .v30b>button.item:nth-of-type(4n){border-left-color:#8a3fd1}
body.land #sheetIn .v30b .item .t{font-size:13px}body.land #sheetIn .v30b .item .s{font-size:10.5px;line-height:1.25}
`;document.head.appendChild(st3);
const CCOL=['#1c7a3d','#e8433a','#1763c6','#8a3fd1','#0b8f82'];
function v31Loose(){const b=$('sheetIn');if(!b||!b.querySelector('.v31cats'))return;const last=[...b.querySelectorAll(':scope>.v31tiles')].pop();if(last)b.querySelectorAll(':scope>.item').forEach(x=>last.appendChild(x));}
function v31More(){const b=$('sheetIn');if(!b||b.querySelector('.v31cats'))return;
  const groups=[];let g=null;
  [...b.children].forEach(n=>{if(n.classList.contains('sect')){g={head:n,items:[]};groups.push(g);}else if(g&&n.classList.contains('item'))g.items.push(n);});
  const use=groups.filter(x=>x.items.some(i=>i.style.display!=='none'));if(use.length<2)return;
  const cats=document.createElement('div');cats.className='v31cats';use[0].head.before(cats);let last=cats;
  use.forEach((gr,i)=>{const t=document.createElement('button');t.type='button';t.textContent=gr.head.textContent.trim();t.style.setProperty('--c',CCOL[i%CCOL.length]);cats.appendChild(t);
    const pane=document.createElement('div');pane.className='v31tiles';pane.style.setProperty('--c',CCOL[i%CCOL.length]);gr.items.forEach(x=>{x.classList.remove('v4hid');pane.appendChild(x);});last.after(pane);last=pane;gr.head.remove();
    t.onclick=()=>{V31_CAT=i;cats.querySelectorAll('button').forEach(x=>x.classList.toggle('on',x===t));b.querySelectorAll('.v31tiles').forEach(x=>x.classList.toggle('on',x===pane));};});
  groups.filter(x=>!use.includes(x)).forEach(x=>x.head.style.display='none');
  (cats.children[V31_CAT]||cats.firstChild).click();}
let V31_CAT=0;
/* el emoji inicial de cada título pasa a ser un icono grande (el texto completo no cambia) */
function v31Icons(){$('sheetIn').querySelectorAll('.v31tiles .item .t').forEach(t=>{if(t.querySelector('.v31e'))return;const n=t.firstChild;if(!n||n.nodeType!==3)return;
  const m=n.nodeValue.match(/^\s*((?:\p{Extended_Pictographic}|\u200d|\ufe0f)+)/u);const i=document.createElement('i');i.className='v31e';i.textContent=m?m[1]:(t.closest('#mFin')?'💰':'⭐');if(m)n.nodeValue=n.nodeValue.slice(m[0].length);t.insertBefore(i,n);});}
{const el=$('sheetIn');if(el)new MutationObserver(()=>{if(el.querySelector(':scope>.v31tiles')&&el.querySelector(':scope>.item')){v31Loose();v31Icons();}}).observe(el,{childList:true});}
{const btn=$('nMore');if(btn){const prev=btn.onclick;btn.onclick=function(){const r=prev&&prev.apply(this,arguments);try{v31More();v31Loose();v31Icons();}catch(e){console.warn('v31b más',e);}return r;};}}
})();
