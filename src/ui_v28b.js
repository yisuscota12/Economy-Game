/* ===== v2.8b — mapa: la tarjeta de la provincia no se superpone a fichas ni ventanas (solo aspecto) =====
   La tarjeta de la esquina superior derecha (.card.mapcard) se oculta mientras hay una ficha, una ventana
   emergente (.mpop) o un diálogo abierto. No cambia datos ni reglas. */
{const st=document.createElement('style');st.id='v28bHud';st.textContent=
  'body:has(.sheet.on) .card.mapcard,body:has(.mpop) .card.mapcard,body:has(#modal.on) .card.mapcard{opacity:0;pointer-events:none;transition:opacity .2s ease}';
  document.head.appendChild(st);}
