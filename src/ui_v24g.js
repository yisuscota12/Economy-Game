/* ===== v2.6n (parte 2b-iii, interfaz) — pestaña «Mi agencia» en 🚚 Logística =====
   Muestra la agencia del jugador: fundarla, subir de nivel y ver comisiones, gastos, envíos gestionados y reputación.
   Los botones llevan data-agx; un solo oyente de clics (delegado) los atiende. Motor: engine_v24g.js.
   Textos nuevos en español (pendientes de traducción). */
var agHTML=function(){
  const A=P.ag;
  if(!A){
    const k=agCanOpen();
    return `<div class="sect">🛃 <span>Agencia de transporte</span></div>
    <p class="hint">Una agencia de transporte consigue flete para una parte de los envíos internacionales de tu país y reduce sus retrasos y pérdidas. Cobra comisión sobre el flete y paga gastos cada mes.</p>
    <p class="hint">Fundarla cuesta ${fmtN(AG_P.fund)}. Gastos: ${fmtN(AG_P.fix)} al mes por nivel. Hasta ${AG_P.capK} envíos por nivel.</p>
    <button class="btn gold" data-agx="open" ${k!=='ok'?'disabled':''}>Fundar agencia de transporte (${fmtN(AG_P.fund)})</button>
    ${k==='dinero'?'<p class="hint">No te alcanza el dinero para fundarla.</p>':''}`;
  }
  const cap=agCap(),next=A.lvl<AG_P.maxLv?AG_P.up*A.lvl:null,rd=Math.round(Math.min(25,5*A.lvl+((A.rep||50)-50)/10));
  return `<div class="sect">🛃 <span>Tu agencia de transporte</span></div>`+
  v19Tiles([['Nivel',A.lvl+' de '+AG_P.maxLv,'',''],['Envíos gestionados',A.ids.length+' de '+cap,'',''],['Comisiones del mes',fmtN(A.ing||0),'',''],['Gastos del mes',fmtN(A.gas||0),'','']],2)+
  `<p class="hint">Reputación ${Math.round(A.rep||50)} · sus envíos tienen ${rd} % menos de retrasos y pérdidas.</p>`+
  (next?`<button class="btn gold" data-agx="up">Subir a nivel ${A.lvl+1} (${fmtN(next)})</button>`:'<p class="hint">Nivel máximo.</p>');
};
document.addEventListener('click',e=>{
  const b=/** @type {Element} */(e.target).closest&&/** @type {Element} */(e.target).closest('[data-agx]');if(!b||/** @type {HTMLButtonElement} */(b).disabled)return;
  const k=b.dataset.agx;const r=k==='open'?agOpen():agUp();
  const msg={ok:k==='open'?'🛃 Fundaste tu agencia de transporte.':'🛃 Subiste el nivel de tu agencia de transporte.',dinero:'No te alcanza el dinero.',ya:'Ya tienes una agencia de transporte.',max:'Tu agencia ya está en el nivel máximo.',no:'No puedes fundar una agencia ahora.'}[r]||'';
  try{toast('🛃',msg);}catch(e){}
  try{save();render();}catch(e){}
  try{showLogi('ag');}catch(e){}
});
