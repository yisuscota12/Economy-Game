/* ===== v2.9a: silueta anatómica dinámica (arte propio, esquemático, por capas) =====
   Frente y espalda. Cada órgano toma la salud de su sistema (v28adSystems) y cambia de color.
   Órganos con forma propia (lóbulos, cámaras, vasos, circunvoluciones). Animación: latido, respiración,
   flujo en la aorta, pulsos del intestino, cerebro, riñón y glándulas. Solo en Medio y Realista. */
const V29A={view:'front',raf:0,last:0};
const V29A_SYS_COL={circulatorio:'#ff6b6b',respiratorio:'#6fd3ff',nervioso:'#c79bff',muscular:'#ffb27a',esqueletico:'#e8e4d0',renal:'#7fe0a8',digestivo:'#f2d46b',inmune:'#8fd1c9',endocrino:'#ff9ed6'};
function v29aHealthCol(v){return v>=60?'#4cd964':v>=30?'#f2b233':'#e0524d';}
// Cada órgano: sistema, vista ('f','b' o 'fb'), y función de dibujo (ctx, val, t, anim) que arma su forma.
const V29A_BODY_FILL='#16202c';
function v29aPath(ctx,fn){ctx.beginPath();fn(ctx);}
const V29A_DRAW={
  thyroid(ctx){ctx.beginPath();ctx.moveTo(120,52);ctx.bezierCurveTo(116,50,112,53,113,57);ctx.bezierCurveTo(114,60,117,59,120,57);ctx.bezierCurveTo(123,59,126,60,127,57);ctx.bezierCurveTo(128,53,124,50,120,52);ctx.closePath();},
  adrenalL(ctx){ctx.beginPath();ctx.moveTo(98,116);ctx.lineTo(104,114);ctx.lineTo(102,122);ctx.lineTo(96,124);ctx.closePath();},
  adrenalR(ctx){ctx.beginPath();ctx.moveTo(142,116);ctx.lineTo(136,114);ctx.lineTo(138,122);ctx.lineTo(144,124);ctx.closePath();},
  liver(ctx){ctx.beginPath();ctx.moveTo(90,152);ctx.bezierCurveTo(94,138,118,136,124,146);ctx.bezierCurveTo(128,158,118,166,102,168);ctx.bezierCurveTo(92,170,88,162,90,152);ctx.closePath();},
  spleen(ctx){ctx.beginPath();ctx.moveTo(146,146);ctx.bezierCurveTo(156,144,160,162,150,166);ctx.bezierCurveTo(146,160,144,152,146,146);ctx.closePath();},
  brain(ctx){ctx.beginPath();ctx.moveTo(120,-4);ctx.bezierCurveTo(129,-6,134,2,133,8);ctx.bezierCurveTo(134,14,129,18,123,17);ctx.lineTo(117,17);ctx.bezierCurveTo(111,18,106,14,107,8);ctx.bezierCurveTo(106,2,111,-6,120,-4);ctx.closePath();ctx.moveTo(120,-4);ctx.lineTo(120,17);ctx.moveTo(111,2);ctx.quadraticCurveTo(115,5,112,9);ctx.moveTo(129,2);ctx.quadraticCurveTo(125,5,128,9);ctx.moveTo(116,17);ctx.quadraticCurveTo(120,19,124,17);},
  lungL(ctx){ctx.beginPath();ctx.moveTo(116,88);ctx.bezierCurveTo(104,84,94,94,92,112);ctx.bezierCurveTo(90,128,96,144,108,146);ctx.bezierCurveTo(114,146,118,138,118,126);ctx.lineTo(118,96);ctx.bezierCurveTo(118,90,117,89,116,88);ctx.closePath();ctx.moveTo(96,118);ctx.quadraticCurveTo(104,116,114,120);},
  lungR(ctx){ctx.beginPath();ctx.moveTo(124,88);ctx.bezierCurveTo(136,84,146,94,148,112);ctx.bezierCurveTo(150,128,144,144,132,146);ctx.bezierCurveTo(126,146,122,138,122,126);ctx.lineTo(122,96);ctx.bezierCurveTo(122,90,123,89,124,88);ctx.closePath();ctx.moveTo(144,118);ctx.quadraticCurveTo(136,116,126,120);},
  gut(ctx){ctx.beginPath();ctx.moveTo(112,178);ctx.ellipse(104,178,9,6,0.3,0,Math.PI*2);ctx.moveTo(128,172);ctx.ellipse(120,172,9,6,-0.2,0,Math.PI*2);ctx.moveTo(144,178);ctx.ellipse(136,178,8,6,0.2,0,Math.PI*2);ctx.moveTo(119,192);ctx.ellipse(110,192,9,6,0,0,Math.PI*2);ctx.moveTo(137,194);ctx.ellipse(128,194,9,6,0,0,Math.PI*2);ctx.moveTo(126,206);ctx.ellipse(118,206,8,5,0,0,Math.PI*2);},
  heart(ctx){ctx.beginPath();ctx.moveTo(124,110);ctx.bezierCurveTo(112,100,106,112,110,124);ctx.bezierCurveTo(114,134,120,140,126,146);ctx.bezierCurveTo(134,140,138,130,138,122);ctx.bezierCurveTo(138,110,130,102,124,110);ctx.closePath();ctx.moveTo(124,110);ctx.lineTo(124,100);ctx.moveTo(122,100);ctx.quadraticCurveTo(130,90,140,96);ctx.moveTo(116,122);ctx.quadraticCurveTo(124,126,134,122);ctx.moveTo(124,116);ctx.quadraticCurveTo(127,130,125,142);},
  aorta(ctx){ctx.beginPath();ctx.moveTo(-3,0);ctx.bezierCurveTo(-4,-18,8,-26,14,-14);ctx.lineTo(18,-12);ctx.moveTo(-3,0);ctx.bezierCurveTo(-5,6,-4,14,-2,20);},
  stomach(ctx){ctx.beginPath();ctx.moveTo(110,164);ctx.bezierCurveTo(118,156,136,156,146,164);ctx.bezierCurveTo(152,172,150,186,140,188);ctx.bezierCurveTo(132,190,124,186,122,182);ctx.bezierCurveTo(118,178,112,176,110,164);ctx.closePath();},
  pancreas(ctx){ctx.beginPath();ctx.moveTo(110,184);ctx.bezierCurveTo(118,178,132,178,146,182);ctx.bezierCurveTo(148,186,140,190,128,190);ctx.bezierCurveTo(118,190,112,188,110,184);ctx.closePath();},
  kidneyL(ctx){ctx.beginPath();ctx.moveTo(100,122);ctx.bezierCurveTo(108,118,110,142,102,144);ctx.bezierCurveTo(96,146,94,126,100,122);ctx.closePath();ctx.moveTo(104,128);ctx.lineTo(102,136);},
  kidneyR(ctx){ctx.beginPath();ctx.moveTo(132,126);ctx.bezierCurveTo(140,122,142,146,134,148);ctx.bezierCurveTo(128,150,126,130,132,126);ctx.closePath();ctx.moveTo(136,132);ctx.lineTo(134,140);},
  pecL(ctx){ctx.beginPath();ctx.moveTo(119,68);ctx.bezierCurveTo(112,64,102,70,98,82);ctx.bezierCurveTo(96,92,104,102,116,102);ctx.lineTo(119,100);ctx.closePath();ctx.moveTo(112,80);ctx.lineTo(106,86);ctx.moveTo(110,90);ctx.lineTo(104,94);},
  pecR(ctx){ctx.beginPath();ctx.moveTo(121,68);ctx.bezierCurveTo(128,64,138,70,142,82);ctx.bezierCurveTo(144,92,136,102,124,102);ctx.lineTo(121,100);ctx.closePath();ctx.moveTo(128,80);ctx.lineTo(134,86);ctx.moveTo(130,90);ctx.lineTo(136,94);},
  traps(ctx){ctx.beginPath();ctx.moveTo(120,56);ctx.quadraticCurveTo(104,64,94,76);ctx.lineTo(104,84);ctx.quadraticCurveTo(114,98,120,118);ctx.quadraticCurveTo(126,98,136,84);ctx.lineTo(146,76);ctx.quadraticCurveTo(136,64,120,56);ctx.closePath();},
  latsL(ctx){ctx.beginPath();ctx.moveTo(96,92);ctx.quadraticCurveTo(86,112,96,132);ctx.quadraticCurveTo(104,144,116,138);ctx.lineTo(116,112);ctx.quadraticCurveTo(108,100,96,92);ctx.closePath();},
  latsR(ctx){ctx.beginPath();ctx.moveTo(144,92);ctx.quadraticCurveTo(154,112,144,132);ctx.quadraticCurveTo(136,144,124,138);ctx.lineTo(124,112);ctx.quadraticCurveTo(132,100,144,92);ctx.closePath();},
  spine(ctx){ctx.beginPath();for(let i=0;i<12;i++){const y=-60+i*11;ctx.rect(-4,y,8,6);}ctx.moveTo(0,-62);ctx.lineTo(0,70);},
  ribs(ctx){ctx.beginPath();for(let i=0;i<4;i++){const yy=i*12;ctx.moveTo(-24,yy);ctx.quadraticCurveTo(0,yy+8,24,yy);}}
};
// Órganos en coordenadas del cuerpo (x,y) con escala sc.
// Órganos en pixel art propio (cuadrícula dibujada a mano, no copiada). Paleta en grises:
// el color de salud se multiplica encima, así el sombreado se conserva.
const V29P={
heart:["..dd....dd..",".dmmd..dmmd.","dmlmmddmmmmd","dmlmmmmmmmmd","dmmmmmmmmmmd",".dmmmmmmmmd.","..dmmmmmmd..","...dmmmmd...","....dmmd....",".....dd....."],
brain:["...dddddd...",".ddmlmmmmdd.","dmmmlmmmmmmd","dmmddmmdmmmd","dmmmmmdmmmmd","dmmdddmmdmmd",".dmmmmmmmmd.","..dddddddd.."],
lung:["..dddddd..",".dmlllmmd.","dmllmmmmmd","dmlmmmmmmd","dmmmmmmmmd","dmmmmmmmmd","dmmmmmmmmd",".dmmmmmmd..",".dmmmmmmd..","..dmmmmd..","...dddd..."],
stomach:["..dddddd..",".dmlllmmd.","dmllmmmmmd","dmlmmmmmmd","dmmmmmmmmd","dmmmmmmmmd",".dmmmmmmmd","..dmmmmmd.","...ddddd.."],
liver:["..ddddddd...",".dmmmmmmmmd..","dmllmmmmmmmd.","dmlmmmmmmmmdd","dmmmmmmmmmmmd",".dmmmmmmmmmmd","..dmmmmmmmmd.","...dddddddd.."],
spleen:[".dmmd.","dmlmmd","dmlmmd","dmmmmd",".dmmd.","..dd.."],
pancreas:["dmmmmmmmmmmd","dmlllmmmmmmd","dmmmmmmmmmmd","ddddddddddd."],
gut:["dddddddddddd","dmmmdmmmdmmd","dmmmdmmmdmmd","dddddddddddd","dmmmdmmmdmmd","dmmmdmmmdmmd","dddddddddddd"],
kidney:["..dddd..",".dmmmmd.","dmlmmmmd","dmlmmmmd","dmmmmmmd","dmmmmmmd","dmmmmmmd","dmmmmmmd",".dmmmmd.","..dddd.."],
adrenal:[".dddd.","dmmmmd","dmlmmd","dmmmmd",".dmmd.","..dd.."],
thyroid:["dmmmd..dmmmd","dmlmd..dmlmd","..dmmmmmmd.."],
traps:["......dddd......","....ddmmmmdd....","..ddmlmmmmmmdd..",".ddmlmmmmmmmmdd.","ddmmmmmmmmmmmmdd","dmmmmmmmmmmmmmmd",".dmmmmmmmmmmmmd.","..dmmmmmmmmmmd..","....dmmmmmmd...."],
lat:["ddddd.....","dmmmmmd...","dmlmmmmd..","dmlmmmmmd.","dmlmmmmmmd","dmmmmmmmmd",".dmmmmmmmd","..dmmmmmmd","...dmmmmd.","....dmmd..",".....dd..."],
artPulm:["...ddd...", "..dmmmd..", "dddmmmddd", "dmd.m.dmd", "dmd...dmd", "dmd...dmd", "dd.....dd"],
venaPulm:["dmd.dmd", "dmd.dmd", "dmmmmmd", "..dmd..", "..dmd..", "..dmd..", "...d..."],
vena:["dmmd", "dlmd", "dmmd", "dmmd", "dmmd", "dmmd", "dmmd", "dmmd", "dmmd", "dmmd", "dmmd", "dddd"],
aorta:["...ddddddd...", "..dmmmmmmmd..", ".dmmd...dmmd.", ".dmd.....dmd.", "dmd.......dmd", "dmd.......dmd", "dmd.......dmd", "dmd.......dmd", "dd.........dd"],
pec:["dddddddddd..","dmmmmmmmmmd.","dmlmmmmmmmmd","dmmmmmmmmmmd","dmmmmmmmmmd.",".dmmmmmmmmd.","..dmmmmmmd..","...dmmmmd..."]
};
function v29pDraw(ctx,o,val,t,hb){
  const g=V29P[o.px];const cols=Math.max(...g.map(r=>r.length));
  const hc=v29pHex(v29aHealthCol(val));
  const base=(o.pal||['#505050','#909090','#e0e0e0']).map(v29pHex);
  // Color base * tinte de salud (70% salud, 30% base): el tono del órgano se conserva y la salud se lee.
  const mul=(c,k)=>'rgb('+c.map((v,n)=>Math.min(255,Math.round(v*(0.3+0.7*hc[n]/255)*k))).join(',')+')';
  // healthDom: el color de salud es el dominante y la luminancia de la paleta da el sombreado.
  const lumOf=c=>0.3*c[0]+0.59*c[1]+0.11*c[2];const Lmax=lumOf(base[2])||1;
  const hd=(c,k)=>'rgb('+hc.map(h=>Math.min(255,Math.round(h*Math.min(1,lumOf(c)/Lmax)*k))).join(',')+')';
  // Tres tonos por nivel: [0] base, [1] luz (arriba/izquierda), [2] sombra (abajo/derecha).
  const mk=(c,k)=>o.healthDom?hd(c,k):mul(c,k);
  const C={d:[mk(base[0],1),mk(base[0],1.12),mk(base[0],0.78)],m:[mk(base[1],1),mk(base[1],1.12),mk(base[1],0.8)],l:[mk(base[2],1),mk(base[2],1.06),mk(base[2],0.85)]};
  let sc=1;
  if(o.beat){const bpm=62+(100-val)*0.4+(100-(hb.est??50))*0.2;const ph=(t/60000*bpm)%1;const p=Math.max(0,1-ph*4);sc=1+0.08*p;}
  if(o.breath){const rate=14+(100-(hb.resp??val))*0.12;const ph=(t/60000*rate)%1;const br=0.5-0.5*Math.cos(2*Math.PI*ph);sc=1+0.05*br;}
  if(o.idle)sc*=1+0.012*Math.sin(t/900);
  const w=cols*o.cell,h=g.length*o.cell;
  ctx.save();ctx.translate(o.x,o.y);ctx.scale(sc,sc);if(o.flip)ctx.scale(-1,1);
  ctx.globalAlpha=Math.min(1,0.5+0.5*(val/100));
  // Sombra suave bajo el órgano (da volumen sobre el esqueleto)
  ctx.fillStyle='rgba(0,0,0,0.28)';ctx.beginPath();ctx.ellipse(o.flip?0:0,h/2+o.cell*0.6,w*0.42,o.cell*0.9,0,0,Math.PI*2);ctx.fill();
  const rowDx=j=>o.wave?Math.round(Math.sin(t/450+j*0.9))*o.cell:0; // peristalsis: filas que se desplazan a pasos de píxel
  const filled=(jj,ii)=>jj>=0&&jj<g.length&&ii>=0&&ii<g[jj].length&&g[jj][ii]!=='.';
  // Contorno: un píxel oscuro en cada borde exterior de la silueta, para separarla del esqueleto y de otros órganos.
  ctx.fillStyle='#14161c';
  for(let j=0;j<g.length;j++){
    const r=g[j];const dx=rowDx(j);
    for(let i=0;i<r.length;i++){
      if(!filled(j,i))continue;
      const x=-w/2+i*o.cell+dx,y=-h/2+j*o.cell;
      if(!filled(j-1,i))ctx.fillRect(x,y-o.cell,o.cell+0.4,o.cell);
      if(!filled(j+1,i))ctx.fillRect(x,y+o.cell,o.cell+0.4,o.cell);
      if(!filled(j,i-1))ctx.fillRect(x-o.cell,y,o.cell,o.cell+0.4);
      if(!filled(j,i+1))ctx.fillRect(x+o.cell,y,o.cell,o.cell+0.4);
    }
  }
  let hl=null;
  for(let j=0;j<g.length;j++){
    const r=g[j];const dx=rowDx(j);
    for(let i=0;i<r.length;i++){
      const ch=r[i];if(ch==='.'||!C[ch])continue;
      if(ch==='l'&&!hl)hl=[-w/2+i*o.cell+dx,-h/2+j*o.cell];
      // Bisel: borde superior/izquierdo con luz, inferior/derecho con sombra; tramado en 'm'.
      let mode=!filled(j-1,i)?1:(!filled(j+1,i)?2:0);
      if(mode===0&&ch==='m'&&((i+j)&1))mode=1;
      const flowBand=o.flow&&((i+Math.floor(t/140))%4===0); // flujo: banda clara que avanza por el vaso
      const col=flowBand?C.l[0]:C[ch][mode];
      ctx.fillStyle=col;
      ctx.fillRect(-w/2+i*o.cell+dx,-h/2+j*o.cell,o.cell+0.4,o.cell+0.4);
    }
  }
  if(hl){ctx.fillStyle='#ffffff';ctx.globalAlpha=Math.min(1,0.9*ctx.globalAlpha);ctx.fillRect(hl[0]+o.cell*0.15,hl[1]+o.cell*0.15,o.cell*0.5,o.cell*0.5);}
  ctx.restore();
}
function v29pHex(h){return [parseInt(h.slice(1,3),16),parseInt(h.slice(3,5),16),parseInt(h.slice(5,7),16)];}
const V29P_U=2.4; // unidad de píxel común a esqueleto y órganos
const V29A_ORG=[
  {k:'brain',sys:'nervioso',px:'brain',cell:V29P_U,x:120,y:6,v:'f',idle:true,pal:['#6b4a5e','#c98aa0','#f4d6e0']},
  {k:'thyroid',sys:'endocrino',px:'thyroid',cell:V29P_U,x:120,y:56,v:'f',pal:['#7a3b1e','#d9825a','#f5c9a8']},
  {k:'lungL',sys:'respiratorio',px:'lung',cell:V29P_U,x:98,y:116,v:'f',breath:true,pal:['#5a2630','#b8606e','#f0b8bf']},
  {k:'lungR',sys:'respiratorio',px:'lung',cell:V29P_U,x:142,y:116,v:'f',breath:true,flip:1,pal:['#5a2630','#b8606e','#f0b8bf']},
  {k:'heart',sys:'circulatorio',px:'heart',cell:V29P_U,x:126,y:128,v:'f',beat:true,healthDom:true,pal:['#4a0f14','#a8232c','#f0707a']},
  {k:'aorta',sys:'circulatorio',px:'aorta',cell:V29P_U,x:126,y:98,v:'f',healthDom:true,flow:true,pal:['#4a0f14','#a8232c','#f0707a']},
  {k:'vena',sys:'circulatorio',px:'vena',cell:V29P_U,x:107,y:124,v:'f',flow:true,pal:['#0d1f3a','#2f5fa8','#8fb8f0']},
  {k:'artPulm',sys:'circulatorio',px:'artPulm',cell:V29P_U,x:112,y:112,v:'f',flow:true,pal:['#0d1f3a','#2f5fa8','#8fb8f0']},
  {k:'venaPulm',sys:'circulatorio',px:'venaPulm',cell:V29P_U,x:138,y:118,v:'f',healthDom:true,flow:true,pal:['#4a0f14','#a8232c','#f0707a']},
  {k:'stomach',sys:'digestivo',px:'stomach',cell:V29P_U,x:110,y:166,v:'f',pal:['#7a4a3a','#e09a8a','#fbd9cf']},
  {k:'liver',sys:'digestivo',px:'liver',cell:V29P_U,x:94,y:158,v:'f',pal:['#4d2418','#9c4a32','#e08a6a']},
  {k:'spleen',sys:'inmune',px:'spleen',cell:V29P_U,x:148,y:146,v:'f',pal:['#4a2540','#8f4f80','#d9a8cc']},
  {k:'pancreas',sys:'endocrino',px:'pancreas',cell:V29P_U,x:112,y:184,v:'f',pal:['#7a5a2a','#e0b060','#f8e4b0']},
  {k:'gut',sys:'digestivo',px:'gut',cell:V29P_U,x:120,y:196,v:'f',wave:true,pal:['#7a3a4a','#e88aa0','#ffd0dc']},
  {k:'pecL',sys:'muscular',px:'pec',cell:V29P_U,x:106,y:86,v:'f',pal:['#4a1414','#a83a3a','#e88a8a']},
  {k:'pecR',sys:'muscular',px:'pec',cell:V29P_U,x:134,y:86,v:'f',flip:1,pal:['#4a1414','#a83a3a','#e88a8a']},
  {k:'trap',sys:'muscular',px:'traps',cell:V29P_U,x:120,y:80,v:'b',pal:['#3a1a10','#8a3a2a','#d88a70']},
  {k:'latL',sys:'muscular',px:'lat',cell:V29P_U,x:100,y:116,v:'b',pal:['#3a1a10','#7a3024','#c97a62']},
  {k:'latR',sys:'muscular',px:'lat',cell:V29P_U,x:140,y:116,v:'b',flip:1,pal:['#3a1a10','#7a3024','#c97a62']},
  {k:'kidL',sys:'renal',px:'kidney',cell:V29P_U,x:101,y:134,v:'b',slow:1,pal:['#3a1410','#8a2e22','#d86a50']},
  {k:'kidR',sys:'renal',px:'kidney',cell:V29P_U,x:134,y:136,v:'b',slow:1,flip:1,pal:['#3a1410','#8a2e22','#d86a50']},
  {k:'adrL',sys:'endocrino',px:'adrenal',cell:V29P_U,x:98,y:118,v:'b',slow:1,pal:['#6a5a10','#e0c040','#fbf0a0']},
  {k:'adrR',sys:'endocrino',px:'adrenal',cell:V29P_U,x:142,y:118,v:'b',slow:1,flip:1,pal:['#6a5a10','#e0c040','#fbf0a0']},
];
// Esqueleto de dominio público (anat_svg_v29a.js), teñido según la salud del sistema óseo.
V29A.img={f:null,b:null};
function v29aLoadImg(key,svg){if(V29A.img[key])return V29A.img[key];const im=new Image();im.src='data:image/svg+xml;charset=utf-8,'+encodeURIComponent(svg);V29A.img[key]=im;return im;}
// Bisel por píxel: borde superior/izquierdo más claro (luz), inferior/derecho más oscuro (sombra).
function v29aBevel(c,gw,gh){
  const id=c.getImageData(0,0,gw,gh),d=id.data,src=new Uint8ClampedArray(d);
  const A=(x,y)=>(x<0||y<0||x>=gw||y>=gh)?0:src[(y*gw+x)*4+3];
  for(let y=0;y<gh;y++)for(let x=0;x<gw;x++){
    const p=(y*gw+x)*4;if(!src[p+3])continue;
    const up=!A(x,y-1),lf=!A(x-1,y),dn=!A(x,y+1),rt=!A(x+1,y);
    let f=1;
    if(up||lf)f=1.2;
    if(dn||rt)f=0.74;
    if((up||lf)&&(dn||rt))f=0.95;
    for(let n=0;n<3;n++)d[p+n]=Math.min(255,Math.round(src[p+n]*f));
  }
  c.putImageData(id,0,0);
}
function v29aSkeleton(ctx,dpr,val){
  const im=v29aLoadImg(V29A.view==='b'?'b':'f',V29A.view==='b'?V29A_SVG_BACK:V29A_SVG_FRONT);
  if(!im.complete||!im.naturalWidth)return false;
  // Caché: el resultado solo cambia con la vista y con la salud (en pasos de 5)
  const key=V29A.view+':'+Math.round(val/5);
  if(V29A.skelKey!==key||!V29A.skelC){
    const dh=300,dw=435.687*dh/841.89,x0=(260-dw)/2;
    const gw=Math.round(260/V29P_U),gh=Math.round(300/V29P_U),k=gw/260;
    const off=document.createElement('canvas');off.width=gw;off.height=gh;
    const o=off.getContext('2d');
    o.drawImage(im,x0*k,0,dw*k,dh*k);
    o.globalCompositeOperation='source-in';o.globalAlpha=1;o.fillStyle='#d9d2b8';o.fillRect(0,0,gw,gh);
    o.globalCompositeOperation='source-atop';o.globalAlpha=0.1+0.22*(1-val/100);o.fillStyle=v29aHealthCol(val);o.fillRect(0,0,gw,gh);
    o.globalAlpha=1;o.globalCompositeOperation='source-over';
    v29aBevel(o,gw,gh);
    V29A.skelC=off;V29A.skelKey=key;
  }
  ctx.save();ctx.setTransform(dpr,0,0,dpr,0,0);ctx.imageSmoothingEnabled=false;ctx.shadowColor='rgba(0,0,0,0.6)';ctx.shadowBlur=0;ctx.shadowOffsetX=2*dpr;ctx.shadowOffsetY=2*dpr;ctx.globalAlpha=0.9;ctx.drawImage(V29A.skelC,0,0,260,300);ctx.restore();
  return true;
}
function v29aDrawBody(ctx){
  ctx.fillStyle=V29A_BODY_FILL;ctx.strokeStyle='#3c5a7a';ctx.lineWidth=1.5;
  const rr=(x,y,w,h,r)=>{ctx.beginPath();ctx.roundRect?ctx.roundRect(x,y,w,h,r):ctx.rect(x,y,w,h);ctx.fill();ctx.stroke();};
  ctx.beginPath();ctx.ellipse(120,36,22,26,0,0,Math.PI*2);ctx.fill();ctx.stroke();
  rr(112,58,16,14,4);rr(84,72,72,130,18);
  rr(60,78,22,120,10);rr(158,78,22,120,10);
  rr(96,196,22,112,10);rr(122,196,22,112,10);
}
// Sprites por cuadro (anat_spr_v29c.js), teñidos según la salud del sistema.
const V29C_CACHE={};const V29C_TMP=document.createElement('canvas');
function v29cPreload(){for(const n of Object.keys(V29C_SPR))for(let i=0;i<V29C_SPR[n].length;i++)v29cImg(n,i);}
function v29cImg(name,i){const k=name+i;if(!V29C_CACHE[k]){const im=new Image();im.src=V29C_SPR[name][i];V29C_CACHE[k]=im;}return V29C_CACHE[k];}
function v29cDraw(ctx,name,frame,x,y,w,h,val,flip){
  const im=v29cImg(name,frame);if(!im.complete||!im.naturalWidth)return false;
  const tc=V29C_TMP;tc.width=im.naturalWidth;tc.height=im.naturalHeight;const tx=tc.getContext('2d');
  tx.clearRect(0,0,tc.width,tc.height);tx.drawImage(im,0,0);
  tx.globalCompositeOperation='source-atop';tx.globalAlpha=0.9;tx.fillStyle=v29aHealthCol(val);tx.fillRect(0,0,tc.width,tc.height);
  tx.globalAlpha=1;tx.globalCompositeOperation='source-over';
  ctx.save();ctx.translate(x,y);if(flip)ctx.scale(-1,1);ctx.drawImage(tc,-w/2,-h/2,w,h);ctx.restore();
  return true;
}
function v29aOrgan(ctx,o,val,t,hb){
  if(o.px){v29pDraw(ctx,o,val,t,hb);return;}
  const col=V29A_SYS_COL[o.sys]||'#fff';
  if(o.spr){
    let fr=0,sc=1;
    if(o.spr==='heart'){const bpm=62+(100-val)*0.4+(100-(hb.est??50))*0.2;const ph=(t/60000*bpm)%1;fr=Math.floor(ph*10)%10;const p=Math.max(0,1-ph*4);sc=1+0.08*p;}
    else if(o.spr==='lung'){const rate=14+(100-(hb.resp??val))*0.12;const ph=(t/60000*rate)%1;fr=Math.floor(ph*10)%10;}
    else if(o.spr==='brain'){fr=Math.floor(t/150)%8;}
    else if(o.spr==='intestines'){fr=Math.floor(t/200)%10;}
    v29cDraw(ctx,o.spr,fr,o.x,o.y,o.w*sc,o.h*sc,val,!!o.flip);
    return;
  }
  let sx=o.sc||1,sy=1,alpha=0.45+0.5*(val/100);
  if(o.beat){const bpm=62+(100-val)*0.4+(100-(hb.est??50))*0.2;const ph=(t/60000*bpm)%1;const p=Math.max(0,1-ph*4);sx*=1+0.12*p;sy=1+0.12*p;}
  if(o.breath){const rate=14+(100-(hb.resp??val))*0.12;const ph=(t/60000*rate)%1;const br=0.5-0.5*Math.cos(2*Math.PI*ph);sx*=1+0.05*br;sy=1+0.05*br;}
  if(o.wave)alpha*=0.85+0.15*Math.sin(t/1500);
  if(o.slow)alpha*=0.8+0.2*Math.sin(t/3000);
  ctx.save();ctx.translate(o.x,o.y);ctx.scale(sx,sy);
  if(o.line){ctx.strokeStyle=v29aHealthCol(val);ctx.lineWidth=1.8;ctx.globalAlpha=Math.min(1,0.5+0.5*(val/100));V29A_DRAW[o.d](ctx);ctx.stroke();ctx.restore();return;}
  ctx.globalAlpha=Math.min(1,alpha);ctx.fillStyle=v29aHealthCol(val);ctx.strokeStyle=col;ctx.lineWidth=1.2;
  V29A_DRAW[o.d](ctx,t);
  ctx.fill();ctx.stroke();
  if(val<30){ctx.globalAlpha=0.5+0.5*Math.sin(t/300);ctx.strokeStyle='#ff6b6b';ctx.lineWidth=2;ctx.stroke();}
  ctx.restore();
}
function v29aFrame(canvas,t){
  const ctx=canvas.getContext('2d');const dpr=Number(canvas.dataset.dpr)||1;const k=0.9;
  ctx.setTransform(1,0,0,1,0,0);ctx.clearRect(0,0,canvas.width,canvas.height);ctx.setTransform(dpr*k,0,0,dpr*k,dpr*(260-260*k)/2,dpr*(300-300*k)/2);
  const sys=v28adSystems(P);const hb=v28fHab(P);
  if(!v29aSkeleton(ctx,dpr,sys.esqueletico??50))v29aDrawBody(ctx);
  for(const o of V29A_ORG){
    if(o.v!=='fb'&&o.v!==V29A.view.charAt(0))continue;
    v29aOrgan(ctx,o,sys[o.sys]??50,t,{est:hb.est,resp:sys.respiratorio});
  }
  const bpm=62+(100-sys.circulatorio)*0.4;
  if(V29A.view==='f'){ctx.save();ctx.strokeStyle='#ff6b6b';ctx.lineWidth=2;ctx.setLineDash([6,6]);ctx.lineDashOffset=-(t/1000)*(bpm/60)*30;ctx.beginPath();ctx.moveTo(126,114);ctx.quadraticCurveTo(136,90,126,66);ctx.stroke();ctx.restore();}
}
function v29aLoop(canvas){
  const step=(now)=>{
    if(!document.body.contains(canvas))return;
    if(now-V29A.last>=33){V29A.last=now;try{v29aFrame(canvas,now);}catch(e){}}
    V29A.raf=requestAnimationFrame(step);
  };
  cancelAnimationFrame(V29A.raf);V29A.raf=requestAnimationFrame(step);
}
function v29aInsert(b){
  v29cPreload();
  const h3=b.querySelector('h3');if(!h3)return;
  const wrap=document.createElement('div');wrap.dataset.v29a='1';wrap.style.margin='8px 0';
  const dpr=Math.min(2,window.devicePixelRatio||1);
  wrap.innerHTML=`<div style="display:flex;gap:8px;justify-content:center;margin-bottom:6px">`
    +`<button class="btn" data-v29aview="f">Frente</button><button class="btn" data-v29aview="b">Espalda</button></div>`
    +`<canvas id="v29aCanvas" width="${260*dpr}" height="${300*dpr}" data-dpr="${dpr}" style="display:block;margin:0 auto;width:260px;height:300px;max-width:100%"></canvas>`;
  wrap.insertAdjacentHTML('beforeend','<div class="hint" style="margin-top:6px;font-size:11px">Órganos (corazón, pulmones, intestino y cerebro): Mathijs, CC BY 4.0.</div>');
  h3.insertAdjacentElement('afterend',wrap);
  wrap.querySelectorAll('[data-v29aview]').forEach(x=>x.onclick=()=>{V29A.view=x.dataset.v29aview;});
  v29aLoop(wrap.querySelector('#v29aCanvas'));
}
{const _v29aOS=openSheet;openSheet=function(h,bind){_v29aOS(h,b=>{if(bind)bind(b);try{
  if(typeof h==='string'&&h.indexOf('<h3>Tu cuerpo</h3>')>=0&&lvlOf()!=='f'&&!b.querySelector('[data-v29a]'))v29aInsert(b);
  }catch(e){console.warn('v29a',e);}});};}
