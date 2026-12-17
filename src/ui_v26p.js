/* ===== v2.6p — lentes de la ficha de provincia: Bioma, Clima (Köppen) y Cobertura del suelo =====
   Solo interfaz: añade tres modos al selector del mapa (usan MODES_MAP, LEG y provColor del propio mapa).
   Datos: src/ficha_data.js (generado por herramientas/ficha/ficha_codificar.py).
   Fuentes: RESOLVE Ecoregions 2017 (CC BY 4.0), Beck et al. 2018 Köppen-Geiger (CC BY 4.0), ESA WorldCover 2020 (CC BY 4.0). */
const FICHA_BIO_NOM=['','Bosque húmedo tropical y subtropical','Bosque seco tropical y subtropical','Bosque de coníferas tropical y subtropical','Bosque templado caducifolio y mixto','Bosque de coníferas templado','Taiga boreal','Pastizales y sabanas tropicales','Pastizales templados','Sabanas inundadas','Pastizales y matorrales de montaña','Tundra','Bosque y matorral mediterráneo','Desierto y matorral xerófilo','Manglares'];
const FICHA_BIO_COL=['#666','#0b5d1e','#c0ca33','#6d4c41','#7cb342','#1565c0','#00838f','#f9a825','#fff59d','#80deea','#a1887f','#eeeeee','#c62828','#e8c79a','#6a1b9a'];
const FICHA_KOP_GRUPO={A:['Tropical','#1565c0'],B:['Árido','#ef6c00'],C:['Templado','#43a047'],D:['Continental','#7e57c2'],E:['Polar','#90a4ae']};
const FICHA_CUB_NOM={10:'Bosque',20:'Matorral',30:'Pastizal',40:'Cultivo',50:'Urbano',60:'Suelo desnudo',70:'Nieve y hielo',80:'Agua',90:'Humedal herbáceo',95:'Manglar',100:'Musgo y líquen'};
const FICHA_CUB_COL={10:'#006400',20:'#ffbb22',30:'#ffff4c',40:'#f096ff',50:'#fa0000',60:'#b4b4b4',70:'#f0f0f0',80:'#0064c8',90:'#0096a0',95:'#00cf75',100:'#fae6a0'};
const FICHA_IDX={};FICHA_KEYS.forEach((k,i)=>FICHA_IDX[k]=i);
const FICHA_SIN=[70,70,70];
function fichaColor(id,modo){
  const i=FICHA_IDX[id];if(i===undefined)return FICHA_SIN;
  if(modo==='bio'){const b=FICHA_BIO[i];return b?hexRGB(FICHA_BIO_COL[b]):FICHA_SIN;}
  if(modo==='clim'){const k=FICHA_KOP[i];if(k===255)return FICHA_SIN;const n=FICHA_KOP_NOMBRES[k];const g=FICHA_KOP_GRUPO[n[0]];return g?hexRGB(g[1]):FICHA_SIN;}
  const c=FICHA_CUB[i];return c===255?FICHA_SIN:hexRGB(FICHA_CUB_COL[FICHA_CUB_CLASES[c]]);
}
function hexRGB(h){const n=parseInt(h.replace('#',''),16);return [(n>>16)&255,(n>>8)&255,n&255];}
// modos nuevos en el selector del mapa
MODES_MAP.bio={n:'Bioma',ic:'🌿',mix:.66};
MODES_MAP.clim={n:'Clima (Köppen)',ic:'🌡️',mix:.66};
MODES_MAP.cub={n:'Cobertura del suelo',ic:'🛰️',mix:.66};
MODES_MAP.apo={n:'Apoyo',ic:'👍',mix:.7,lo:'0 %',hi:'100 %'};
MODES_MAP.cri={n:'Riesgo de crisis',ic:'⚠️',mix:.7,lo:'alto riesgo',hi:'bajo riesgo'};
MODES_MAP.sal={n:'Camas hospitalarias',ic:'🏥',mix:.7,lo:'0',hi:'12 por 1000'};
MODES_MAP.cor={n:'Riesgo de corrupción',ic:'⚖️',mix:.7,lo:'alto riesgo',hi:'bajo riesgo'};
MODES_MAP.inf={n:'Inflación',ic:'📈',mix:.7,lo:'15 % o más',hi:'0 %'};
LEG.bio=FICHA_BIO_NOM.slice(1).map((t,i)=>[FICHA_BIO_COL[i+1],t]);
LEG.clim=Object.values(FICHA_KOP_GRUPO).map(([t,c])=>[c,t]);
LEG.cub=FICHA_CUB_CLASES.map(c=>[FICHA_CUB_COL[c],FICHA_CUB_NOM[c]]);
// colores de provincia: el mapa llama a provColor(id); para las lentes nuevas se usan los datos de la ficha
{const _pc=provColor;provColor=function(id){if(MMODE==='bio'||MMODE==='clim'||MMODE==='cub')return fichaColor(id,MMODE);if(MMODE==='apo'||MMODE==='cri'||MMODE==='sal'||MMODE==='cor'||MMODE==='inf')return lensColor(id,MMODE);if(MMODE==='pol'&&CFG.tinte&&FICHA_IDX[id]!==undefined){const b=FICHA_BIO[FICHA_IDX[id]];const c0=_pc.apply(this,arguments);if(b&&c0){const bc=hexRGB(FICHA_BIO_COL[b]);return [0,1,2].map(j=>Math.round(c0[j]*.85+bc[j]*.15));}}return _pc.apply(this,arguments);};}
// lentes de gobierno y salud: Apoyo y Crisis salen del estado vivo del país (la caché evita recalcular el riesgo por provincia); Salud, del dato nacional de la ficha
let CRI_C=null,CRI_T=0;
function criOf(nid){const t=performance.now();if(!CRI_C||t-CRI_T>500){CRI_C={};CRI_T=t;}if(!(nid in CRI_C)){const n=G.nations[nid];CRI_C[nid]=n?hzRisk(n).v:null;}return CRI_C[nid];}
function lensColor(id,modo){const x=G.regions[id];if(!x||x.o==null)return FICHA_SIN;const n=G.nations[x.o];if(!n)return FICHA_SIN;
  if(modo==='apo'){if(n.approval==null)return FICHA_SIN;return ramp(n.approval/100);}
  if(modo==='cri'){const v=criOf(x.o);return v==null?FICHA_SIN:ramp(1-v/100);}
  if(modo==='inf'){return n.infl==null?FICHA_SIN:ramp(1-Math.min(1,Math.max(0,n.infl/15)));}
  const i=FICHA_IDX[id];if(modo==='cor'){const rv=i===undefined?255:FICHA_COR[i];return rv===255?FICHA_SIN:ramp(1-rv/100);}
  const sv=i===undefined?255:FICHA_SAL[i];return sv===255?FICHA_SIN:ramp(sv/10/12);}
