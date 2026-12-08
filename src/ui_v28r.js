/* ===== v2.8r — tarjeta de provincia en horizontal: cifras clave en el chip (solo texto) =====
   Al tocar una provincia, el chip con su nombre muestra también población y felicidad, sin abrir la ficha.
   No cambia lo que hace el chip ni los datos. */
{const _sx=v3SxLbl;v3SxLbl=function(){_sx();try{const x=$('v3sx');if(!x||x.hidden)return;if(!v3H().classList.contains('v3sm'))return;
  if(!(G&&G.sel&&RG[G.sel]&&G.regions[G.sel]))return;const r=G.regions[G.sel];const nm=RG[G.sel].nm;
  const sp=x.querySelectorAll('span')[1];const s=`${v3E(nm)} · 👥 ${fmtPop(r.pop)} · 😊 ${Math.round(r.hap)}`;
  if(sp&&sp.textContent!==s)sp.textContent=s;
  x.setAttribute('aria-label',`${nm}. Población ${fmtPop(r.pop)}. Felicidad ${Math.round(r.hap)}.`);}catch(e){}};}
