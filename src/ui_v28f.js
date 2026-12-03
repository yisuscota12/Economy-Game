/* ===== v2.8f — portada y pantalla de inicio, estilo neutro (solo aspecto) =====
   Portada: fondo negro liso, sin ilustraciones de fondo, logo blanco en tipografía de sistema, un solo botón azul
   para empezar, y el resto en gris. Inicio: tarjetas y opciones neutras con acento azul, y «Volver a la portada»
   deja libre el botón de cierre. No cambia la lógica, los ids ni los textos. */
{const st=document.createElement('style');st.id='v28fStyle';st.textContent=`
#cover{background:#000!important}
#cover>*:not(.cv-in):not(.cv-cr){display:none!important}
#cover .cv-in svg:not(.cv-glb),#cover .cv-in svg:not(.cv-glb) *{display:none!important}
#cover .cv-glb,#cover .cv-glb *{stroke:#f5f5f7!important;fill:none!important}
#cover .cv-glb circle,#cover .cv-glb ellipse{fill:#f5f5f7!important;fill-opacity:.12!important}
#cover .cv-logo,#cover .cv-logo span,#cover .cv-logo b{font-family:-apple-system,"SF Pro Display",system-ui,sans-serif!important;color:#f5f5f7!important;text-shadow:none!important;background:none!important;-webkit-text-fill-color:#f5f5f7}
#cover .cv-logo{font-weight:700;letter-spacing:-.03em;filter:none}
#cover .cv-logo span{-webkit-text-stroke:0!important;filter:none!important;text-shadow:none!important}
#cover .cv-tag{color:rgba(235,235,245,.6);text-shadow:none;font-family:-apple-system,system-ui,sans-serif}
#cover #cvFact{background:#1c1c1e;border:.5px solid rgba(255,255,255,.12);border-radius:16px;box-shadow:none}
#cover #cvFact *{color:inherit}
#cover #cvFact .cv-fl,#cover #cvFact .cv-fs{color:rgba(235,235,245,.6)}
#cover .cv-b.gold,#cover #cvNew{background:#0a84ff!important;color:#fff!important;border:0!important;border-radius:14px;box-shadow:none}
#cover .cv-b:not(.gold){background:#2c2c2e;color:#f5f5f7;border:0;border-radius:14px;box-shadow:none}
#cover .cv-sl{color:rgba(235,235,245,.6);letter-spacing:.04em;text-transform:uppercase;font-size:11px}
#cover .cv-chips button{background:#2c2c2e;border:0;color:rgba(235,235,245,.85);border-radius:999px;box-shadow:none}
#cover .cv-chips button.on{background:#0a84ff;color:#fff}
#cover .cv-ver{color:rgba(235,235,245,.4)}
#cover .cv-chips{flex-wrap:wrap;overflow:visible}
#sCv{margin-right:0}
.v5ht{padding-right:64px!important}
#v26gX{top:10px!important;right:10px!important}
#sheet, .v5h, .v5a{box-shadow:none}
.v5a{background:#1c1c1e;border:.5px solid rgba(255,255,255,.1);border-radius:16px}
.opt.on,.mode.on,.v26f-sw.on,.v26f-tx.on{border-color:#0a84ff!important;box-shadow:inset 0 0 0 1px #0a84ff}
`;document.head.appendChild(st);}
