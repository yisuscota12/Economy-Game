/* ===== v2.6n (parte 2b-iv) — rutas que traza el jugador (interfaz y toques en el mapa) =====
   Pestaña «Agencia de transporte»: lista de rutas, quitar y «Trazar ruta en el mapa».
   Trazado: toca la provincia de origen y luego la de destino; al final eliges el modo (los que no cumplen salen deshabilitados con su motivo).
   Mientras el trazado está activo, onMapPick devuelve true y el toque no hace nada más. Sin trazado, no cambia nada. */
const RUT_D={on:false,a:null};
function rutHTML(){
  const L=rutList();
  let h=`<div class="sect">Rutas que trazas</div><div class="hint">Cada ruta cuesta ${RUT_P.open} USD al trazarla y ${RUT_P.mon} USD al mes. Tienes ${L.length} de ${rutMax()}.</div>`;
  L.forEach(r=>{h+=`<div class="item"><span style="flex:1"><div class="t">${RUT_M[r.m]}: ${RG[r.a].nm} ↔ ${RG[r.b].nm}</div></span><button class="btn" data-rtx="del" data-id="${r.id}">Quitar</button></div>`;});
  h+=`<button class="btn gold" data-rtx="draw">Trazar ruta en el mapa</button>`;
  return h;
}
function rutBanner(on){
  let b=document.getElementById('v24hB');
  if(!on){if(b)b.remove();return;}
  if(!b){b=document.createElement('div');b.id='v24hB';
    b.style.cssText='position:fixed;left:50%;transform:translateX(-50%);top:8px;z-index:60;background:rgba(10,16,26,.92);color:#eef3f8;border:1px solid #3a9be0;border-radius:10px;padding:6px 10px;font-size:13px;display:flex;gap:8px;align-items:center;max-width:94vw';
    b.innerHTML='<span id="v24hT"></span><button type="button" id="v24hC" style="background:none;border:0;color:#eef3f8;font-size:16px;cursor:pointer" aria-label="Cancelar">✕</button>';
    document.body.appendChild(b);
    b.querySelector('#v24hC').onclick=()=>{RUT_D.on=false;RUT_D.a=null;rutBanner(false);};}
}
function rutBannerText(s){rutBanner(true);const t=document.getElementById('v24hT');if(t)t.textContent=s;}
function rutDrawStart(){RUT_D.on=true;RUT_D.a=null;try{closeSheet();}catch(e){}rutBannerText('Toca la provincia de origen');}
function rutPick(id){
  if(!RUT_D.on)return false;
  if(RUT_D.a==null){RUT_D.a=id;rutBannerText('Origen: '+RG[id].nm+'. Ahora toca la de destino');return true;}
  if(id===RUT_D.a){rutBannerText('Elige una provincia distinta de la de origen');return true;}
  const a=RUT_D.a;RUT_D.on=false;RUT_D.a=null;rutBanner(false);
  rutChooseMode(a,id);return true;
}
function rutChooseMode(a,b){
  const ops=['mar','aer','ter'].map(m=>{const v=rutRule(a,b,m);
    return `<button type="button" class="btn" data-rtm="${m}" ${v.ok?'':'disabled'} style="display:block;width:100%;margin:6px 0;text-align:left">${RUT_M[m]}: ${v.ok?'trazar por '+RUT_P.open+' USD':v.why}</button>`;}).join('');
  showModal(`<h3>${RG[a].nm} → ${RG[b].nm}</h3><p class="hint">Elige el modo de transporte.</p>${ops}<button type="button" class="btn" data-rtm="x" style="display:block;width:100%;margin-top:6px">Cancelar</button>`,m=>{
    m.querySelectorAll('[data-rtm]').forEach(x=>x.onclick=()=>{
      const k=x.dataset.rtm;hideModal();if(k==='x')return;
      toast('🛣️',rutCreate(a,b,k));save();render();});});
}
// ficha de empresa: contador y botón para trazar
function rutBtnHTML(){return `<div class="sect">🛣️ <span>Rutas que trazas</span></div><div class="hint">${rutList().length} de ${rutMax()}. Quítalas desde la pestaña «Agencia de transporte».</div><button class="btn gold" data-rtx="draw" style="width:100%">Trazar ruta en el mapa</button>`;}
// pestaña «Agencia de transporte»: se añade la sección de rutas
{const _agh=agHTML;agHTML=function(){return _agh.apply(this,arguments)+rutHTML();};}
// clics de la sección de rutas
document.addEventListener('click',e=>{
  const x=e.target&&e.target.closest?e.target.closest('[data-rtx]'):null;if(!x)return;
  const k=x.dataset.rtx;
  if(k==='draw')rutDrawStart();
  else if(k==='del'){rutRemove(x.dataset.id);save();render();showLogi('ag');}
});
// toques en el mapa: si hay trazado activo, el toque es para la ruta
if(typeof onMapPick==='function'){const _rp=onMapPick;onMapPick=function(id){if(RUT_D.on)return rutPick(id);return _rp.apply(this,arguments);};}