// botones de las lentes en el selector del mapa
(function(){const mm=document.querySelector('.mmodes');if(!mm)return;
  [['bio','🌿','Bioma'],['clim','🌡️','Clima (Köppen)'],['cub','🛰️','Cobertura del suelo'],['apo','👍','Apoyo'],['cri','⚠️','Riesgo de crisis'],['sal','🏥','Camas hospitalarias'],['cor','⚖️','Riesgo de corrupción'],['inf','📈','Inflación']].forEach(([k,ic,t])=>{
    if(mm.querySelector(`[data-mm="${k}"]`))return;
    const x=document.createElement('button');x.dataset.mm=k;x.title=t;x.textContent=ic;
    x.onclick=e=>{e.stopPropagation();setMapMode(k);};mm.appendChild(x);});})();

// v2.6p-b: leyenda de Bioma plegable y compacta; el resto de lentes no cambian
(function(){
  const st=document.createElement('style');
  st.textContent='#mLeg .lens-i{background:none;border:0;color:inherit;font-size:12px;padding:0 4px;cursor:pointer}#mLeg.bioLeg{max-width:min(92vw,560px)}#mLeg.bioLeg .mlk{font-size:11px;line-height:1.3}#mLeg.bioLeg.collapsed .mlk{display:none}#mLeg.bioLeg>span:first-child{cursor:pointer}#mLeg.bioLeg>span:first-child::after{content:\' \\25BE\'}#mLeg.bioLeg.collapsed>span:first-child::after{content:\' \\25B8\'}';
  document.head.appendChild(st);
  const L=document.getElementById('mLeg');
  L.addEventListener('click',e=>{const q=/** @type {Element} */(e.target).closest&&/** @type {Element} */(e.target).closest('.lens-i');if(q){e.stopPropagation();hlpShow(+q.dataset.h,q);return;}if(MMODE==='bio'&&e.target===L.firstElementChild)L.classList.toggle('collapsed');});
  const _sm=setMapMode;
  const LENS_HELP={bio:HELP.findIndex(h=>h[0]==='lente:bioma'),clim:HELP.findIndex(h=>h[0]==='lente:clima'),cub:HELP.findIndex(h=>h[0]==='lente:cobertura'),apo:HELP.findIndex(h=>h[0]==='lente:apoyo'),cri:HELP.findIndex(h=>h[0]==='lente:crisis'),sal:HELP.findIndex(h=>h[0]==='lente:salud'),cor:HELP.findIndex(h=>h[0]==='lente:corrupcion'),inf:HELP.findIndex(h=>h[0]==='lente:inflacion')};
  setMapMode=function(k){_sm.apply(this,arguments);L.classList.toggle('bioLeg',k==='bio');L.classList.toggle('collapsed',k==='bio');
    const hi=LENS_HELP[k];if(hi>=0&&L.firstElementChild){const x=document.createElement('button');x.className='lens-i';x.dataset.h=hi;x.textContent='ⓘ';x.setAttribute('aria-label','ⓘ');L.firstElementChild.appendChild(x);}};
})();

