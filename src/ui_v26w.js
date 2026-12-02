/* ----- v2.6w: barra lateral compacta del mapa (apoyo, dinero, población y crisis) con íconos y número.
   Datos vivos del país del personaje (G.nations[P._cur]) y dinero del personaje (P.dinero); sin datos nuevos (P4).
   No bloquea el mapa (pointer-events:none). Interruptor en Ajustes: CFG.barraNum (1 por defecto). ----- */
if(CFG.barraNum==null)CFG.barraNum=1;
const BN_ICO={
  apo:'<path d="M4 11h3v9H4zM9 11l4-7c1.5 0 2 1 1.7 2.3L14 10h5.5c1.1 0 1.9 1 1.6 2.1l-2 7.4c-.2.8-.9 1.3-1.7 1.3H9z"/>',
  din:'<g fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><circle cx="12" cy="12" r="8.5"/><path d="M12 7v10M9.5 9.5h4a1.5 1.5 0 010 3h-3a1.5 1.5 0 000 3h4"/></g>',
  pob:'<circle cx="9" cy="8" r="3"/><circle cx="16" cy="9" r="2.4"/><path d="M3.5 19c.5-3.5 2.7-5 5.5-5s5 1.5 5.5 5zM14 19c.2-2.4 1.5-3.6 3.2-3.6 1.8 0 3.3 1.2 3.3 3.6z"/>',
  cri:'<path d="M12 3.5l9 16H3z"/><path d="M12 9.5v5M12 17v.01" fill="none" stroke="#0b1620" stroke-width="2" stroke-linecap="round"/>'
};
const BN_LAB={apo:'Apoyo',din:'Dinero',pob:'Población',cri:'Crisis'};
function bnBuild(){
  const host=$('glc')&&$('glc').parentElement;if(!host||$('bnBar'))return;
  if(getComputedStyle(host).position==='static')host.style.position='relative';
  const st=document.createElement('style');
  st.textContent='#bnBar{position:absolute;top:44px;right:8px;z-index:5;display:flex;flex-direction:column;gap:5px;padding:6px 8px;border-radius:12px;background:rgba(14,22,30,.82);border:1px solid rgba(245,220,140,.28);box-shadow:0 2px 10px rgba(0,0,0,.35);pointer-events:none}'+
    '#bnBar .bn{display:flex;align-items:center;gap:6px;color:#f2ead6;font:600 13px/1 system-ui,-apple-system,sans-serif;white-space:nowrap}'+
    '#bnBar svg{width:16px;height:16px;fill:#f5dc8c;flex:none}'+
    '#bnBar .bn b{min-width:44px;text-align:right;font-variant-numeric:tabular-nums}';
  document.head.appendChild(st);
  const bar=document.createElement('div');bar.id='bnBar';bar.setAttribute('aria-hidden','true');
  bar.innerHTML=Object.keys(BN_ICO).map(k=>`<div class="bn" data-k="${k}" title="${BN_LAB[k]}"><svg viewBox="0 0 24 24">${BN_ICO[k]}</svg><b>–</b></div>`).join('');
  host.appendChild(bar);
}
function bnUpdate(){
  try{
    if(!$('bnBar'))bnBuild();
    const bar=$('bnBar');if(!bar)return;
    if(!CFG.barraNum||typeof G==='undefined'||!G||!G.nations){bar.style.display='none';return;}
    bar.style.display='flex';
    const n=P&&G.nations[P._cur];if(!n)return;
    const set=(k,t)=>{const e=bar.querySelector('[data-k="'+k+'"] b');if(e)e.textContent=t;};
    set('apo',n.approval==null?'–':Math.round(n.approval)+'%');
    set('din',typeof P.dinero==='number'?fmt(P.dinero):'–');
    set('pob',n.pop>0?(n.pop/1e6).toFixed(n.pop>=1e8?0:1)+' M':'–');
    const r=criOf(P._cur);set('cri',r==null?'–':Math.round(r)+'%');
  }catch(e){}
}
setInterval(bnUpdate,1000);
/* Interruptor en Ajustes (mismo patrón que tinte y pixel B2) */
{const _ssW=showSettings;showSettings=function(){_ssW();const b=$('sheetIn');if(!b)return;const x=document.createElement('button');x.className='item';
  x.innerHTML=`<span><div class="t">Barra de cifras del mapa: ${CFG.barraNum?'visible':'oculta'}</div><div class="s">Apoyo, dinero, población y crisis de tu país, en una columna sobre el mapa.</div></span>`;
  x.onclick=()=>{CFG.barraNum=CFG.barraNum?0:1;saveCfg();bnUpdate();showSettings();};
  const h3=b.querySelector('h3');if(h3)h3.after(x);};}
