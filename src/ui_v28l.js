/* ===== v2.8l — modos del mapa con iconos de línea (solo aspecto) =====
   Los modos que aún usaban emojis (Naturaleza, Recursos, Economía local, Riesgo, Biodiversidad) pasan a iconos de línea
   del mismo estilo que el resto. No cambia la lógica de los modos ni sus nombres. */
const V28L_IC={
  leaf:'<path d="M5 19c0-8 5-13 14-14 0 9-5 14-14 14z"/><path d="M5 19l8-8"/>',
  mountain:'<path d="M3 20l6-10 4 6 2-3 6 7z"/>',
  building:'<rect x="5" y="3" width="14" height="18" rx="1"/><path d="M9 7h2M13 7h2M9 11h2M13 11h2M10 21v-4h4v4"/>',
  pulse:'<path d="M3 12h4l2-5 4 10 2-5h6"/>'
};
const V28L_MAP={nat:'leaf',bio:'leaf',res:'mountain',emp:'building',rsk:'pulse'};
function v28lModes(){
  document.querySelectorAll('.mmodes button[data-mm]').forEach(b=>{
    const k=V28L_MAP[b.dataset.mm];if(!k||b.dataset.v28l===k)return;
    b.innerHTML=`<svg class="ico" viewBox="0 0 24 24" width="17" height="17" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round">${V28L_IC[k]}</svg>`;
    b.dataset.v28l=k;
  });
}
{const st=document.createElement('style');st.id='v28lStyle';st.textContent='.mmodes button[data-mm] svg.ico{display:block;margin:0 auto}';document.head.appendChild(st);}
setInterval(()=>{try{v28lModes();}catch(e){}},800);
