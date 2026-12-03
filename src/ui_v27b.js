/* ----- v2.7b: ficha de provincia, bloque «Naturaleza y sociedad» (fase 5b).
   Muestra bioma, clima Köppen, cobertura dominante y ecorregión de la provincia, y los indicadores
   sociales del país (urbanización, agua potable, PM2.5) como dato NACIONAL con su año.
   Los datos vienen de src/ficha_nat_data.js y de los arreglos de src/ui_v26p.js / src/ficha_data.js.
   Flora: no se muestra (espera revisión botánica). Ríos y lagos: pendientes (sin fuente preparada).
   Interruptor en Ajustes: CFG.fichaN (1 por defecto). Textos en español: pendientes de traducción. ----- */
if(CFG.fichaN==null)CFG.fichaN=1;
function fichaNIso(id){return id.slice(0,3);}
function fichaNSoc(id){
  if(typeof FICHA_SOC==='undefined')return null;
  return FICHA_SOC[fichaNIso(id)]||null;
}
function fichaNBlock(id){
  const i=(typeof FICHA_IDX!=='undefined')?FICHA_IDX[id]:undefined;
  if(i===undefined)return '';
  const row=(lab,txt)=>`<div class="gvn-row"><span class="gvn-lab">${lab}</span><b>${txt}</b></div>`;
  let nat='';
  const k=(typeof FICHA_KOP!=='undefined')?FICHA_KOP[i]:255;
  if(k!==255&&typeof FICHA_KOP_NOMBRES!=='undefined'){
    const nm=FICHA_KOP_NOMBRES[k];const g=FICHA_KOP_GRUPO[nm[0]];
    nat+=row('Clima (Köppen)',nm+(g?' · '+g[0]:''));
  }
  const c=(typeof FICHA_CUB!=='undefined')?FICHA_CUB[i]:255;
  if(c!==255&&typeof FICHA_CUB_CLASES!=='undefined'&&FICHA_CUB_CLASES[c]!=null)
    nat+=row('Cobertura',FICHA_CUB_NOM[FICHA_CUB_CLASES[c]]||'—');
  if(typeof FICHA_ECO_IDX!=='undefined'&&FICHA_ECO_IDX[i]!=null&&FICHA_ECO_IDX[i]>=0)
    {const eo=FICHA_ECO_NOM[FICHA_ECO_IDX[i]];nat+=row('Ecorregión',(typeof FICHA_ECO_ES!=='undefined'&&FICHA_ECO_ES[eo])||eo);}
  let soc='';
  const s=fichaNSoc(id);
  if(s){
    const yr=(v)=>v?` <i>${v[1]}</i>`:'';
    if(s.u)soc+=row('Urbanización',s.u[0].toFixed(0)+' %'+yr(s.u));
    if(s.a)soc+=row('Agua potable',s.a[0].toFixed(0)+' %'+yr(s.a));
    if(s.p)soc+=row('PM2.5',s.p[0].toFixed(1)+' µg/m³'+yr(s.p));
  }
  let h='';
  if(nat)h+='<div class="gvn-tit">Naturaleza</div><div class="gvn-grp">'+nat+'</div>';
  if(soc)h+='<div class="gvn-tit">Sociedad <span class="gvn-nat">· dato nacional</span></div><div class="gvn-grp">'+soc+'</div>';
  h+='<div class="gvn-src">Naturaleza: RESOLVE (CC BY 4.0), ESA WorldCover (CC BY 4.0), Köppen-Geiger (CC BY 4.0). Sociedad: Banco Mundial (CC BY 4.0), año entre paréntesis.</div>';
  return h;
}
/* La ficha de lugar (showPlace) pinta la pestaña Provincia (PL.tab==='pr') en #sheetIn; #selInfo es el panel del mapa y está oculto. */
function v27bPlace(rid){
  const B=$('sheetIn');if(!B||!G||PL.tab!=='pr'||!CFG.fichaN)return;
  B.querySelectorAll('#v27bn').forEach(e=>e.remove());
  const h=fichaNBlock(rid);if(!h)return;
  const d=document.createElement('div');d.id='v27bn';d.className='gvn';d.innerHTML=h;
  const s=[...B.querySelectorAll('.sect')].find(el=>/Tus intereses aquí|Acciones aquí/.test(el.textContent));
  if(s)s.before(d);else B.append(d);
}
{const _spN=showPlace;showPlace=function(rid,tab){const r=_spN(rid,tab);try{v27bPlace(PL.rid);}catch(e){console.warn('v27b ficha',e);}return r;};}
{const st=document.createElement('style');st.textContent=
  '.gvn{margin:6px 0 12px;color:#f2ead6;font:500 13px/1.3 system-ui,-apple-system,"SF Pro Text",sans-serif}'+
  '.gvn-tit{font:600 12px/1 system-ui,-apple-system,sans-serif;letter-spacing:.02em;text-transform:uppercase;color:rgba(242,234,214,.55);margin:14px 4px 6px}'+
  '.gvn-nat{text-transform:none;letter-spacing:0;font-weight:500;color:rgba(242,234,214,.4)}'+
  '.gvn-grp{background:rgba(255,255,255,.06);border-radius:12px;overflow:hidden}'+
  '.gvn-row{display:flex;justify-content:space-between;align-items:baseline;gap:12px;padding:10px 14px;border-top:1px solid rgba(255,255,255,.07)}'+
  '.gvn-row:first-child{border-top:0}'+
  '.gvn-lab{color:rgba(242,234,214,.7);flex:none}'+
  '.gvn-row b{font-weight:600;text-align:right;min-width:0;font-variant-numeric:tabular-nums}'+
  '.gvn-row i{font-style:normal;font-weight:500;color:rgba(242,234,214,.45);font-size:11px;margin-left:4px}'+
  '.gvn-src{margin:8px 4px 0;font-size:10.5px;line-height:1.35;color:rgba(242,234,214,.45)}';
  document.head.appendChild(st);}
{const _ssN=showSettings;showSettings=function(){_ssN();const b=$('sheetIn');if(!b)return;const x=document.createElement('button');x.className='item';
  x.innerHTML=`<span><div class="t">Naturaleza y sociedad en la ficha: ${CFG.fichaN?'visible':'oculta'}</div><div class="s">Bioma, clima, cobertura, ecorregión y urbanización, agua y PM2.5 del país.</div></span>`;
  x.onclick=()=>{CFG.fichaN=CFG.fichaN?0:1;saveCfg();showSettings();};
  const h3=b.querySelector('h3');if(h3)h3.after(x);};}
