/* ===== v2.8g — hojas (menú Más, subhojas, economía y empresas), estilo neutro (solo aspecto) =====
   Las categorías del menú pasan de burbujas brillantes a píldoras grises; las migas y los botones de hoja
   dejan el brillo y usan los mismos tokens. No cambia la lógica, los ids ni los textos. */
{const st=document.createElement('style');st.id='v28gStyle';st.textContent=`
html body #v4dr .v4dt{background:rgba(28,28,30,.92)!important;border:.5px solid var(--line);border-radius:999px;-webkit-backdrop-filter:blur(18px);backdrop-filter:blur(18px)}
html body .v4d{width:auto!important;height:34px!important;min-width:34px;border-radius:17px!important;flex-direction:row!important;gap:6px!important;padding:0 12px!important;font-size:12.5px!important;background:var(--card2)!important;background-image:none!important;border:.5px solid var(--line)!important;box-shadow:none!important;color:var(--ink)!important}
html body .v4d .ic,html body .v4d i{font-size:14px}
html body .v4d[aria-pressed=true],html body .v4d.on{background:var(--gold)!important;color:#fff!important;border-color:var(--gold)!important}
html body .shx button,html body.land .shx .hm,html.v3m body.land .shx button{background:var(--card2)!important;background-image:none!important;border:.5px solid var(--line)!important;box-shadow:none!important;color:var(--ink)!important}
html.v3m body.land :is(.sheet,.app) :is(.ntabs,.mkt,.nwt) button{background:var(--card2)!important;background-image:none!important;border:.5px solid var(--line)!important;box-shadow:none!important}
html.v3m body.land :is(.sheet,.app) :is(.ntabs,.mkt,.nwt) button.on{background:var(--gold)!important;color:#fff!important;border-color:var(--gold)!important}
body:has(.sheet.on) #v4dr{display:none!important}
html.v3m body.land .v4m,html.v3m body.land #sheetIn .v4m{background:var(--card2)!important;background-image:none!important;border:.5px solid var(--line)!important;box-shadow:none!important;color:var(--ink)!important}
html.v3m body.land #sheetIn .plt,html.v3m body.land .sheet .plt{background:var(--card2)!important;background-image:none!important;border:.5px solid var(--line)!important;box-shadow:none!important}
html.v3m body.land .shx{background:none!important;border:0!important;box-shadow:none!important;background-image:none!important}
html.v3m body.land :is(.sheet,.app) :is(.ntabs,.mkt,.nwt) button.on{box-shadow:none!important}
`;document.head.appendChild(st);}
