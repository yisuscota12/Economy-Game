/* ===== v2.8x: eventos con decisión y efecto visible antes de elegir =====
   Cada opción se simula sobre una COPIA de la partida (G y P), sin tocar la partida real.
   Si el resultado cambia entre tres simulaciones, se marca como «depende del azar». */
const V28X_OFF=['toast','sfx','render','save','showModal','openSheet','openSheetRaw','die','hideModal','closeSheet','fix','flushNews'];
const V28X_SNAP=p=>({d:p.dinero,f:p.s.felicidad,s:p.s.salud,i:p.s.influencia,ap:p.s.apariencia,deb:(p.debts||[]).reduce((a,x)=>a+x.bal,0),nd:(p.debts||[]).length,casa:!!p.house,vivo:!!p.alive});
function v28xDiff(a,b){const parts=[];const r=Math.round;
  if(r(b.d-a.d))parts.push(`Dinero ${_v28wSig(r(b.d-a.d))}`);
  if(r(b.f-a.f))parts.push(`Felicidad ${r(b.f-a.f)>0?'+':'−'}${Math.abs(r(b.f-a.f))}`);
  if(r(b.s-a.s))parts.push(`Salud ${r(b.s-a.s)>0?'+':'−'}${Math.abs(r(b.s-a.s))}`);
  if(r(b.i-a.i))parts.push(`Influencia ${r(b.i-a.i)>0?'+':'−'}${Math.abs(r(b.i-a.i))}`);
  if(b.nd>a.nd)parts.push(`Deuda nueva ${fmt(b.deb-a.deb)}`);
  if(b.casa!==a.casa)parts.push(b.casa?'Obtienes casa':'Pierdes la casa');
  if(!b.vivo&&a.vivo)parts.push('⚠️ Puede costarte la vida');
  return parts.length?parts.join(' · '):'Sin cambios inmediatos';}
function v28xRun(evId,i){
  const e=EV.find(x=>x.id===evId);if(!e)return null;
  const realG=G,realP=P,n0=news.length,saved={};
  V28X_OFF.forEach(k=>{saved[k]=window[k];window[k]=()=>{};});
  let out=null;
  try{
    G=JSON.parse(JSON.stringify(realG));P=JSON.parse(JSON.stringify(realP));
    const before=V28X_SNAP(P);
    const o=e.opts(P)[i];o.go(P,natOf(P));
    out=v28xDiff(before,V28X_SNAP(P));
  }catch(err){out=null;}
  finally{G=realG;P=realP;news.length=n0;V28X_OFF.forEach(k=>{window[k]=saved[k];});}
  return out;}
function v28xPreview(i){
  const id=P.event.id;
  const a=v28xRun(id,i),b=v28xRun(id,i),c=v28xRun(id,i);
  if(a===null)return '';
  const varies=!(a===b&&b===c);
  return varies?`${a} · <i>depende del azar</i>`:a;}
{const _v28xSE=showEvent;showEvent=function(){_v28xSE();try{
  if(!P||!P.event)return;const m=$('modal');if(!m)return;
  m.querySelectorAll('.opt[data-i]').forEach(b=>{const i=+b.dataset.i;const t=v28xPreview(i);
    if(t)b.insertAdjacentHTML('beforeend',`<small class="v28xp" style="display:block;font-size:12px;opacity:.8;margin-top:3px">${t}</small>`);});
}catch(e){console.warn('v28x',e);}};}
