/* ----- v2.6s: escena isométrica por bioma en la ficha de provincia; edificios completos CC0 (Kenney, Isometric Buildings) ----- */
/* Atlas atlas/edificios_v26s.webp; índice [x,y,w,h] de cada PNG. Cuadrícula isométrica 2:1; objetos ordenados por profundidad (i+j). */
const SCN_BLDATLAS='atlas/edificios_v26s.webp',SCN_BW=1024,SCN_BH=1168;
/* Suelo (losetas de Screaming Brain Studios, CC0): 0 bosque, 1 seco, 2 roca. */
const SCN_GRATLAS='atlas/suelo_v26s.webp',SCN_GRW=384,SCN_GRH=64;
function scnGround(b){const n=FICHA_BIO_NOM[b]||'';if(/Desierto/i.test(n))return 1;if(/Tundra/i.test(n))return 2;return 0;}
/* Torres (nivel alto de desarrollo, provincias de más de 1 M de habitantes): Pixel City, pixel32, CC0. */
const SCN_TOWATLAS='atlas/torres_v26s.webp',SCN_TOW=[[0, 0, 34, 66], [36, 0, 34, 65], [72, 0, 52, 63], [126, 0, 34, 60], [162, 0, 34, 58], [198, 0, 34, 58], [234, 0, 52, 56], [288, 0, 34, 54], [324, 0, 34, 51], [360, 0, 34, 50], [396, 0, 52, 48]],SCN_TOWW=1024,SCN_TOWH=68;
const SCN_BLD=[[0,0,132,130],[134,0,132,130],[268,0,132,130],[402,0,132,130],[536,0,132,128],[670,0,132,128],[804,0,132,128],[0,132,132,128],[134,132,133,127],[269,132,132,127],[403,132,132,127],[537,132,132,127],[671,132,132,127],[805,132,132,127],[0,262,132,127],[134,262,132,127],[268,262,132,127],[402,262,132,127],[536,262,132,127],[670,262,132,127],[804,262,133,127],[0,391,132,127],[134,391,132,127],[268,391,132,127],[402,391,133,127],[537,391,132,127],[671,391,133,127],[806,391,133,127],[0,520,132,127],[134,520,133,127],[269,520,133,127],[404,520,133,127],[539,520,132,127],[673,520,133,127],[808,520,133,127],[0,649,132,127],[134,649,133,127],[269,649,133,127],[404,649,132,127],[538,649,132,127],[672,649,132,127],[806,649,133,127],[0,778,133,127],[135,778,132,127],[269,778,132,127],[403,778,133,127],[538,778,132,127],[672,778,132,127],[806,778,132,127],[0,907,99,85],[101,907,99,85],[202,907,99,85],[303,907,99,85],[404,907,99,85],[505,907,99,85],[606,907,99,85],[707,907,99,85],[808,907,99,85],[909,907,100,85],[0,994,99,85],[101,994,99,85],[202,994,100,85],[304,994,99,85],[405,994,100,85],[507,994,99,85],[608,994,100,85],[710,994,99,85],[811,994,100,85],[913,994,99,85],[0,1081,100,85],[102,1081,100,85],[204,1081,99,85],[305,1081,100,85]];
/* Nivel medio (bloques de viviendas de unas 7 plantas): Sprite City Series 1 "Flats", CC0 (OpenGameArt). Recortes en atlas/edificios_medios_v26s.webp. */
const SCN_MIDATLAS='atlas/edificios_medios_v26s.webp',SCN_MIDW=481,SCN_MIDH=251,SCN_MID=[[0,0,253,251],[257,0,220,244]];
/* Árbol de copa (Isometric City, cityDetails_010, CC0): atlas/arbol_v26s.webp, 32×45. Se usa en la mitad de los árboles de bosque/pradera. */
const SCN_TREEATLAS='atlas/arbol_v26s.webp';
/* Farolas (Isometric City, cityDetails_005 y _006, CC0): atlas/farola_v26s.webp, dos sprites de 22×46 lado a lado. */
const SCN_LAMPATLAS='atlas/farola_v26s.webp';
/* Torres residenciales de 2×2 a 3×4 celdas con cubierta: muros de Retro Urban Kit (Kenney, CC0), renderizados en 3D a isométrico con three.js. Atlas atlas/torres_medias_v26s.webp; [x,y,w,h] de cada torre. Con balcones delante de muros íntegros. */
const SCN_RMATLAS='atlas/torres_medias_v26s.webp',SCN_RMW=1651,SCN_RMH=324,SCN_RM=[[0,0,158,306],[162,0,141,313],[307,0,131,316],[442,0,120,320],[566,0,110,324],[680,0,130,298],[814,0,121,302],[939,0,112,306],[1055,0,126,322],[1185,0,168,308],[1357,0,144,316],[1505,0,142,302]];
/* Edificios comerciales y rascacielos 3D (Kenney City Kit, Commercial, CC0) renderizados con la misma luz: atlas/ciudad3d_v26t.webp, 19 piezas. */
const SCN_C3ATLAS='atlas/ciudad3d_v26t.webp',SCN_C3W=2025,SCN_C3H=185,SCN_C3=[[0,0,111,164],[115,0,117,160],[236,0,128,141],[368,0,113,136],[485,0,133,107],[622,0,99,162],[725,0,104,167],[833,0,114,158],[951,0,125,167],[1080,0,122,144],[1206,0,114,124],[1324,0,104,159],[1432,0,88,157],[1524,0,113,131],[1641,0,90,173],[1735,0,68,183],[1807,0,73,167],[1884,0,59,181],[1947,0,74,185]];
/* Casas bajas 3D (Kenney City Kit, CC0, 16 modelos) renderizadas con la misma luz: atlas/ciudad_baja3d_v26t.webp. */
const SCN_LOWATLAS='atlas/ciudad_baja3d_v26t.webp',SCN_LOWW=1244,SCN_LOWH=190,SCN_LOW=[[0,0,64,186],[68,0,60,174],[132,0,58,171],[194,0,70,168],[268,0,68,172],[340,0,64,182],[408,0,64,190],[476,0,62,187],[542,0,70,169],[616,0,70,168],[690,0,76,181],[770,0,68,170],[842,0,64,168],[910,0,120,157],[1034,0,102,145],[1140,0,100,144]];
function scnKind(b){const n=FICHA_BIO_NOM[b]||'';if(/coníferas/i.test(n))return 'con';if(/Desierto/i.test(n))return 'dun';if(/Pastizales|Sabanas|Tundra/i.test(n))return 'low';return 'bro';}
/* Hash FNV-1a del id de provincia: la misma provincia siempre produce la misma escena. */
function scnHash(s){let h=2166136261;for(let i=0;i<s.length;i++){h^=s.charCodeAt(i);h=Math.imul(h,16777619);}return h>>>0;}
function scnSVG(id){
  const i0=FICHA_IDX[id];if(i0===undefined||!FICHA_BIO||!FICHA_BIO[i0])return '';
  const b=FICHA_BIO[i0],kind=scnKind(b),col=FICHA_BIO_COL[b]||'#666',cub=FICHA_CUB?FICHA_CUB[i0]:255;
  const x=RG[id],pop=x&&x.pop>0?x.pop:0,lp=pop>0?Math.log10(Math.max(1,pop/1000)):0;
  let s=scnHash(id);const rnd=()=>{s=(Math.imul(s,1664525)+1013904223)>>>0;return s/4294967296;};
  const W=320,H=180,f=v=>v.toFixed(1);
  const cx=W/2,cy=H/2+4,hw=11,hh=5.5,G=7+Math.min(lp,4)*1.2;
  const P=(p,q)=>[cx+(p-q)*hw,cy+(p+q)*hh];
  let g=`<svg viewBox="0 0 ${W} ${H}" width="100%" aria-hidden="true" style="display:block;border-radius:10px;margin:0 0 8px">`;
  g+=`<rect width="${W}" height="${H}" fill="#1a2430"/><defs><filter id="scnGrade" color-interpolation-filters="sRGB"><feColorMatrix type="saturate" values=".8"/></filter></defs><g filter="url(#scnGrade)">`;
  const c0=P(-G,-G),c1=P(G,-G),c2=P(G,G),c3=P(-G,G);
  const gk=scnGround(b);const baseC=['#2b3e2c','#8a7650','#6f6a60'][gk];/* relleno bajo el suelo: tapa las costuras entre losetas */
  g+=`<polygon points="${[c0,c1,c2,c3].map(z=>f(z[0])+','+f(z[1])).join(' ')}" fill="${baseC}"/>`;
  for(let p=-G;p<G;p+=2)for(let q=-G;q<G;q+=2){const tx=P(p,q+2)[0],ty=P(p,q)[1];g+=`<svg x="${f(tx)}" y="${f(ty)}" width="44" height="22" viewBox="0 0 128 64" preserveAspectRatio="none"><image href="${SCN_GRATLAS}" x="${-gk*128}" y="0" width="${SCN_GRW}" height="${SCN_GRH}"/></svg>`;}
  if(cub===3){for(let p=-G;p<G;p+=2)for(let q=-G;q<G;q+=2){if(rnd()<.6)continue;const a=P(p,q),bq=P(p+2,q),cq=P(p+2,q+2),dq=P(p,q+2);g+=`<polygon points="${[a,bq,cq,dq].map(z=>f(z[0])+','+f(z[1])).join(' ')}" fill="${rnd()>.5?'#c9b75e':'#8aa84e'}" opacity=".45"/>`;}}
  /* Red vial (losetas CC0 de Kenney, 15 piezas por bordes). Paseos aleatorios desde el centro con curvas y ramas; cada celda
     elige su loseta según sus vecinos (bit 1=N, 2=E, 4=S, 8=W). Las celdas de carretera no reciben edificios ni árboles. */
  const RDK={1:0,3:1,2:2,7:3,5:4,9:5,8:6,6:7,11:8,4:9,14:10,10:11,12:12,13:13,15:14};
  const RD=new Set(),RC=[],rk=(p,q)=>p+','+q,isR=(p,q)=>RD.has(rk(p,q));
  const addR=(p,q)=>{const k=rk(p,q);if(!RD.has(k)){RD.add(k);RC.push([p,q]);}};
  const walk=(p,q,dir,len)=>{for(let s=0;s<len;s++){if(p<-G||p>=G||q<-G||q>=G)break;addR(p,q);if(rnd()<.3)dir=(dir+(rnd()<.5?1:3))%4;p+=[0,1,0,-1][dir];q+=[-1,0,1,0][dir];}};
  const d0=Math.floor(rnd()*4);
  walk(0,0,d0,Math.round(G*1.6));
  walk(0,0,(d0+2)%4,Math.round(G*1.2));
  const nBr=2+Math.floor(lp*1.5);
  for(let k=0;k<nBr;k++){const [bp,bq]=RC[Math.floor(rnd()*RC.length)];walk(bp,bq,Math.floor(rnd()*4),3+Math.floor(rnd()*Math.round(G*.6)));}
  /* Calzada 3D (Retro Urban Kit, CC0): centro de asfalto y, en cada lado sin carretera vecina, lateral con acera.
     atlas/calles3d_v26t.webp: [centro, acera S, acera E, acera N, acera W, giro SE, NE, NW, SW], losetas de 256 px; los giros sustituyen al centro y a los laterales en celdas con dos brazos contiguos; el rombo mide 242 px = 1 celda. */
  const RT3=(p,q)=>{const N=isR(p,q-1),E=isR(p+1,q),S=isR(p,q+1),W=isR(p-1,q);const [cx,cy]=P(p+.5,q+.5),sc=22/242,SZ=256*sc,x0=cx-128*sc,y0=cy-128*sc;
    const mk=k=>`<svg x="${f(x0)}" y="${f(y0)}" width="${f(SZ)}" height="${f(SZ)}" viewBox="0 0 256 256" overflow="hidden"><image href="atlas/calles3d_v26t.webp" x="${-k*256}" y="0" width="2304" height="256"/></svg>`;
    const arms=(N?1:0)+(E?1:0)+(S?1:0)+(W?1:0);
    if(arms===2&&!((N&&S)||(E&&W)))return mk(S&&E?5:(N&&E?6:(N&&W?7:8)));
    let o=mk(0);if(!S)o+=mk(1);if(!E)o+=mk(2);if(!N)o+=mk(3);if(!W)o+=mk(4);return o;};
  for(const [p,q] of RC)g+=RT3(p,q);
  const objs=[];
  /* Farolas en el bordillo: en el punto medio de una arista de la celda de carretera cuyo vecino no es carretera (acera). */
  for(const [p,q] of RC){if(rnd()>=.18)continue;
    const free=[[p+.5,q,isR(p,q-1)],[p+1,q+.5,isR(p+1,q)],[p+.5,q+1,isR(p,q+1)],[p,q+.5,isR(p-1,q)]].filter(e=>!e[2]);
    if(!free.length)continue;
    const e=free[Math.floor(rnd()*free.length)],[lx,ly]=P(e[0],e[1]),k=rnd()<.5?0:1;
    objs.push({d:e[0]+e[1],svg:`<svg x="${f(lx-4.5)}" y="${f(ly-17)}" width="9" height="19" viewBox="0 0 22 46" preserveAspectRatio="xMidYMax meet"><image href="${SCN_LAMPATLAS}" x="${-k*22}" y="0" width="44" height="46"/></svg>`});}
  /* Celdas candidatas: las que tocan carretera se rellenan primero; cada celda aloja como mucho un objeto (edificio, árbol o nada). */
  const used=new Set(),cand=[];
  /* Cuadrícula entera (las calzadas caen en enteros): con G fraccionaria, las celdas quedaban desfasadas y pisaban calles. */
  const GI=Math.floor(G);
  for(let p=-GI;p<GI;p++)for(let q=-GI;q<GI;q++){
    if(isR(p,q))continue;
    const near=isR(p-1,q)||isR(p+1,q)||isR(p,q-1)||isR(p,q+1);
    cand.push({p,q,k:(near?0:1)+rnd()*.9});}
  cand.sort((a,b)=>a.k-b.k);
  const nB=pop>0?Math.min(70,Math.round(10+7*lp)):0;
  let nb=0;
  for(const c of cand){
    if(nb>=nB)break;
    const {p,q}=c;used.add(rk(p,q));nb++;
    const [sx,sy]=P(p+.5,q+.5);
    const c3=lp>=3&&rnd()<.3;
    const retro=!c3&&lp>=3&&rnd()<.45;
    let tbx,tby,tbw,tbh,tatlas,tW,tH;
    if(c3||(lp>=2&&rnd()<.4)){[tbx,tby,tbw,tbh]=SCN_C3[Math.floor(rnd()*SCN_C3.length)];tatlas=SCN_C3ATLAS;tW=SCN_C3W;tH=SCN_C3H;}
    else if(retro){[tbx,tby,tbw,tbh]=SCN_RM[Math.floor(rnd()*SCN_RM.length)];tatlas=SCN_RMATLAS;tW=SCN_RMW;tH=SCN_RMH;}
    else{[tbx,tby,tbw,tbh]=SCN_LOW[Math.floor(rnd()*SCN_LOW.length)];tatlas=SCN_LOWATLAS;tW=SCN_LOWW;tH=SCN_LOWH;}
    const dw=tatlas===SCN_LOWATLAS?17:30,sc=dw/tbw,dh=tbh*sc;
    /* Sombra proyectada hacia la derecha (luz desde la izquierda), anclada a la base de la celda. */
    const sh=`<ellipse cx="${f(sx+dw*.3)}" cy="${f(sy+1)}" rx="${f(dw*.6)}" ry="${f(3.5)}" fill="#000" opacity=".3"/>`;
    const sp=`<svg x="${f(sx-dw/2)}" y="${f(sy-dh+4)}" width="${f(dw)}" height="${f(dh)}" viewBox="${tbx} ${tby} ${tbw} ${tbh}" preserveAspectRatio="none" overflow="hidden"><image href="${tatlas}" x="${-tbx}" y="${-tby}" width="${tW}" height="${tH}"/></svg>`;
    objs.push({d:p+q+1,svg:sh+sp});}
  /* Árboles y vegetación: una celda libre cada vez. Sin manchas circulares: solo sprites de árbol o formas propias del bioma. */
  const nV=kind==='dun'?8:(kind==='low'?30:(kind==='con'?36:40));
  let nv=0;
  for(const c of cand){
    if(nv>=nV)break;
    const {p,q}=c;if(used.has(rk(p,q))||rnd()>.45)continue;
    used.add(rk(p,q));nv++;
    const [sx,sy]=P(p+.5+(rnd()-.5)*.3,q+.5+(rnd()-.5)*.3),vs=.8+rnd()*.3;
    let svg;
    if(kind==='con')svg=`<ellipse cx="${f(sx+1.5)}" cy="${f(sy+1)}" rx="${f(4*vs)}" ry="${f(2*vs)}" fill="#000" opacity=".28"/><path d="M${f(sx)} ${f(sy-13*vs)} L${f(sx-4.5*vs)} ${f(sy)} L${f(sx+4.5*vs)} ${f(sy)}Z" fill="#1d4a2a"/>`;
    else if(kind==='dun')svg=`<ellipse cx="${f(sx+1)}" cy="${f(sy+1)}" rx="${f(3*vs)}" ry="${f(1.5*vs)}" fill="#000" opacity=".25"/><rect x="${f(sx-1.5*vs)}" y="${f(sy-8*vs)}" width="${f(3*vs)}" height="${f(8*vs)}" rx="1.5" fill="#6b7f4a"/>`;
    else if(kind==='low')svg=`<ellipse cx="${f(sx+1)}" cy="${f(sy+1)}" rx="${f(4*vs)}" ry="${f(2*vs)}" fill="#000" opacity=".25"/><ellipse cx="${f(sx)}" cy="${f(sy)}" rx="${f(4*vs)}" ry="${f(2*vs)}" fill="#6a8a48"/>`;
    else svg=`<ellipse cx="${f(sx+2*vs)}" cy="${f(sy+1)}" rx="${f(5*vs)}" ry="${f(2*vs)}" fill="#000" opacity=".28"/><image href="${SCN_TREEATLAS}" x="${f(sx-6*vs)}" y="${f(sy-17*vs)}" width="${f(12*vs)}" height="${f(17*vs)}" preserveAspectRatio="xMidYMax meet"/>`;
    objs.push({d:p+q+1,svg});}
  /* Farolas (van en el bordillo, ver arriba) se ordenan con el resto de objetos. */

  objs.sort((a,b)=>a.d-b.d);
  for(const o of objs)g+=o.svg;
  g+='</g><defs><radialGradient id="scnVig" cx="50%" cy="50%" r="72%"><stop offset="55%" stop-color="#0b0f14" stop-opacity="0"/><stop offset="100%" stop-color="#0b0f14" stop-opacity=".7"/></radialGradient></defs><rect width="'+W+'" height="'+H+'" fill="url(#scnVig)"/>';
  return g+'</svg>';
}
/* Se envuelve renderSel (ficha de provincia en #selInfo) sin reemplazarla: la escena se inserta al principio. */
{const _rsV26s=renderSel;renderSel=function(){_rsV26s.apply(this,arguments);try{const box=$('selInfo');if(!box||!G.sel||!RG[G.sel])return;const id=G.sel;
  /* Render 3D precalculado (atlas/scn3d/<id>.webp); si no existe, se recurre a la escena SVG 2D. */
  const wrap=document.createElement('div');wrap.className='scn';
  const im=document.createElement('img');im.alt='';im.src='atlas/scn3d/'+id.replace(/[^\w-]/g,'_')+'.webp';
  im.style.cssText='display:block;width:100%;height:auto;border-radius:10px;margin:0 0 8px';
  im.onerror=()=>{const h=scnSVG(id);if(h)wrap.innerHTML=h;};
  wrap.appendChild(im);box.insertBefore(wrap,box.firstChild);}catch(e){}};}
