/* ===== v2.8a — ficha de lugar unificada (solo aspecto) =====
   Encabezado, pestañas en control segmentado, indicadores en cuadrícula con filetes, economía local y naturaleza
   como un solo bloque, y barra de acciones inferior. No cambia datos, reglas, ids ni textos.
   El CSS se aplica solo mientras #sheetIn lleva la clase .pfu, que pone showPlace y quita cualquier otra hoja. */
{const V28A_CSS=`#sheetIn.pfu{--pf-card:rgba(255,255,255,.055);--pf-hair:rgba(255,255,255,.08);--pf-mut:#8d98a8;--pf-ink:#e8edf4;--pf-acc:#3fb6a8;font-feature-settings:"tnum" 1,"lnum" 1}
#sheetIn.pfu .plh{align-items:center;gap:12px;margin-bottom:2px}
#sheetIn.pfu .plh img,#sheetIn.pfu .plh .flag{border-radius:4px;box-shadow:0 1px 2px rgba(0,0,0,.4)}
#sheetIn.pfu .pln h3{font-size:22px;font-weight:700;letter-spacing:-.02em;line-height:1.15;margin:0}
#sheetIn.pfu .pln small{display:block;color:var(--pf-mut);font-size:13px;margin-top:2px}
#sheetIn.pfu .plx{background:rgba(255,255,255,.08);border:0;color:var(--pf-ink);border-radius:999px;padding:7px 12px;font-size:13px;font-weight:600}
#sheetIn.pfu .plx.on{background:rgba(63,182,168,.18);color:#6fe0d3}
#sheetIn.pfu .mpt{margin:8px 0 2px}
#sheetIn.pfu .mpt span{background:rgba(255,255,255,.07);border:0;color:var(--pf-mut);font-size:12px;padding:3px 9px}
#sheetIn.pfu .sect{position:static;background:none;color:var(--pf-mut);font-size:12px;font-weight:600;letter-spacing:.04em;text-transform:uppercase;margin:18px 4px 7px}
#sheetIn.pfu .hint{color:var(--pf-mut);font-size:12.5px;line-height:1.45;margin:6px 4px 10px}
#sheetIn.pfu .gvn{color:var(--pf-ink);font:400 14px/1.3 system-ui,-apple-system,"SF Pro Text",sans-serif;margin:0}
#sheetIn.pfu .gvn-tit{font-size:12px;font-weight:600;letter-spacing:.04em;text-transform:uppercase;color:var(--pf-mut);margin:18px 4px 7px}
#sheetIn.pfu .gvn-nat{text-transform:none;letter-spacing:0;font-weight:500;color:rgba(141,152,168,.8)}
#sheetIn.pfu .gvn-src{margin:8px 4px 0;font-size:11px;line-height:1.4;color:rgba(141,152,168,.85)}
#sheetIn.pfu .gvn-grp{background:var(--pf-card);border-radius:14px;overflow:hidden;margin:0}
#sheetIn.pfu .gvn-row{display:flex;justify-content:space-between;align-items:baseline;gap:12px;padding:11px 14px;border-top:1px solid var(--pf-hair)}
#sheetIn.pfu .gvn-row:first-child{border-top:0}
#sheetIn.pfu .gvn-lab{color:var(--pf-ink);font-size:14px}
#sheetIn.pfu .gvn-row b{font-weight:600;font-size:14px;color:var(--pf-ink)}
#sheetIn.pfu .gvn-row i{font-style:normal;color:var(--pf-mut);font-size:11px;margin-left:5px;font-weight:500}
#sheetIn.pfu .pltabs{display:flex;gap:2px;background:rgba(255,255,255,.07);border-radius:11px;padding:3px;border:0;margin:12px 0 14px;overflow:visible}
#sheetIn.pfu .pltabs button{flex:1 1 0;min-width:0;border:0!important;background:transparent!important;color:var(--pf-mut);border-radius:8px;padding:7px 6px;font-size:13px;font-weight:600;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;box-shadow:none}
#sheetIn.pfu .pltabs button.on{background:#3a4456!important;color:var(--pf-ink);box-shadow:0 1px 3px rgba(0,0,0,.35)}
#sheetIn.pfu #v21pl{margin:0}
#sheetIn.pfu #v21pl+#v27bn{margin-top:0}
#sheetIn.pfu #v21pl .sect:first-child{margin-top:18px}
#sheetIn.pfu .v21sr{background:var(--pf-card);border:0;border-radius:12px;padding:9px 12px;margin:0 0 6px;color:var(--pf-ink)}
#sheetIn.pfu .v21sr .h{font-size:14px}
#sheetIn.pfu .v21sr .s{color:var(--pf-mut)}
#sheetIn.pfu .v21w,#sheetIn.pfu .plnf{color:var(--pf-mut);font-size:12.5px}
#sheetIn.pfu .v21hb{height:6px;border-radius:3px;background:rgba(255,255,255,.1);width:52px}
#sheetIn.pfu .pla{margin-bottom:0}
#sheetIn.pfu .plg{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:0;margin:0 0 4px;background:var(--pf-card);border-radius:14px;padding:4px 0}
#sheetIn.pfu .plg .plt{background:none;border:0;border-radius:0;padding:9px 12px;min-width:0;box-shadow:inset -1px 0 0 var(--pf-hair)}
#sheetIn.pfu .plg .plt:nth-child(3n){box-shadow:none}
#sheetIn.pfu .plg .plt small{display:block;color:var(--pf-mut);font-size:11.5px;line-height:1.25;overflow-wrap:anywhere}
#sheetIn.pfu .plg .plt b{display:block;font-size:15px;font-weight:600;margin-top:2px;line-height:1.2;overflow-wrap:anywhere}
#sheetIn.pfu .plg .plt i{display:block;font-style:normal;font-size:10.5px;color:var(--pf-mut);margin-top:1px}
#sheetIn.pfu .pla{display:grid;grid-template-columns:repeat(auto-fit,minmax(70px,1fr));gap:0;margin:12px 0 0;padding:0;border-top:1px solid var(--pf-hair)}
#sheetIn.pfu .pla button{background:none;border:0;border-radius:0;color:var(--pf-mut);padding:9px 2px 7px;min-height:52px;font-size:11px;font-weight:600;box-shadow:none}
#sheetIn.pfu .pla button i{font-size:18px;color:var(--pf-ink)}
#sheetIn.pfu .pla button:disabled{opacity:.38}
#sheetIn.pfu .pla.v4ab{position:sticky;bottom:0;z-index:5;margin:12px -4px 0;padding:0 4px;background:rgba(21,27,36,.9);backdrop-filter:blur(14px);-webkit-backdrop-filter:blur(14px);border-top:1px solid var(--pf-hair);border-radius:0 0 14px 14px}
#sheetIn.pfu #v21pl .v21pl{margin:0 0 6px}
#sheetIn.pfu #v21pl .v21sr{background:var(--pf-card);border:0;border-radius:12px;padding:8px 12px;margin:0 0 4px}
#sheetIn.pfu #v21pl .v21bi,#sheetIn.pfu #v21pl .v21w{font-size:12.5px;color:var(--pf-mut)}
#sheetIn.pfu #v21pl .sect{margin-top:16px}
#sheetIn.pfu #v27bn{margin-top:0}
#sheetIn.pfu .plg .plt b{white-space:normal;text-overflow:clip;overflow:visible}
#sheetIn.pfu #v21pl .v21pl{margin:0 0 6px;background:var(--pf-card);border-radius:14px;overflow:hidden;padding:0}
#sheetIn.pfu #v21pl .v21sr{background:none;border:0;border-radius:0;border-top:1px solid var(--pf-hair);padding:10px 14px;margin:0}
#sheetIn.pfu #v21pl .v21sr:first-child{border-top:0}`;
 const put=()=>{let st=$('v28aStyle');if(!st){st=document.createElement('style');st.id='v28aStyle';st.textContent=V28A_CSS;}document.head.appendChild(st);};
 put();
 const _sp28=showPlace;showPlace=function(rid,tab){const r=_sp28(rid,tab);try{const B=$('sheetIn');if(B&&B.querySelector('.pltabs')){put();B.classList.add('pfu');}}catch(e){console.warn('v28a ficha',e);}return r;};
 const _os28=openSheetRaw;openSheetRaw=function(h,b){const B=$('sheetIn');if(B)B.classList.remove('pfu');return _os28(h,b);};
}
