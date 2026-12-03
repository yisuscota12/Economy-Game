/* ===== v2.8e — estilo neutro, paso 1: paleta y tokens (solo aspecto) =====
   Superficies grises neutras, texto casi blanco y un solo acento azul de sistema (#0A84FF) en lugar del dorado,
   en botones principales, pestañas y selecciones. Los colores de estado (rojo, verde) se mantienen.
   Los temas (claro, medieval, pixel) conservan sus propios colores. No cambia reglas, datos, ids ni textos. */
{const st=document.createElement('style');st.id='v28eStyle';st.textContent=`
:root,html[data-theme=noche]{--bg:#000;--card:#1c1c1e;--card2:#2c2c2e;--line:rgba(255,255,255,.12);--ink:#f5f5f7;--mut:rgba(235,235,245,.6);--gold:#0a84ff;--act:#0a84ff;--act-ink:#fff;--teal:#64d2ff;--red:#ff453a;--green:#30d158;--blue:#0a84ff;--sel-bg:rgba(10,132,255,.16);--sel-line:#0a84ff}
.btn.gold,#ageBtn,.cv-b.gold{background:var(--gold);color:#fff;border-color:var(--gold);box-shadow:none}
.ntabs button.on,.vtabs button.on,.seg button.on,.chips button.on,.mkt button.on{background:var(--gold);color:#fff;border-color:var(--gold)}
.ntabs button.on{box-shadow:none}
.mpa button:first-child{border-color:var(--gold);color:var(--gold)}
.title-chip.ruler{border-color:var(--gold);color:var(--gold)}
.mode.on,.item.mine{border-color:var(--gold)}
#sheetIn .pltabs button.on{background:#3a3a3c!important;color:var(--ink)!important;box-shadow:0 1px 3px rgba(0,0,0,.35)!important;border:0!important}
#sheetIn .plx.on{background:rgba(10,132,255,.22);color:#64d2ff}
html.v3m body.land #ageBtn{background:var(--gold);color:#fff}
html.v3m body.land .v5per button.on,html.v3m body.land .v5per .on{border-color:var(--gold);color:var(--ink);background:rgba(10,132,255,.18)}
html.v3m body.land .v3bb[class*=on],html.v3m body.land .v3bb.on{border-color:var(--gold)}
html.v3m body.land .shx button,html.v3m body.land .shx .btn{background:var(--card2);border:.5px solid var(--line);color:var(--ink)}
html.v3m .shx button,html.v3m body.land .shx .hm{background:var(--card2);border:.5px solid var(--line);color:var(--ink)}
`;document.head.appendChild(st);}
