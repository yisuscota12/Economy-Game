/* ===== v2.9a: silueta anatómica dinámica (arte propio, esquemático, por capas) =====
   Frente y espalda. Cada órgano toma la salud de su sistema (v28adSystems) y cambia de color.
   Animación: latido (corazón), respiración (pulmones), flujo en la aorta, pulsos de digestivo, nervioso, renal y endocrino.
   Solo en Medio y Realista. Se detiene cuando la hoja se cierra. */
const V29A={view:'front',raf:0,last:0};
const V29A_SYS_COL={circulatorio:'#ff6b6b',respiratorio:'#6fd3ff',nervioso:'#c79bff',muscular:'#ffb27a',esqueletico:'#e8e4d0',renal:'#7fe0a8',digestivo:'#f2d46b',inmune:'#8fd1c9',endocrino:'#ff9ed6'};
function v29aHealthCol(v){return v>=60?'#4cd964':v>=30?'#f2b233':'#e0524d';}
// Órganos: sys, forma (e=elipse, r=rect redondeado), geometría, vista ('f' frente, 'b' espalda, 'fb' ambas)
const V29A_ORG=[
  {k:'brain',sys:'nervioso',s:'e',g:[120,36,14,16],v:'f'},
  {k:'thyroid',sys:'endocrino',s:'e',g:[120,72,7,4],v:'f'},
  {k:'lungL',sys:'respiratorio',s:'e',g:[100,108,17,28],v:'fb',breath:1},
  {k:'lungR',sys:'respiratorio',s:'e',g:[140,108,17,28],v:'fb',breath:1},
  {k:'heart',sys:'circulatorio',s:'e',g:[126,126,11,12],v:'f',beat:1},
  {k:'stomach',sys:'digestivo',s:'e',g:[108,158,13,10],v:'f'},
  {k:'liver',sys:'digestivo',s:'e',g:[150,152,19,11],v:'f'},
  {k:'spleen',sys:'inmune',s:'e',g:[92,152,5,9],v:'f'},
  {k:'pancreas',sys:'endocrino',s:'e',g:[124,166,13,4],v:'f'},
  {k:'gut',sys:'digestivo',s:'r',g:[112,180,26,11],v:'f',wave:1},
  {k:'pecL',sys:'muscular',s:'e',g:[108,96,15,8],v:'f'},
  {k:'pecR',sys:'muscular',s:'e',g:[132,96,15,8],v:'f'},
  {k:'trap',sys:'muscular',s:'e',g:[120,84,28,9],v:'b'},
  {k:'lats',sys:'muscular',s:'e',g:[100,124,11,26],v:'b'},
  {k:'latsR',sys:'muscular',s:'e',g:[140,124,11,26],v:'b'},
  {k:'kidL',sys:'renal',s:'e',g:[106,164,8,12],v:'b',slow:1},
  {k:'kidR',sys:'renal',s:'e',g:[134,164,8,12],v:'b',slow:1},
  {k:'adrL',sys:'endocrino',s:'e',g:[100,150,4,5],v:'b',slow:1},
  {k:'adrR',sys:'endocrino',s:'e',g:[140,150,4,5],v:'b',slow:1},
  {k:'spine',sys:'esqueletico',s:'l',g:[120,64,0,126],v:'b'},
  {k:'ribs',sys:'esqueletico',s:'l',g:[120,96,0,0],v:'f'}
];
function v29aDrawBody(ctx){
  ctx.fillStyle='#16202c';ctx.strokeStyle='#3c5a7a';ctx.lineWidth=1.5;
  const rr=(x,y,w,h,r)=>{ctx.beginPath();ctx.roundRect?ctx.roundRect(x,y,w,h,r):ctx.rect(x,y,w,h);ctx.fill();ctx.stroke();};
  ctx.beginPath();ctx.ellipse(120,36,22,26,0,0,Math.PI*2);ctx.fill();ctx.stroke();
  rr(112,58,16,14,4);
  rr(84,72,72,130,18);
  rr(60,78,22,120,10);rr(158,78,22,120,10);
  rr(96,196,22,112,10);rr(122,196,22,112,10);
}
function v29aOrgan(ctx,o,val,t,hb){
  const col=V29A_SYS_COL[o.sys]||'#fff';const [x,y,a,b]=o.g;let sx=1,sy=1,alpha=0.45+0.5*(val/100);
  if(o.beat){const bpm=62+(100-val)*0.4+(100-(hb.est??50))*0.2;const ph=(t/60000*bpm)%1;const p=Math.max(0,1-ph*4);sx=sy=1+0.12*p;}
  if(o.breath){const rate=14+(100-(hb.resp??val))*0.12;const ph=(t/60000*rate)%1;const br=0.5-0.5*Math.cos(2*Math.PI*ph);sx=1+0.05*br;sy=1+0.05*br;}
  if(o.wave)alpha*=0.85+0.15*Math.sin(t/1500);
  if(o.slow)alpha*=0.8+0.2*Math.sin(t/3000);
  ctx.save();ctx.globalAlpha=Math.min(1,alpha);ctx.fillStyle=v29aHealthCol(val);ctx.strokeStyle=col;ctx.lineWidth=1.2;
  if(o.s==='l'){ctx.strokeStyle=v29aHealthCol(val);ctx.lineWidth=2;ctx.beginPath();
    if(o.k==='ribs'){for(let i=0;i<4;i++){const yy=y+i*12;ctx.moveTo(x-24,yy);ctx.quadraticCurveTo(x,yy+8,x+24,yy);}}
    else{ctx.moveTo(x,y);ctx.lineTo(x,y+b);for(let i=0;i<10;i++){ctx.moveTo(x-4,y+i*12);ctx.lineTo(x+4,y+i*12);}}
    ctx.globalAlpha=Math.min(1,0.5+0.5*(val/100));ctx.stroke();ctx.restore();return;}
  ctx.translate(x,y);ctx.scale(sx,sy);ctx.beginPath();
  if(o.s==='e')ctx.ellipse(0,0,a,b,0,0,Math.PI*2);else{ctx.roundRect?ctx.roundRect(-a,-b,a*2,b*2,6):ctx.rect(-a,-b,a*2,b*2);}
  ctx.fill();ctx.stroke();
  if(val<30){ctx.globalAlpha=0.5+0.5*Math.sin(t/300);ctx.strokeStyle='#ff6b6b';ctx.lineWidth=2;ctx.stroke();}
  ctx.restore();
}
function v29aFrame(canvas,t){
  const ctx=canvas.getContext('2d');const dpr=canvas.dataset.dpr||1;const k=0.9;
  ctx.setTransform(dpr*k,0,0,dpr*k,dpr*(260-260*k)/2,dpr*(300-300*k)/2);ctx.clearRect(0,0,260,300);
  const sys=v28adSystems(P);const hb=v28fHab(P);hb.resp=sys.respiratorio;
  v29aDrawBody(ctx);
  for(const o of V29A_ORG){
    if(o.v!=='fb'&&o.v!==V29A.view.charAt(0))continue;
    v29aOrgan(ctx,o,sys[o.sys]??50,t,{est:hb.est,resp:hb.resp});
  }
  // flujo de sangre en la aorta: punteado que se mueve con el latido
  const bpm=62+(100-(sys.circulatorio))*0.4;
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
  const h3=b.querySelector('h3');if(!h3)return;
  const wrap=document.createElement('div');wrap.dataset.v29a='1';wrap.style.margin='8px 0';
  const dpr=Math.min(2,window.devicePixelRatio||1);
  wrap.innerHTML=`<div style="display:flex;gap:8px;justify-content:center;margin-bottom:6px">`
    +`<button class="btn" data-v29aview="f">Frente</button><button class="btn" data-v29aview="b">Espalda</button></div>`
    +`<canvas id="v29aCanvas" width="${260*dpr}" height="${300*dpr}" data-dpr="${dpr}" style="display:block;margin:0 auto;width:260px;height:300px;max-width:100%"></canvas>`;
  h3.insertAdjacentElement('afterend',wrap);
  wrap.querySelectorAll('[data-v29aview]').forEach(x=>x.onclick=()=>{V29A.view=x.dataset.v29aview;});
  const c=wrap.querySelector('#v29aCanvas');v29aLoop(c);
}
{const _v29aOS=openSheet;openSheet=function(h,bind){_v29aOS(h,b=>{if(bind)bind(b);try{
  if(typeof h==='string'&&h.indexOf('<h3>Tu cuerpo</h3>')>=0&&lvlOf()!=='f'&&!b.querySelector('[data-v29a]'))v29aInsert(b);
  }catch(e){console.warn('v29a',e);}});};}
