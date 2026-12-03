/* ===== v2.8d — primer paso del rediseño estilo Apple (solo aspecto) =====
   Tokens de color, radio y material para la capa de mapa en horizontal: botones superiores, «+1 AÑO», zoom,
   panel de tiempo, barra de estadísticas, hoja y ventanas. Corrige el solapamiento de la tarjeta de provincia
   con la barra de estadísticas. No cambia reglas, datos, ids ni textos. */
{const st=document.createElement('style');st.id='v28dStyle';st.textContent=`
:root{--g-mat:rgba(28,30,34,.74);--g-line:rgba(255,255,255,.13);--g-ink:#f5f5f7;--g-mut:rgba(235,235,245,.62);--g-acc:var(--gold);--g-r:14px;--g-blur:saturate(180%) blur(22px)}
html.v3m body.land .v3bb,html.v3m body.land #v3pj,html.v3m body.land #v26jPais{background:var(--g-mat);border:.5px solid var(--g-line);color:var(--g-ink);border-radius:999px;-webkit-backdrop-filter:var(--g-blur);backdrop-filter:var(--g-blur);box-shadow:none;font-weight:600}
html.v3m body.land #ageBtn{background:var(--g-acc);color:#1c1c1e;border:0;border-radius:16px;box-shadow:none;font-weight:700}
html.v3m body.land .zoom button,html.v3m body.land #zIn,html.v3m body.land #zOut,html.v3m body.land #zReset{background:var(--g-mat);border:.5px solid var(--g-line);color:var(--g-ink);border-radius:50%;-webkit-backdrop-filter:var(--g-blur);backdrop-filter:var(--g-blur);box-shadow:none}
html.v3m body.land .v5per{background:var(--g-mat);border:.5px solid var(--g-line);border-radius:18px;-webkit-backdrop-filter:var(--g-blur);backdrop-filter:var(--g-blur);box-shadow:none}
html.v3m body.land #bnBar{background:var(--g-mat);border:.5px solid var(--g-line);border-radius:var(--g-r);-webkit-backdrop-filter:var(--g-blur);backdrop-filter:var(--g-blur);box-shadow:none}
html.v3m body.land .sheet{background:rgba(26,28,33,.92);border:.5px solid var(--g-line);border-radius:20px 20px 0 0;-webkit-backdrop-filter:var(--g-blur);backdrop-filter:var(--g-blur)}
html.v3m body.land .modal{background:rgba(26,28,33,.94);border:.5px solid var(--g-line);border-radius:20px;-webkit-backdrop-filter:var(--g-blur);backdrop-filter:var(--g-blur)}
html.v3m body.land>.card.mapcard{top:calc(var(--v3t) + 146px)!important}
`;document.head.appendChild(st);}
