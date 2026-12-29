/* ===== v2.8b — mapa: la tarjeta de la provincia no se superpone a fichas ni ventanas (solo aspecto) =====
   La tarjeta de la esquina superior derecha (.card.mapcard) se oculta mientras hay una ficha o un diálogo abierto.
   Con la burbuja del lugar (.mpop) no se oculta: en horizontal la burbuja vive dentro de .mapcard y ocultarla
   dejaba el mapa en negro. No cambia datos ni reglas. */
{const st=document.createElement('style');st.id='v28bHud';st.textContent=
  'body:has(.sheet.on) .card.mapcard,body:has(#modal.on) .card.mapcard{opacity:0;pointer-events:none;transition:opacity .2s ease}';
  document.head.appendChild(st);}
