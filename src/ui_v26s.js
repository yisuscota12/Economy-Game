/* ----- v2.6s: escena isométrica por bioma en la ficha de provincia; fachadas CC0 del atlas atlas/ciudad_v26s.webp ----- */
/* Cuadrícula isométrica 2:1; el terreno, las calles, los árboles y las fachadas se ordenan por profundidad (i+j). */
const SCN_ATLAS='atlas/ciudad_v26s.webp',SCN_AW=1152,SCN_AH=2304,SCN_NCELL=432,SCN_COLS=18;
function scnKind(b){const n=FICHA_BIO_NOM[b]||'';if(/coníferas/i.test(n))return 'con';if(/Desierto/i.test(n))return 'dun';if(/Pastizales|Sabanas|Tundra/i.test(n))return 'low';return 'bro';}
/* Hash FNV-1a del id de provincia: la misma provincia siempre produce la misma escena. */
function scnHash(s){let h=2166136261;for(let i=0;i<s.length;i++){h^=s.charCodeAt(i);h=Math.imul(h,16777619);}return h>>>0;}
function scnSVG(id){
  const i0=FICHA_IDX[id];if(i0===undefined||!FICHA_BIO||!FICHA_BIO[i0])return '';
  const b=FICHA_BIO[i0],kind=scnKind(b),col=FICHA_BIO_COL[b]||'#666',cub=FICHA_CUB?FICHA_CUB[i0]:255;
  const x=RG[id],pop=x&&x.pop>0?x.pop:0,lp=pop>0?Math.log10(Math.max(1,pop/1000)):0;
  let s=scnHash(id);const rnd=()=>{s=(Math.imul(s,1664525)+1013904223)>>>0;return s/4294967296;};
  const W=320,H=140,f=v=>v.toFixed(1);
  const cx=W/2,cy=H/2+4,hw=11,hh=5.5,G=7+Math.min(lp,4)*1.2;
  const P=(p,q)=>[cx+(p-q)*hw,cy+(p+q)*hh];
  let g=`<svg viewBox="0 0 ${W} ${H}" width="100%" aria-hidden="true" style="display:block;border-radius:10px;margin:0 0 8px">`;
  g+=`<rect width="${W}" height="${H}" fill="${col}" opacity=".55"/>`;
  const c0=P(-G,-G),c1=P(G,-G),c2=P(G,G),c3=P(-G,G);
  g+=`<polygon points="${[c0,c1,c2,c3].map(q=>f(q[0])+','+f(q[1])).join(' ')}" fill="${col}"/>`;
  for(let p=-G;p<G;p+=1)for(let q=-G;q<G;q+=1){if(rnd()<.55)continue;const a=P(p,q),bq=P(p+1,q),cq=P(p+1,q+1),dq=P(p,q+1);g+=`<polygon points="${[a,bq,cq,dq].map(z=>f(z[0])+','+f(z[1])).join(' ')}" fill="${rnd()>.5?'#fff':'#000'}" opacity="${f(.03+rnd()*.05)}"/>`;}
  if(cub===3){for(let p=-G;p<G;p+=2)for(let q=-G;q<G;q+=2){if(rnd()<.6)continue;const a=P(p,q),bq=P(p+2,q),cq=P(p+2,q+2),dq=P(p,q+2);g+=`<polygon points="${[a,bq,cq,dq].map(z=>f(z[0])+','+f(z[1])).join(' ')}" fill="${rnd()>.5?'#c9b75e':'#8aa84e'}" opacity=".45"/>`;}}
  const ra=Math.floor(rnd()*5)-2,rb=Math.floor(rnd()*5)-2;
  const roadA=[P(-G,ra),P(G,ra)],roadB=[P(rb,-G),P(rb,G)];
  for(const r of [roadA,roadB]){const pts=r.map(z=>f(z[0])+','+f(z[1])).join(' ');g+=`<polyline points="${pts}" fill="none" stroke="#6e6a60" stroke-width="5" stroke-linecap="round"/><polyline points="${pts}" fill="none" stroke="#d8d1bd" stroke-width="3" stroke-linecap="round"/>`;}
  const objs=[];
  const nV=kind==='dun'?8:(kind==='low'?30:(kind==='con'?36:40));
  for(let k=0;k<nV;k++){const p=(rnd()*2-1)*G,q=(rnd()*2-1)*G,[sx,sy]=P(p,q),vs=.7+rnd()*.6;
    let svg;
    if(kind==='con')svg=`<path d="M${f(sx)} ${f(sy-12*vs)} L${f(sx-5*vs)} ${f(sy)} L${f(sx+5*vs)} ${f(sy)}Z" fill="#1e4d2b"/>`;
    else if(kind==='dun')svg=`<rect x="${f(sx-1.5*vs)}" y="${f(sy-7*vs)}" width="${f(3*vs)}" height="${f(7*vs)}" rx="1.5" fill="#4f7a3a"/>`;
    else if(kind==='low')svg=`<ellipse cx="${f(sx)}" cy="${f(sy)}" rx="${f(4*vs)}" ry="${f(2*vs)}" fill="#4f7a3e"/>`;
    else svg=`<ellipse cx="${f(sx+1)}" cy="${f(sy+1)}" rx="${f(5*vs)}" ry="${f(2.5*vs)}" fill="#000" opacity=".25"/><circle cx="${f(sx)}" cy="${f(sy-5*vs)}" r="${f(5*vs)}" fill="#24552a"/><circle cx="${f(sx-1.5)}" cy="${f(sy-6.5*vs)}" r="${f(2.6*vs)}" fill="#3f7d35"/>`;
    objs.push({d:p+q,svg});}
  const nB=pop>0?Math.min(110,Math.round(14+14*lp)):0;
  for(let k=0;k<nB;k++){const p=(rnd()+rnd()-1)*G*.6,q=(rnd()+rnd()-1)*G*.6,[sx,sy]=P(p,q),cell=Math.floor(rnd()*SCN_NCELL);
    const cc=cell%SCN_COLS,cr=Math.floor(cell/SCN_COLS),bw=30,bh=44;
    const fp=[P(p-.6,q-.6),P(p+.6,q-.6),P(p+.6,q+.6),P(p-.6,q+.6)].map(z=>f(z[0])+','+f(z[1])).join(' ');
    const sh=`<polygon points="${fp}" fill="#8a8473" opacity=".75"/>`;
    const sp=`<svg x="${f(sx-bw/2)}" y="${f(sy-bh+2)}" width="${bw}" height="${bh}" viewBox="${cc*64} ${cr*96} 64 96" preserveAspectRatio="none" overflow="hidden"><image href="${SCN_ATLAS}" x="${-cc*64}" y="${-cr*96}" width="${SCN_AW}" height="${SCN_AH}"/></svg>`;
    objs.push({d:p+q,svg:sh+sp});}
  objs.sort((a,b)=>a.d-b.d);
  for(const o of objs)g+=o.svg;
  return g+'</svg>';
}
/* Se envuelve renderSel (ficha de provincia en #selInfo) sin reemplazarla: la escena se inserta al principio. */
{const _rsV26s=renderSel;renderSel=function(){_rsV26s.apply(this,arguments);try{const box=$('selInfo');if(!box||!G.sel||!RG[G.sel])return;const h=scnSVG(G.sel);if(h)box.insertAdjacentHTML('afterbegin','<div class="scn">'+h+'</div>');}catch(e){}};}
