/* ===== v2.8t — menú «Más» más simple (solo presentación) =====
   Las opciones avanzadas (Bolsa, Fútbol, Ambición, Dinastía, Salud de la economía) quedan plegadas tras «Ver todo».
   Ninguna opción se quita: siguen en el mismo sitio y con el mismo nombre. */
const V28T_ADV=/Bolsa de valores|Fútbol mundial|Ambición y logros|Dinastía y herencia|Salud de la economía/;
function v28tMore(){
  const B=$('sheetIn');if(!B)return;
  const adv=[...B.querySelectorAll('.item')].filter(e=>V28T_ADV.test(e.textContent)&&!e.dataset.v28t);
  if(!adv.length)return;
  let more=B.querySelector('[data-v28tall]');
  adv.forEach(e=>{e.dataset.v28t='1';e.style.display='none';});
  if(!more){
    more=document.createElement('button');more.className='item';more.dataset.v28tall='1';/** @type {HTMLElement} */(more)._adv=[];
    more.onclick=()=>{/** @type {HTMLElement} */(more)._adv.forEach(e=>e.style.display='');more.remove();};
    adv[adv.length-1].after(more);
  }
  /** @type {HTMLElement} */(more)._adv.push(...adv);
  more.innerHTML=`<span><div class="t">Ver todo (${/** @type {HTMLElement} */(more)._adv.length})</div><div class="s">Bolsa, fútbol, logros, dinastía y salud de la economía</div></span>`;
}
{const _oM=openSheetRaw;openSheetRaw=function(h,bd){const r=_oM(h,bd);try{if(typeof h==='string'&&h.indexOf('<h3>Más</h3>')>=0){v28tMore();setTimeout(v28tMore,60);}}catch(e){console.warn('v28t más',e);}return r;};}
/* Nombre del modo activo siempre visible en el mapa (la leyenda ya lo muestra cuando tiene escala; aquí, los demás modos). */
setInterval(()=>{try{const L=$('mLeg');if(!L||typeof MMODE==='undefined'||!MODES_MAP[MMODE])return;
  if(L.innerHTML.trim()===''){L.innerHTML=`<span>${MODES_MAP[MMODE].n}</span>`;L.style.display='block';}}catch(e){}},700);