// selector único de capas de la ficha: los botones individuales se ocultan y se eligen desde un solo botón 🗂️
(function(){
  const mm=document.querySelector('.mmodes');if(!mm)return;
  const GRP=['bio','clim','cub','apo','cri','sal','cor','inf'];
  const ICON={bio:'🌿',clim:'🌡️',cub:'🛰️',apo:'👍',cri:'⚠️',sal:'🏥',cor:'⚖️',inf:'📈'};
  const NAME={bio:'Bioma',clim:'Clima (Köppen)',cub:'Cobertura del suelo',apo:'Apoyo',cri:'Riesgo de crisis',sal:'Camas hospitalarias',cor:'Riesgo de corrupción',inf:'Inflación'};
  const st=document.createElement('style');
  st.textContent='.mmodes .lensHide{display:none!important}.lensPop{position:fixed;z-index:200;display:grid;grid-template-columns:1fr 1fr;gap:4px;max-height:calc(100vh - 56px);overflow-y:auto;width:max-content;padding:6px;background:#141b26;border:1px solid #2b3a4e;border-radius:12px;box-shadow:0 6px 20px rgba(0,0,0,.45)}.lensPop[hidden]{display:none}.lensPop button{background:#1b2535;color:#fff;border:0;border-radius:8px;padding:8px 12px;text-align:left;font-size:14px;cursor:pointer;white-space:nowrap}.lensPop button.on{background:#f0b429;color:#111}';
  document.head.appendChild(st);
  GRP.forEach(k=>{const b=mm.querySelector(`[data-mm="${k}"]`);if(b)b.classList.add('lensHide');});
  const g=document.createElement('button');g.dataset.mm='capas';g.className='lensGrp';g.title='Capas de la ficha';g.textContent='🗂️';
  const pop=document.createElement('div');pop.className='lensPop';pop.hidden=true;
  pop.innerHTML=GRP.map(k=>`<button data-k="${k}">${ICON[k]} ${NAME[k]}</button>`).join('');
  document.body.appendChild(pop);
  mm.appendChild(g);
  const place=()=>{const r=g.getBoundingClientRect();pop.style.left=Math.max(8,r.right-pop.offsetWidth)+'px';pop.style.bottom=(innerHeight-r.top+8)+'px';};
  g.onclick=e=>{e.stopPropagation();pop.hidden=!pop.hidden;if(!pop.hidden)place();};
  pop.onclick=e=>{const b=e.target.closest('button[data-k]');if(!b)return;e.stopPropagation();pop.hidden=true;setMapMode(b.dataset.k);};
  document.addEventListener('pointerdown',e=>{if(!pop.hidden&&!pop.contains(/** @type {Node} */(e.target))&&e.target!==g)pop.hidden=true;});
  const _s=setMapMode;
  setMapMode=function(k){_s.apply(this,arguments);const on=GRP.includes(k);g.classList.toggle('on',on);g.textContent=on?ICON[k]:'🗂️';g.title=on?NAME[k]:'Capas de la ficha';pop.querySelectorAll('button[data-k]').forEach(b=>b.classList.toggle('on',b.dataset.k===k));};
})();

// v2.6t (paso 1 del mapa pintado): tinte de bioma en el modo Política, con interruptor en Ajustes (P6)
if(CFG.tinte==null)CFG.tinte=1;
{const _ss2=showSettings;showSettings=function(){_ss2();const b=$('sheetIn');if(!b)return;const x=document.createElement('button');x.className='item';
  x.innerHTML=`<span><div class="t">Tinte de bioma: ${CFG.tinte?'visible':'oculto'}</div><div class="s">Tiñe ligeramente cada provincia con el color de su bioma en el modo Política. Sin tinte, el mapa es el de siempre.</div></span>`;
  x.onclick=()=>{CFG.tinte=CFG.tinte?0:1;saveCfg();if(typeof refreshMap==='function')refreshMap();showSettings();};
  const h3=b.querySelector('h3');if(h3)h3.after(x);};}
