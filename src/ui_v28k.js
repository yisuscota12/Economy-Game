/* ===== v2.8k — restos dorados: opciones seleccionadas, avisos y estilos en línea (solo aspecto) =====
   Cambia el dorado fijo (#f2c14e) por el acento azul en bordes, textos y fondos de selección.
   No cambia la lógica, los ids ni los textos. */
{const st=document.createElement('style');st.id='v28kStyle';st.textContent=`
.dynk button.on,.opt.on,.mode.on,.cv-chips button.on,.v26f-tx.on,.v26f-sw.on,.fch,.ib:active,.tutBox,#hlp,.lensGrp.on,.v19dsel,.ntsel{border-color:#0a84ff!important;color:inherit}
.dynk button.on{color:#0a84ff!important;background:rgba(10,132,255,.14)!important}
.fch{color:#64d2ff!important;background:rgba(10,132,255,.14)!important}
.cv-chips button.on,.v26f-tx.on{color:#0a84ff!important;box-shadow:0 0 0 1px #0a84ff inset!important}
.ib:active{background:#0a84ff!important;color:#fff!important}
[style*="f2c14e"]{border-color:#0a84ff!important}
[style*="color:#f2c14e"]{color:#0a84ff!important}
[style*="background:#f2c14e"],[style*="background: #f2c14e"]{background:#0a84ff!important;color:#fff!important}
`;document.head.appendChild(st);}
