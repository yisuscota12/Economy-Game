/* ===== v2.8j — modos del mapa: al tocar un icono se muestra su nombre (solo aspecto) =====
   Los iconos siguen sin texto; al tocar uno, un aviso breve dice qué capa se activó. No cambia la lógica de los modos. */
document.addEventListener('click',e=>{
  const b=e.target&&/** @type {Element} */(e.target).closest?/** @type {Element} */(e.target).closest('.mmodes button[data-mm]'):null;
  if(!b||typeof MODES_MAP==='undefined')return;
  const md=MODES_MAP[b.dataset.mm];if(!md||!md.n)return;
  try{toast(b.textContent.trim()||'🗺️',md.n);}catch(err){}
},true);
/* Avisos (#toast) en gris neutro, con el acento azul solo en el icono. */
{const st=document.createElement('style');st.id='v28jToast';st.textContent='#toast{background:rgba(28,28,30,.94)!important;border:.5px solid rgba(255,255,255,.14)!important;color:#f5f5f7!important;box-shadow:0 10px 30px rgba(0,0,0,.45)!important;-webkit-backdrop-filter:blur(18px);backdrop-filter:blur(18px)}#toast *{color:inherit}';document.head.appendChild(st);}
