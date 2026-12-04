/* ===== v2.8m — vista de ciudad en pixel: ventana más alta en horizontal (solo aspecto) =====
   La ventana de la ciudad se sube arriba y el dibujo usa la altura disponible, para ver el barrio completo sin buscarlo.
   Solo afecta a la ventana que contiene .ctyBox. */
{const st=document.createElement('style');st.id='v28mStyle';st.textContent=
'html.v3m body.land .modal:has(.ctyBox){top:6px!important;transform:translateX(-50%)!important;max-height:calc(100vh - 12px)!important;width:min(92vw,520px)!important}'+
'html.v3m body.land .ctyBox canvas{max-height:58vh;width:auto;max-width:100%;height:auto}';
document.head.appendChild(st);}
