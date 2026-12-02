/* ----- v2.6s: escena procedural por bioma en la ficha de provincia (sin texto nuevo; sin datos nuevos) ----- */
/* Vista aérea: terreno por bioma, campos, calles, vegetación con sombra y edificios con volumen según población. */
function scnKind(b){const n=FICHA_BIO_NOM[b]||'';if(/coníferas/i.test(n))return 'con';if(/Desierto/i.test(n))return 'dun';if(/Pastizales|Sabanas|Tundra/i.test(n))return 'low';return 'bro';}
/* Hash FNV-1a del id de provincia: la misma provincia siempre produce la misma escena. */
function scnHash(s){let h=2166136261;for(let i=0;i<s.length;i++){h^=s.charCodeAt(i);h=Math.imul(h,16777619);}return h>>>0;}
function scnSVG(id){
  const i=FICHA_IDX[id];if(i===undefined||!FICHA_BIO||!FICHA_BIO[i])return '';
  const b=FICHA_BIO[i],kind=scnKind(b),col=FICHA_BIO_COL[b]||'#666',cub=FICHA_CUB?FICHA_CUB[i]:255;
  const x=RG[id],pop=x&&x.pop>0?x.pop:0,lp=pop>0?Math.log10(Math.max(1,pop/1000)):0;
  let s=scnHash(id);const rnd=()=>{s=(Math.imul(s,1664525)+1013904223)>>>0;return s/4294967296;};
  const W=320,H=140,f=v=>v.toFixed(1);
  const cx=W/2+(rnd()-.5)*90,cy=H/2+(rnd()-.5)*40,R=22+Math.min(lp,4)*11;
  let g=`<svg viewBox="0 0 ${W} ${H}" width="100%" aria-hidden="true" style="display:block;border-radius:10px;margin:0 0 8px">`;
  g+=`<rect width="${W}" height="${H}" fill="${col}"/>`;
  for(let k=0;k<90;k++){g+=`<rect x="${f(rnd()*W)}" y="${f(rnd()*H)}" width="${f(8+rnd()*30)}" height="${f(6+rnd()*20)}" fill="${rnd()>.5?'#000':'#fff'}" opacity="${f(.03+rnd()*.08)}"/>`;}
  if(cub===3){for(let k=0;k<26;k++){g+=`<rect y="${f(k*H/26)}" width="${W}" height="${f(H/52)}" fill="${rnd()>.5?'#c9b75e':'#8aa84e'}" opacity=".3"/>`;}}
  if(kind==='dun'){for(let k=0;k<7;k++){const y=rnd()*H;g+=`<path d="M0 ${f(y)} Q ${f(W*.3)} ${f(y-10)} ${f(W*.6)} ${f(y+2)} T ${W} ${f(y-4)}" stroke="#000" stroke-opacity=".12" stroke-width="5" fill="none"/>`;}}
  const r1=cy+rnd()*20-10,r2=cy+rnd()*30-15;
  g+=`<path d="M0 ${f(r1)} Q ${f(cx)} ${f(cy+8)} ${W} ${f(r2)}" stroke="#6e6a60" stroke-width="6" fill="none"/><path d="M0 ${f(r1)} Q ${f(cx)} ${f(cy+8)} ${W} ${f(r2)}" stroke="#d8d1bd" stroke-width="4" fill="none"/>`;
  g+=`<path d="M${f(cx+8)} 0 Q ${f(cx-6)} ${f(cy)} ${f(cx+rnd()*16-8)} ${H}" stroke="#6e6a60" stroke-width="4" fill="none"/><path d="M${f(cx+8)} 0 Q ${f(cx-6)} ${f(cy)} ${f(cx+rnd()*16-8)} ${H}" stroke="#d8d1bd" stroke-width="2.4" fill="none"/>`;
  const nV=kind==='dun'?10:(kind==='low'?45:(kind==='con'?55:60));
  for(let k=0;k<nV;k++){const vx=rnd()*W,vy=rnd()*H,vs=.7+rnd()*.7;
    if(kind==='con'){g+=`<path d="M${f(vx+2)} ${f(vy+1)} L${f(vx-4*vs+2)} ${f(vy+6*vs)} L${f(vx+4*vs+2)} ${f(vy+6*vs)}Z" fill="#000" opacity=".25"/><path d="M${f(vx)} ${f(vy-7*vs)} L${f(vx-4.5*vs)} ${f(vy+4*vs)} L${f(vx+4.5*vs)} ${f(vy+4*vs)}Z" fill="#1e4d2b"/>`;}
    else if(kind==='low'){g+=`<ellipse cx="${f(vx+1)}" cy="${f(vy+1.5)}" rx="${f(4*vs)}" ry="${f(2*vs)}" fill="#000" opacity=".2"/><ellipse cx="${f(vx)}" cy="${f(vy)}" rx="${f(4*vs)}" ry="${f(2*vs)}" fill="#4f7a3e"/>`;}
    else if(kind==='dun'){g+=`<rect x="${f(vx-1.5*vs)}" y="${f(vy-7*vs)}" width="${f(3*vs)}" height="${f(9*vs)}" rx="1.5" fill="#4f7a3a"/><rect x="${f(vx+1.2*vs)}" y="${f(vy-3*vs)}" width="${f(2.2*vs)}" height="${f(4*vs)}" rx="1" fill="#4f7a3a"/>`;}
    else{const rr=(4+rnd()*2.5)*vs;g+=`<circle cx="${f(vx+2)}" cy="${f(vy+2)}" r="${f(rr)}" fill="#000" opacity=".25"/><circle cx="${f(vx)}" cy="${f(vy)}" r="${f(rr)}" fill="#24552a"/><circle cx="${f(vx-rr*.3)}" cy="${f(vy-rr*.3)}" r="${f(rr*.55)}" fill="#3f7d35"/>`;}}
  const nB=pop>0?Math.min(70,Math.round(8+10*lp)):0,bl=[];
  for(let k=0;k<nB;k++){const a=rnd()*6.2832,d=R*Math.sqrt(rnd());bl.push({x:cx+Math.cos(a)*d*1.5,y:cy+Math.sin(a)*d*.8,d,w:4+rnd()*5,dp:3+rnd()*3.5,h:3+rnd()*(4+lp*2)*(1-d/(R*1.6)),c:rnd()});}
  bl.sort((p,q)=>p.y-q.y);
  for(const o of bl){g+=`<rect x="${f(o.x-o.w/2+2)}" y="${f(o.y-o.dp/2+2)}" width="${f(o.w)}" height="${f(o.dp)}" fill="#000" opacity=".3"/>`;}
  for(const o of bl){const roof=o.c>.66?'#b9a98a':(o.c>.33?'#9a6b4e':'#7d8792'),wall=o.c>.66?'#e9e0cc':(o.c>.33?'#c9a27a':'#aab3bd');
    g+=`<rect x="${f(o.x-o.w/2)}" y="${f(o.y-o.h)}" width="${f(o.w)}" height="${f(o.h)}" fill="${wall}"/><rect x="${f(o.x+o.w/2)}" y="${f(o.y-o.h)}" width="${f(o.dp*.4)}" height="${f(o.h)}" fill="#000" opacity=".22"/><rect x="${f(o.x-o.w/2-.5)}" y="${f(o.y-o.h-o.dp*.6)}" width="${f(o.w+1)}" height="${f(o.dp*.6)}" fill="${roof}"/>`;}
  return g+'</svg>';
}
/* Se envuelve renderSel (ficha de provincia en #selInfo) sin reemplazarla: la escena se inserta al principio. */
{const _rsV26s=renderSel;renderSel=function(){_rsV26s.apply(this,arguments);try{const box=$('selInfo');if(!box||!G.sel||!RG[G.sel])return;const h=scnSVG(G.sel);if(h)box.insertAdjacentHTML('afterbegin','<div class="scn">'+h+'</div>');}catch(e){}};}
