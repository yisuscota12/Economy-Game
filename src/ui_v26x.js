/* ----- v2.6x: ficha de provincia con (B) fauna observada (GBIF, top 3; solo fauna, la flora espera revisión botánica)
   y (C, primera parte) bloque «Gobierno» con datos que ya existen: apoyo y inflación del país, riesgo de corrupción de la provincia.
   Fauna en atlas/fauna_v26x.json (fuera del HTML, se carga al abrir una ficha). Interruptor en Ajustes: CFG.fichaX (1 por defecto). ----- */
if(CFG.fichaX==null)CFG.fichaX=1;
let FAU=null,FAUP=null;
function fauLoad(){if(FAU)return Promise.resolve(FAU);if(FAUP)return FAUP;
  FAUP=fetch('atlas/fauna_v26x.json').then(r=>r.ok?r.json():null).then(j=>{FAU=j;return j;}).catch(()=>null).then(j=>{FAUP=null;return j;});return FAUP;}
function fichaXBar(lab,v,col,txt){return `<div class="gvx-row"><span class="gvx-lab">${lab}</span><div class="gvx-bar"><i style="width:${Math.max(0,Math.min(100,v))}%;background:${col}"></i></div><b>${txt}</b></div>`;}
function fichaXGob(id){
  const x=G.regions&&G.regions[id];const n=x&&x.o!=null&&G.nations?G.nations[x.o]:null;
  const i=FICHA_IDX[id];const cor=(typeof FICHA_COR!=='undefined'&&i!==undefined)?FICHA_COR[i]:255;
  let h='<div class="gvx-tit">Gobierno</div>';
  if(n&&n.approval!=null)h+=fichaXBar('Apoyo',n.approval,'#e0b040',Math.round(n.approval)+'%');
  if(n&&n.infl!=null)h+=fichaXBar('Inflación',Math.min(100,n.infl/15*100),n.infl>=15?'#d05040':'#6ea86e',n.infl.toFixed(1)+'%');
  if(cor!==255)h+=fichaXBar('Corrupción',cor,'#c06a3a',Math.round(cor)+'%');
  h+='<div class="gvx-src">Apoyo e inflación: del país. Corrupción: de la provincia (Banco Mundial, WGI, invertido a riesgo).</div>';
  return h;
}
function fichaXFau(id){
  if(!FAU||!FAU[id])return '<div class="gvx-src">Sin registros de fauna abiertos para esta provincia.</div>';
  return '<div class="gvx-tit">Fauna observada</div>'+FAU[id].map(([sp,en,n])=>`<div class="gvx-sp"><i>${sp}</i> <span>${en}</span> <b>${n.toLocaleString('es-MX')}</b></div>`).join('')+
    '<div class="gvx-src">GBIF (CC0 / CC BY 4.0): número de observaciones en la caja de la provincia. No es de endemismo; la caja incluye mar.</div>';
}
{const _rsX=renderSel;renderSel=function(){_rsX.apply(this,arguments);try{
  if(CFG.fichaX===0)return;
  const box=$('selInfo');if(!box||!G.sel||!RG[G.sel])return;const id=G.sel;
  const wrap=box.querySelector('.scn');if(!wrap)return;
  const x=document.createElement('div');x.className='gvx';x.innerHTML=fichaXGob(id)+'<div class="gvx-fau"></div>';
  wrap.after(x);
  fauLoad().then(()=>{ if(G.sel!==id||!x.isConnected)return; x.querySelector('.gvx-fau').innerHTML=fichaXFau(id); });
}catch(e){}};}
{const st=document.createElement('style');st.textContent=
  '.gvx{margin:0 0 10px;padding:8px 10px;border-radius:10px;background:rgba(14,22,30,.6);border:1px solid rgba(245,220,140,.18);color:#f2ead6;font:500 12px/1.35 system-ui,-apple-system,sans-serif}'+
  '.gvx-tit{font-weight:700;color:#f5dc8c;margin-bottom:4px}'+
  '.gvx-row{display:flex;align-items:center;gap:8px;margin:3px 0}.gvx-lab{width:78px;flex:none}.gvx-bar{flex:1;height:7px;border-radius:4px;background:rgba(255,255,255,.12);overflow:hidden}.gvx-bar i{display:block;height:100%}.gvx-row b{min-width:44px;text-align:right;font-variant-numeric:tabular-nums}'+
  '.gvx-sp{display:flex;gap:6px;margin:2px 0}.gvx-sp span{opacity:.8;flex:1}.gvx-sp b{font-variant-numeric:tabular-nums}'+
  '.gvx-src{margin-top:5px;font-size:10.5px;opacity:.6}';
  document.head.appendChild(st);}
/* Interruptor en Ajustes */
{const _ssX=showSettings;showSettings=function(){_ssX();const b=$('sheetIn');if(!b)return;const x=document.createElement('button');x.className='item';
  x.innerHTML=`<span><div class="t">Gobierno y fauna en la ficha: ${CFG.fichaX?'visibles':'ocultos'}</div><div class="s">Apoyo, inflación y corrupción de la provincia, y las especies más observadas (GBIF).</div></span>`;
  x.onclick=()=>{CFG.fichaX=CFG.fichaX?0:1;saveCfg();showSettings();};
  const h3=b.querySelector('h3');if(h3)h3.after(x);};}
