/* ===== v2.8c — Resumen, Gobierno, Civil y Militar se abren dentro de la ficha (solo cambia dónde se muestran) =====
   Antes sus paneles vivían en #selInfo, que la ficha tapa, y los botones no hacían nada visible.
   Ahora la ficha abre una hoja con las mismas cuatro pestañas y los mismos datos. Guardar partidas también
   se abre aquí. No cambia reglas ni datos. */
function v28cGov(rid,k){
  const box=$('selInfo');const gx=box&&box.querySelector('.gvx');
  const res=gx?gx.outerHTML:'<div class="gvx-src">Sin datos de gobierno para esta provincia.</div>';
  const pan={res:res,gob:'<div class="gvy">'+gobYHTML(rid)+'</div>',civ:'<div class="v28c-pan">'+civHTML(rid)+'</div>',mil:'<div class="v28c-pan">'+milHTML(rid)+'</div>'};
  const names=[['res','Resumen'],['gob','Gobierno'],['civ','Civil'],['mil','Militar']];
  const h=`<div class="plh"><div class="pln"><h3>${RG[rid].nm}</h3><small>Gobierno de la provincia</small></div></div>
    <div class="gvt v28c-tabs">${names.map(([q,t])=>`<button data-t="${q}" class="${q===k?'on':''}">${t}</button>`).join('')}</div>
    ${names.map(([q])=>`<div data-p="${q}" ${q===k?'':'hidden'}>${pan[q]}</div>`).join('')}
    <button class="item" id="v28cBack"><span><div class="t">‹ Volver a la ficha</div></span></button>`;
  openSheetRaw(h,b=>{
    b.querySelectorAll('[data-t]').forEach(x=>x.onclick=()=>{
      b.querySelectorAll('[data-p]').forEach(p=>{p.hidden=p.dataset.p!==x.dataset.t;});
      b.querySelectorAll('[data-t]').forEach(t=>t.classList.toggle('on',t===x));});
    b.querySelector('#v28cBack').onclick=()=>showPlace(rid,'pr');
  });
}
{const _spC=showPlace;showPlace=function(rid,tab){const r=_spC(rid,tab);try{
  const B=$('sheetIn');if(!B||!B.querySelector('.pltabs'))return r;
  const L=plLegacy().filter(y=>!y.dataset.plf);
  B.querySelectorAll('[data-pli]').forEach(x=>{const y=L[+x.dataset.pli];if(!y)return;
    const k=y.dataset.t||(y.id==='gvyBtn'?'gob':null);
    if(k)x.onclick=()=>v28cGov(PL.rid||rid,k);});
}catch(e){console.warn('v28c ficha',e);}return r;};}
/* En horizontal las migas no se fijan encima de la cabecera de la ficha: se desplazan con el contenido. */
{const st=document.createElement('style');st.id='v28cCrumbs';st.textContent='html.v3m body.land #sheetIn .shx{position:relative;top:auto;margin:0 0 6px}';document.head.appendChild(st);}
