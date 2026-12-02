/* ----- v2.6s: escena vectorial plana por bioma en la ficha de provincia (sin texto nuevo; sin datos nuevos) ----- */
/* Tipo de vegetación según el nombre del bioma ya existente en FICHA_BIO_NOM: coníferas, dunas, baja o árboles redondos. */
function scnKind(b){const n=FICHA_BIO_NOM[b]||'';if(/coníferas/i.test(n))return 'con';if(/Desierto/i.test(n))return 'dun';if(/Pastizales|Sabanas|Tundra/i.test(n))return 'low';return 'bro';}
/* Hash FNV-1a del id de provincia: la misma provincia siempre produce la misma escena. */
function scnHash(s){let h=2166136261;for(let i=0;i<s.length;i++){h^=s.charCodeAt(i);h=Math.imul(h,16777619);}return h>>>0;}
function scnSVG(id){
  const i=FICHA_IDX[id];if(i===undefined||!FICHA_BIO||!FICHA_BIO[i])return '';
  const b=FICHA_BIO[i],kind=scnKind(b),col=FICHA_BIO_COL[b]||'#666';
  const x=RG[id],pop=x&&x.pop>0?x.pop:0;
  let s=scnHash(id);const rnd=()=>{s=(Math.imul(s,1664525)+1013904223)>>>0;return s/4294967296;};
  const W=320,H=120,gy=84;
  let g=`<svg viewBox="0 0 ${W} ${H}" width="100%" aria-hidden="true" style="display:block;border-radius:10px;margin:0 0 8px"><defs><linearGradient id="scS" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#9fd3f0"/><stop offset="1" stop-color="#e8f3f8"/></linearGradient></defs>`;
  g+=`<rect width="${W}" height="${H}" fill="url(#scS)"/>`;
  let d=`M0 ${gy} `;for(let k=0;k<=8;k++)d+=`L${(k*W/8).toFixed(0)} ${(gy-10-rnd()*14).toFixed(0)} `;d+=`L${W} ${H} L0 ${H}Z`;
  g+=`<path d="${d}" fill="${col}" opacity=".45"/><rect y="${gy}" width="${W}" height="${H-gy}" fill="${col}"/>`;
  const nV=kind==='dun'?0:(kind==='low'?14:26);
  for(let k=0;k<nV;k++){const vx=rnd()*W,vs=.7+rnd()*.6,vy=gy+4+rnd()*(H-gy-6);
    if(kind==='con')g+=`<path d="M${vx.toFixed(1)} ${(vy-18*vs).toFixed(1)} L${(vx-7*vs).toFixed(1)} ${vy.toFixed(1)} L${(vx+7*vs).toFixed(1)} ${vy.toFixed(1)}Z" fill="#1e4d2b"/>`;
    else if(kind==='low')g+=`<ellipse cx="${vx.toFixed(1)}" cy="${vy.toFixed(1)}" rx="${(5*vs).toFixed(1)}" ry="${(2*vs).toFixed(1)}" fill="#3f6b3a"/>`;
    else g+=`<rect x="${(vx-1.5).toFixed(1)}" y="${(vy-6*vs).toFixed(1)}" width="3" height="${(6*vs).toFixed(1)}" fill="#4a3525"/><circle cx="${vx.toFixed(1)}" cy="${(vy-8*vs).toFixed(1)}" r="${(6*vs).toFixed(1)}" fill="#2f6b2f"/>`;}
  if(kind==='dun')g+=`<path d="M0 ${gy+6} Q80 ${gy-8} 160 ${gy+4} T320 ${gy+2} L320 ${H} L0 ${H}Z" fill="#e6c27a"/>`;
  const nH=pop>0?Math.min(8,Math.round(2*Math.log10(Math.max(1,pop/1000)))):0;
  for(let k=0;k<nH;k++){const hx=20+rnd()*(W-40),hy=gy+8+rnd()*(H-gy-14),hs=.8+rnd()*.5;
    g+=`<rect x="${hx.toFixed(1)}" y="${hy.toFixed(1)}" width="${(7*hs).toFixed(1)}" height="${(5*hs).toFixed(1)}" fill="#efe3c8" stroke="#6b5a40" stroke-width=".5"/><path d="M${(hx-1).toFixed(1)} ${hy.toFixed(1)} L${(hx+3.5*hs).toFixed(1)} ${(hy-3.5*hs).toFixed(1)} L${(hx+7*hs+1).toFixed(1)} ${hy.toFixed(1)}Z" fill="#a0523d"/>`;}
  return g+'</svg>';
}
/* Se envuelve renderSel (ficha de provincia en #selInfo) sin reemplazarla: la escena se inserta al principio. */
{const _rsV26s=renderSel;renderSel=function(){_rsV26s.apply(this,arguments);try{const box=$('selInfo');if(!box||!G.sel||!RG[G.sel])return;const h=scnSVG(G.sel);if(h)box.insertAdjacentHTML('afterbegin','<div class="scn">'+h+'</div>');}catch(e){}};}
