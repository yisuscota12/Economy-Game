/* ===== v2.8h — iconos de la barra de acciones de la ficha (solo aspecto) =====
   Sustituye los emojis y el triángulo «▸» por un solo juego de iconos de línea, según el texto del botón.
   Si el texto no está en la lista, el botón conserva su icono. No cambia textos, ids ni acciones. */
const V28H_ICO={
  chart:'<path d="M4 20V10M10 20V4M16 20v-7M22 20H2"/>',
  gov:'<path d="M3 10l9-6 9 6M5 10v8M9 10v8M15 10v8M19 10v8M3 20h18"/>',
  civ:'<rect x="5" y="3" width="14" height="18" rx="1"/><path d="M9 7h2M13 7h2M9 11h2M13 11h2M10 21v-4h4v4"/>',
  mil:'<path d="M12 3l8 3v6c0 5-3.5 8-8 9-4.5-1-8-4-8-9V6z"/>',
  save:'<path d="M6 3h12v18l-6-4-6 4z"/>',
  trend:'<path d="M3 17l6-6 4 4 8-8M15 7h6v6"/>',
  store:'<path d="M4 9l2-5h12l2 5M4 9v11h16V9M4 9h16M9 20v-5h6v5"/>',
  home:'<path d="M3 11l9-7 9 7M5 10v10h14V10"/>',
  search:'<circle cx="11" cy="11" r="7"/><path d="M20 20l-4-4"/>',
  ship:'<path d="M3 17h18l-2 4H5zM6 13h12l2 4M8 13V8h8v5M12 8V4"/>',
  build:'<path d="M14 4l6 6-4 4-6-6zM9 9l-6 6 3 3 6-6"/>',
  star:'<path d="M12 3l2.7 5.6 6.1.9-4.4 4.3 1 6.1L12 17l-5.4 2.9 1-6.1-4.4-4.3 6.1-.9z"/>',
  dot:'<circle cx="12" cy="12" r="3"/>'
};
const V28H_MAP=[['Resumen','chart'],['Gobierno','gov'],['Civil','civ'],['Militar','mil'],['Guardar','save'],['Invertir','trend'],['Abrir negocio','store'],['Mudarte','home'],['Ver en el mapa','search'],['Envíos','ship'],['Construir','build'],['Desarrollo','trend'],['Crecimiento','trend'],['Festival','star'],['Asimilar','civ']];
function v28hIcon(label){
  const hit=V28H_MAP.find(([k])=>label.indexOf(k)>=0);
  const key=hit?hit[1]:null;if(!key)return null;
  return `<svg viewBox="0 0 24 24" aria-hidden="true">${V28H_ICO[key]}</svg>`;
}
function v28hBar(){
  const B=$('sheetIn');if(!B||!B.querySelector('.pltabs'))return;
  B.querySelectorAll('.pla button').forEach(b=>{
    const sp=b.querySelector('span'),i=b.querySelector('i');if(!sp||!i)return;
    const svg=v28hIcon(sp.textContent.trim());if(svg)i.innerHTML=svg;
  });
}
{const st=document.createElement('style');st.id='v28hStyle';st.textContent='#sheetIn .pla button i svg{width:20px;height:20px;display:block;margin:0 auto;fill:none;stroke:currentColor;stroke-width:1.8;stroke-linecap:round;stroke-linejoin:round}';document.head.appendChild(st);}
{const _spH=showPlace;showPlace=function(rid,tab){const r=_spH(rid,tab);try{v28hBar();}catch(e){console.warn('v28h iconos',e);}return r;};}
