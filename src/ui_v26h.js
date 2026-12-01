/* ===== v2.6h — riel solo con temporalidades, botones del personaje a su lado y Más abajo a la izquierda; cuerpo más detallado =====
   1) Riel (horizontal, html.v3m body.land): quedan los periodos de tiempo y el avance. Acciones y Carrera pasan a una columna
      junto a la ficha de Personaje (al abrirla). Nación queda en el botón País (arriba a la derecha). Más pasa a un botón
      flotante abajo a la izquierda, como los del mapa.
      Los botones originales no se borran: quedan ocultos y los nuevos les delegan el toque, así que sus menús no cambian.
   2) Cuerpo: ropa (camiseta, camisa con cuello, chaqueta, vestido), tatuaje (brazo u hombro) y accesorio (reloj o collar).
      Campos opcionales en P.look: pr, tt, ac. Reemplaza el dibujo de ui_v26g.js (bodySVG).
   Solo interfaz y campos opcionales. No toca el motor, IndexedDB, el Worker ni imperioVida_v3 / imperioCfg. */

/* ---------- 1) riel y botones del personaje ---------- */
(function(){
  const css=`
html.v3m body.land .v26h-hid{display:none!important}
html.v3m body.land .bottom>.in{background:rgba(10,18,30,.3)!important}
.v26h-btn{display:none}
html.v3m body.land .v26h-mas{display:flex;position:fixed;left:calc(var(--v3l,94px) + 12px);bottom:calc(env(safe-area-inset-bottom) + 12px);z-index:24;width:52px;height:52px;border-radius:50%;border:1px solid rgba(255,255,255,.28);background:rgba(10,16,26,.5);backdrop-filter:blur(6px);-webkit-backdrop-filter:blur(6px);color:#eef3f8;font-size:11px;font-weight:700;flex-direction:column;align-items:center;justify-content:center;gap:2px;padding:0}
html.v3m body.land .v26h-pc{display:none;position:fixed;left:calc(env(safe-area-inset-left) + 10px);top:50%;transform:translateY(-50%);z-index:24;flex-direction:column;gap:8px}
html.v3m body.land body.v26h-pshow .v26h-pc{display:flex}
html.v3m body.land .v26h-pc button{width:64px;height:60px;border-radius:14px;border:1px solid rgba(255,255,255,.28);background:rgba(10,16,26,.5);backdrop-filter:blur(6px);-webkit-backdrop-filter:blur(6px);color:#eef3f8;font-size:11px;font-weight:700;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:2px;padding:0}
html.v4lt .v26h-mas,html.v4lt .v26h-pc button{backdrop-filter:none;-webkit-backdrop-filter:none}
`;
  const st=document.createElement('style');st.id='v26h-css';st.textContent=css;document.head.appendChild(st);
})();

const V26H={pj:false,done:false};
function v26hRail(){
  if(V26H.done)return;
  const bt=document.querySelector('.bottom');if(!bt)return;
  const btns=[...bt.querySelectorAll('button')];
  const txt=b=>(b.textContent||'').replace(/\s+/g,' ').trim();
  const acc=btns.find(b=>/^\W*Acciones/.test(txt(b)));
  const car=btns.find(b=>/^\W*Carrera/.test(txt(b)));
  const nac=btns.find(b=>/^\W*Nación/.test(txt(b)));
  const mas=btns.find(b=>/^\W*Más/.test(txt(b)));
  if(!acc&&!car&&!mas)return;// el riel aún no está montado: se reintenta
  V26H.done=true;
  [acc,car,nac,mas].forEach(b=>{if(b)b.classList.add('v26h-hid');});
  // Más flotante abajo a la izquierda (delega el toque al original)
  if(mas){const m=document.createElement('button');m.type='button';m.className='v26h-mas';m.setAttribute('aria-label','Más');m.innerHTML=mas.innerHTML;m.onclick=()=>mas.click();document.body.appendChild(m);V26H.mas=m;}
  // columna del personaje: Acciones y Carrera
  const pc=document.createElement('div');pc.className='v26h-pc';pc.setAttribute('role','group');pc.setAttribute('aria-label','Acciones del personaje');
  [[acc,'Acciones'],[car,'Carrera']].forEach(([b,lbl])=>{if(!b)return;const x=document.createElement('button');x.type='button';x.setAttribute('aria-label',lbl);x.innerHTML=b.innerHTML;x.onclick=()=>b.click();pc.appendChild(x);});
  document.body.appendChild(pc);
}

