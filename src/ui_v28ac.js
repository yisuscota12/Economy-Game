/* ===== v2.8ac: historial de decisiones en la ficha de Personaje =====
   Cada clic dentro de una hoja o un modal que deja entradas nuevas en el registro (P.log)
   las marca como decisión (d:1). Avanzar el tiempo no cuenta: sus botones están fuera de #sheetIn y #modal. */
// Logros y desbloqueos también caen en el mismo clic; no son decisiones.
const esDecision=x=>x.c!=='age'&&!/^(🎯|🔓)/.test(x.t||'');
document.addEventListener('click',e=>{
  try{
    if(!P||!P.log)return;
    const t=e.target&&/** @type {Element} */(e.target).closest?/** @type {Element} */(e.target).closest('#sheetIn button, #modal button'):null;
    if(!t)return;
    const ref=P.log.length?P.log[P.log.length-1]:null;
    setTimeout(()=>{
      const L=P.log;const i=ref?L.indexOf(ref):-1;
      for(let k=i+1;k<L.length;k++){if(esDecision(L[k]))L[k].d=1;}
      if(!ref)for(const x of L)if(esDecision(x))x.d=1;
    },0);
  }catch(err){}
},true);
function showDecisions(){
  const L=(P&&P.log)||[];
  const list=L.filter(x=>x.d).slice(-30).reverse();
  const items=list.length?list.map(x=>`<div style="display:flex;justify-content:space-between;gap:10px;padding:8px 0;border-bottom:1px solid rgba(255,255,255,.08)"><div><small style="opacity:.6">${x.y} · ${x.a} años</small><div>${x.t}</div></div></div>`).join('')
    :'<div class="hint">Aún no hay decisiones registradas. Las que tomes a partir de ahora aparecerán aquí.</div>';
  openSheet(`<h3>Tus decisiones</h3><div class="hint">Las últimas ${Math.min(30,list.length)} que tomaste.</div>`+items);
}
{const _v28acRL=renderLog;renderLog=function(p){const r=_v28acRL(p);try{
  const lg=$('log');if(!lg||document.getElementById('v28acBtn'))return r;
  const b=document.createElement('button');b.id='v28acBtn';b.className='item';
  b.innerHTML='<span><div class="t">📜 Tus decisiones</div><div class="s">Lo que elegiste, con año y edad</div></span>';
  b.onclick=showDecisions;lg.parentElement.insertBefore(b,lg);
  }catch(err){}return r;};}
