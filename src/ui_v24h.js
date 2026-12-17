/* ===== v2.6n (parte 2b-iv) — rutas que traza el jugador (interfaz y toques en el mapa) =====
   Ficha de cada empresa y pestaña «Agencia de transporte»: lista de sus rutas, quitar y «Trazar ruta en el mapa».
   Trazado: toca la provincia de origen y luego la de destino; al final eliges el modo (los que no cumplen salen deshabilitados con su motivo).
   Mientras el trazado está activo, onMapPick devuelve true y el toque no hace nada más. Sin trazado, no cambia nada.
   Las rutas se dibujan como líneas punteadas sobre el mapa (capa #mapOv). */
const RUT_D={on:false,a:null,own:'ag'};
let RUT_CUR=null;   // {own, idx}: empresa cuya ficha está abierta
function rutRowsHTML(own){
  return rutOwn(own).map(r=>`<div class="item"><span style="flex:1"><div class="t">${RUT_M[r.m]}: ${RG[r.a].nm} ↔ ${RG[r.b].nm}</div></span><button class="btn" data-rtx="del" data-id="${r.id}">Quitar</button></div>`).join('');
}
function rutHTML(){
  const L=rutOwn('ag');
  let h=`<div class="sect">Rutas de la agencia</div><div class="hint">Cada ruta cuesta ${RUT_P.open} USD al trazarla y ${RUT_P.mon} USD al mes. La agencia tiene ${L.length} de ${rutMaxOf('ag')}.</div>`;
  h+=rutRowsHTML('ag');
  h+=`<button class="btn gold" data-rtx="draw" data-own="ag">Trazar ruta en el mapa</button>`;
  return h;
}
// ficha de empresa: sus rutas, contador y botón para trazar
function rutBtnHTML(b){
  const g=lgBiz(b);if(!g)return '';const own='b:'+g.id;
  RUT_CUR={own,idx:bzList(P).indexOf(b)};
  return `<div class="sect">🛣️ <span>Rutas de esta empresa</span></div><div class="hint">${rutOwn(own).length} de ${rutMaxOf(own)}. Cada ruta cuesta ${RUT_P.open} USD al trazarla y ${RUT_P.mon} USD al mes.</div>`+
    rutRowsHTML(own)+`<button class="btn gold" data-rtx="draw" data-own="${own}" style="width:100%">Trazar ruta en el mapa</button>`;
}
function rutBanner(on){
  let b=document.getElementById('v24hB');
  if(!on){if(b)b.remove();return;}
  if(!b){b=document.createElement('div');b.id='v24hB';
    b.style.cssText='position:fixed;left:50%;transform:translateX(-50%);top:8px;z-index:60;background:rgba(10,16,26,.92);color:#eef3f8;border:1px solid #3a9be0;border-radius:10px;padding:6px 10px;font-size:13px;display:flex;gap:8px;align-items:center;max-width:94vw';
    b.innerHTML='<span id="v24hT"></span><button type="button" id="v24hC" style="background:none;border:0;color:#eef3f8;font-size:16px;cursor:pointer" aria-label="Cancelar">✕</button>';
    document.body.appendChild(b);
    b.querySelector('#v24hC').onclick=()=>{RUT_D.on=false;RUT_D.a=null;rutBanner(false);drawOverlay();};}
}
function rutBannerText(s){rutBanner(true);const t=document.getElementById('v24hT');if(t)t.textContent=s;}
function rutDrawStart(own){RUT_D.on=true;RUT_D.a=null;RUT_D.own=own||'ag';try{closeSheet();}catch(e){}rutBannerText('Toca la provincia de origen');}
function rutPick(id){
  if(!RUT_D.on)return false;
  if(RUT_D.a==null){RUT_D.a=id;rutBannerText('Origen: '+RG[id].nm+'. Ahora toca la de destino');return true;}
  if(id===RUT_D.a){rutBannerText('Elige una provincia distinta de la de origen');return true;}
  const a=RUT_D.a;RUT_D.on=false;RUT_D.a=null;rutBanner(false);
  rutChooseMode(a,id,RUT_D.own);return true;
}
function rutChooseMode(a,b,own){
  const ops=['mar','aer','ter'].map(m=>{const v=rutRule(a,b,m,own);
    return `<button type="button" class="btn" data-rtm="${m}" ${v.ok?'':'disabled'} style="display:block;width:100%;margin:6px 0;text-align:left">${RUT_M[m]}: ${v.ok?'trazar por '+RUT_P.open+' USD':v.why}</button>`;}).join('');
  showModal(`<h3>${RG[a].nm} → ${RG[b].nm}</h3><p class="hint">Elige el modo de transporte.</p>${ops}<button type="button" class="btn" data-rtm="x" style="display:block;width:100%;margin-top:6px">Cancelar</button>`,m=>{
    m.querySelectorAll('[data-rtm]').forEach(x=>x.onclick=()=>{
      const k=x.dataset.rtm;hideModal();if(k==='x'){drawOverlay();return;}
      toast('🛣️',rutCreate(a,b,k,own));save();drawOverlay();render();});});
}
// líneas de las rutas sobre el mapa
function rutDrawOv(){
  const ov=document.getElementById('mapOv');if(!ov||!P||!G||!P.rut||!P.rut.length)return;
  const u=upp();const NS='http://www.w3.org/2000/svg';
  const g=document.createElementNS(NS,'g');g.setAttribute('id','v24hR');
  for(const r of P.rut){const A=RG[r.a],B=RG[r.b];if(!A||!B)continue;
    const l=document.createElementNS(NS,'line');
    l.setAttribute('x1',A.c[0]);l.setAttribute('y1',A.c[1]);l.setAttribute('x2',B.c[0]);l.setAttribute('y2',B.c[1]);
    l.setAttribute('stroke',r.own==='ag'?'#f0b429':'#3a9be0');l.setAttribute('stroke-width',String(2.2*u));l.setAttribute('stroke-dasharray',(6*u)+' '+(4*u));l.setAttribute('opacity','.9');
    g.appendChild(l);}
  ov.appendChild(g);
}
// pestaña «Agencia de transporte» y ficha de empresa
{const _agh=agHTML;agHTML=function(){return _agh.apply(this,arguments)+rutHTML();};}
// clics de la sección de rutas
document.addEventListener('click',e=>{
  const x=e.target&&/** @type {Element} */(e.target).closest?/** @type {Element} */(e.target).closest('[data-rtx]'):null;if(!x)return;
  const k=x.dataset.rtx;
  if(k==='draw')rutDrawStart(x.dataset.own);
  else if(k==='del'){rutRemove(x.dataset.id);save();drawOverlay();render();
    if(x.closest('#lgbx')&&RUT_CUR&&RUT_CUR.idx>=0)showBizD(RUT_CUR.idx);else showLogi('ag');}
});
// toques en el mapa: si hay trazado activo, el toque es para la ruta
if(typeof onMapPick==='function'){const _rp=onMapPick;onMapPick=function(id){if(RUT_D.on)return rutPick(id);return _rp.apply(this,arguments);};}
// las rutas se dibujan al final de cada dibujo del mapa
if(typeof drawOverlay==='function'){const _do=drawOverlay;drawOverlay=function(){const r=_do.apply(this,arguments);try{rutDrawOv();}catch(e){}return r;};}