// la columna aparece solo cuando la ficha abierta es la del personaje
(function(){
  document.addEventListener('click',e=>{
    const b=e.target&&e.target.closest&&e.target.closest('button');if(!b)return;
    if(b.dataset.v==='pj'||/Personaje/.test((b.textContent||'').trim()))V26H.pj=true;
  },true);
  const sh=document.getElementById('sheet');
  const sync=()=>{const on=!!(sh&&sh.classList.contains('on'));document.body.classList.toggle('v26h-pshow',on&&V26H.pj);if(!on)V26H.pj=false;};
  if(sh)new MutationObserver(sync).observe(sh,{attributes:true,attributeFilter:['class']});
  // reintenta montar el riel hasta que exista (se monta al cargar la partida)
  let n=0;const iv=setInterval(()=>{v26hRail();if(V26H.done||++n>120)clearInterval(iv);},500);
})();

/* ---------- 2) cuerpo más detallado (reemplaza bodySVG de ui_v26g.js) ---------- */
// look: bh altura (0 baja, 1 media, 2 alta), bk complexión, bm musculatura, pr ropa (0 camiseta, 1 camisa, 2 chaqueta, 3 vestido),
// tt tatuaje (0 ninguno, 1 brazo, 2 hombro), ac accesorio (0 ninguno, 1 reloj, 2 collar)
function bodySVG(look,sex){
  const L=look||{},F=(sex==='F');
  const pal=(typeof V26F_PAL!=='undefined')?V26F_PAL:{sk:[],sh:[]};
  const sk=(L.sk!=null&&pal.sk[L.sk])?pal.sk[L.sk]:'#c98a5b';
  const cl=(L.sh!=null&&pal.sh[L.sh])?pal.sh[L.sh]:'#3d6ea8';
  const clD=(typeof face2Shade==='function')?face2Shade(cl,-.22):cl;
  const skD=(typeof face2Shade==='function')?face2Shade(sk,-.14):sk;
  const bh=L.bh!=null?L.bh:1,bk=L.bk!=null?L.bk:1,bm=L.bm!=null?L.bm:1,pr=L.pr!=null?L.pr:0,tt=L.tt||0,ac=L.ac||0;
  const hs=[0.9,1,1.08][bh],kb=[0.86,1,1.16][bk],mu=[0,3.5,7][bm];
  const S=(F?14.5:18.5)*kb+mu, W=(F?9.5:11.5)*kb, H=(F?15:13)*kb;
  const A=(3.8+mu*0.25)*kb, Lw=(F?5.6:6.6)*kb;
  const pants=F?'#34405a':'#2b3445', shoe='#1d1d22', ink='#1f2b3c';
  const dress=F&&pr===3;
  const sleeve=pr===0?'short':'long';
  // brazos: hombro → codo → muñeca → mano
  const arm=(side)=>{const x=50+side*(S-1),ex=50+side*(S+2),wx=50+side*(S+1),hx=50+side*(S+1);
    let g=`<line x1="${x}" y1="50" x2="${ex}" y2="82" stroke="${sk}" stroke-width="${A}" stroke-linecap="round"/>`+
      `<line x1="${ex}" y1="82" x2="${wx}" y2="110" stroke="${sk}" stroke-width="${A*0.88}" stroke-linecap="round"/>`+
      `<circle cx="${hx}" cy="117" r="${A*0.62}" fill="${sk}"/>`;
    if(sleeve==='short')g+=`<line x1="${x}" y1="50" x2="${x+side*(3)}" y2="66" stroke="${cl}" stroke-width="${A+4}" stroke-linecap="round"/>`;
    else g+=`<line x1="${x}" y1="50" x2="${ex}" y2="82" stroke="${cl}" stroke-width="${A+3.2}" stroke-linecap="round"/>`+
      `<line x1="${ex}" y1="82" x2="${ex+side*0.5}" y2="94" stroke="${clD}" stroke-width="${A+2.2}" stroke-linecap="round"/>`;
    if(tt===1&&side>0)g+=`<path d="M${ex+1} 88 L${ex-1} 92 L${ex+2} 96 L${ex-1} 100 L${ex+1} 104" stroke="${ink}" stroke-width="1.1" fill="none" opacity=".8"/><path d="M${ex+3} 90 L${ex+5} 98" stroke="${ink}" stroke-width="1" opacity=".6"/>`;
    if(tt===2&&side<0)g+=`<circle cx="${x+side*2}" cy="58" r="3.4" fill="${ink}" opacity=".55"/><path d="M${x+side*6} 56 Q${x+side*2} 50 ${x-side*1} 54" stroke="${ink}" stroke-width="1" fill="none" opacity=".5"/>`;
    if(ac===1&&side<0)g+=`<rect x="${wx-A*0.6}" y="106" width="${A*1.2}" height="5" rx="1" fill="#f2c14e" stroke="#7a5a10" stroke-width=".5"/>`;
    return g;};
  // torso: hombros, cintura y cadera
  const torso=`<path d="M${50-S} 46 Q${50-S} 40 ${50-S+3} 40 L${50+S-3} 40 Q${50+S} 40 ${50+S} 46 L${50+S-2} 62 Q${50+W+2} 84 ${50+H} 118 L${50-H} 118 Q${50-W-2} 84 ${50-S+2} 62 Z" fill="${cl}"/>`;
  let s='';
  s+=`<rect x="45" y="32" width="10" height="10" fill="${skD}"/>`;               // cuello
  s+=`<ellipse cx="50" cy="23" rx="10.5" ry="12.5" fill="${sk}"/>`;              // cabeza
  s+=`<circle cx="${50-10.5}" cy="24" r="2.4" fill="${sk}"/><circle cx="${50+10.5}" cy="24" r="2.4" fill="${sk}"/>`; // orejas
  s+=torso;
  if(pr===1)s+=`<path d="M${50-S+1} 42 L50 58 L${50+S-1} 42 L${50+S-3} 40 L50 52 L${50-S+3} 40 Z" fill="${clD}" opacity=".9"/>`;     // cuello de camisa
  else s+=`<path d="M44 40 L50 52 L56 40 Z" fill="${sk}"/>`;                                                                           // escote
  if(pr===2)s+=`<path d="M${50-S+3} 42 L50 80 L${50-S+6} 118 L${50-S+1} 118 L${50-S+1} 62 Z" fill="${clD}" opacity=".75"/><path d="M${50+S-3} 42 L50 80 L${50+S-6} 118 L${50+S-1} 118 L${50+S-1} 62 Z" fill="${clD}" opacity=".75"/><line x1="50" y1="52" x2="50" y2="118" stroke="${clD}" stroke-width="1"/><circle cx="50" cy="74" r="1.2" fill="#e8e8ea"/><circle cx="50" cy="90" r="1.2" fill="#e8e8ea"/>`;
  if(ac===2)s+=`<path d="M45 42 Q50 52 55 42" stroke="#f2c14e" stroke-width="1.1" fill="none"/><circle cx="50" cy="52" r="1.6" fill="#f2c14e" stroke="#7a5a10" stroke-width=".4"/>`;
  s+=arm(-1)+arm(1);
  if(dress){s+=`<path d="M${50-W} 112 L${50-H-6} 182 Q50 188 ${50+H+6} 182 L${50+W} 112 Z" fill="${cl}"/><path d="M${50-H-6} 182 Q50 188 ${50+H+6} 182" stroke="${clD}" stroke-width="1.2" fill="none"/>`;
    s+=`<line x1="${50-H*0.4}" y1="182" x2="${50-H*0.4}" y2="192" stroke="${sk}" stroke-width="${Lw*0.9}" stroke-linecap="round"/><line x1="${50+H*0.4}" y1="182" x2="${50+H*0.4}" y2="192" stroke="${sk}" stroke-width="${Lw*0.9}" stroke-linecap="round"/>`;}
  else{ // piernas: muslo, rodilla y pantorrilla
    [-1,1].forEach(side=>{const hx=50+side*H*0.5,kx=50+side*H*0.47,ax=50+side*H*0.45;
      s+=`<line x1="${hx}" y1="116" x2="${kx}" y2="152" stroke="${pants}" stroke-width="${Lw*2}" stroke-linecap="round"/>`+
         `<line x1="${kx}" y1="152" x2="${ax}" y2="186" stroke="${pants}" stroke-width="${Lw*1.6}" stroke-linecap="round"/>`+
         `<ellipse cx="${ax+side*1}" cy="190" rx="6.5" ry="3.2" fill="${shoe}"/>`;});
  }
  return `<svg class="v26g-body" viewBox="0 0 100 200" aria-hidden="true"><g transform="translate(50 200) scale(1 ${hs}) translate(-50 -200)">${s}</g></svg>`;
}
