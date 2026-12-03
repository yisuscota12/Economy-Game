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
  let h='<div class="gvn-tit">Naturaleza y sociedad</div>';
  // El bioma ya se muestra en la pestaña 🌿 Naturaleza (v2.3a); aquí no se repite.
  // Clima Köppen
  const k=(typeof FICHA_KOP!=='undefined')?FICHA_KOP[i]:255;
  if(k!==255&&typeof FICHA_KOP_NOMBRES!=='undefined'){
    const nm=FICHA_KOP_NOMBRES[k];const g=FICHA_KOP_GRUPO[nm[0]];
    h+=row('Clima (Köppen)',nm+(g?' · '+g[0]:''));
  }
  // Cobertura dominante (ESA WorldCover)
  const c=(typeof FICHA_CUB!=='undefined')?FICHA_CUB[i]:255;
  if(c!==255&&typeof FICHA_CUB_CLASES!=='undefined'&&FICHA_CUB_CLASES[c]!=null)
    h+=row('Cobertura',FICHA_CUB_NOM[FICHA_CUB_CLASES[c]]||'—');
  // Ecorregión (RESOLVE)
  if(typeof FICHA_ECO_IDX!=='undefined'&&FICHA_ECO_IDX[i]!=null&&FICHA_ECO_IDX[i]>=0)
    h+=row('Ecorregión',FICHA_ECO_NOM[FICHA_ECO_IDX[i]]);
  // Sociedad: dato nacional
  const s=fichaNSoc(id);
  if(s){
    const yr=(v)=>v?` (${v[1]})`:'';
    if(s.u)h+=row('Urbanización',s.u[0].toFixed(0)+'%'+yr(s.u));
    if(s.a)h+=row('Agua potable',s.a[0].toFixed(0)+'%'+yr(s.a));
    if(s.p)h+=row('PM2.5',s.p[0].toFixed(1)+' µg/m³'+yr(s.p));
  }
  h+='<div class="gvn-src">Bioma, clima, cobertura y ecorregión: de la provincia (RESOLVE CC BY 4.0; ESA WorldCover CC BY 4.0; Köppen-Geiger, Beck et al. CC BY 4.0). Urbanización, agua potable y PM2.5: dato nacional del Banco Mundial (CC BY 4.0), con su año.</div>';
  return h;
}
{const _rsN=renderSel;renderSel=function(){_rsN.apply(this,arguments);try{
  if(CFG.fichaN===0)return;
  const box=$('selInfo');if(!box||!G.sel||!RG[G.sel])return;const id=G.sel;
  const wrap=box.querySelector('.gvx')||box.querySelector('.scn');if(!wrap)return;
  const old=box.querySelector('.gvn');if(old)old.remove();
  const x=document.createElement('div');x.className='gvn';x.innerHTML=fichaNBlock(id);
  wrap.after(x);
}catch(e){}};}
{const st=document.createElement('style');st.textContent=
  '.gvn{margin:0 0 10px;padding:8px 10px;border-radius:10px;background:rgba(14,22,30,.6);border:1px solid rgba(160,220,170,.22);color:#f2ead6;font:500 12px/1.35 system-ui,-apple-system,sans-serif}'+
  '.gvn-tit{font-weight:700;color:#bfe6b0;margin-bottom:4px}'+
  '.gvn-row{display:flex;gap:8px;margin:3px 0;align-items:baseline}.gvn-lab{width:96px;flex:none;opacity:.85}.gvn-row b{font-weight:600;flex:1;min-width:0}'+
  '.gvn-src{margin-top:5px;font-size:10.5px;opacity:.6}';
  document.head.appendChild(st);}
{const _ssN=showSettings;showSettings=function(){_ssN();const b=$('sheetIn');if(!b)return;const x=document.createElement('button');x.className='item';
  x.innerHTML=`<span><div class="t">Naturaleza y sociedad en la ficha: ${CFG.fichaN?'visible':'oculta'}</div><div class="s">Bioma, clima, cobertura, ecorregión y urbanización, agua y PM2.5 del país.</div></span>`;
  x.onclick=()=>{CFG.fichaN=CFG.fichaN?0:1;saveCfg();showSettings();};
  const h3=b.querySelector('h3');if(h3)h3.after(x);};}
