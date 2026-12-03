/* ===== v2.8i — iconos de línea en los chips de la cabecera (solo aspecto) =====
   «Personaje» y «País» pasan de emojis a iconos de línea del mismo juego que la ficha. Solo cambia el icono;
   el texto y las acciones quedan igual. */
const V28I={
  person:'<svg viewBox="0 0 24 24" aria-hidden="true" class="v28i-ic"><circle cx="12" cy="8" r="4"/><path d="M4 21c1-4 4-6 8-6s7 2 8 6"/></svg>',
  country:'<svg viewBox="0 0 24 24" aria-hidden="true" class="v28i-ic"><path d="M3 10l9-6 9 6M5 10v8M9 10v8M15 10v8M19 10v8M3 20h18"/></svg>'
};
function v28iChips(){
  const pairs=[['v3pj','👤','person'],['v26jPais','🏛','country']];
  pairs.forEach(([id,emo,k])=>{const el=document.getElementById(id);if(!el)return;
    if(el.dataset.v28i===k)return;
    const t=el.textContent.trim();if(t.indexOf(emo)!==0)return;
    const label=t.slice(emo.length).trim();
    el.innerHTML=V28I[k]+'<span>'+label+'</span>';el.dataset.v28i=k;});
}
{const st=document.createElement('style');st.id='v28iStyle';st.textContent='.v28i-ic{width:16px;height:16px;vertical-align:-3px;margin-right:4px;fill:none;stroke:currentColor;stroke-width:1.8;stroke-linecap:round;stroke-linejoin:round}';document.head.appendChild(st);}
setInterval(()=>{try{v28iChips();}catch(e){}},1000);
