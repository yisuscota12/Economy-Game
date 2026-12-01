/* ===== v2.6i — riel solo con temporalidades; Acciones y Carrera a la izquierda de la ficha del personaje; Más en la columna de zoom; cuerpo más detallado =====
   1) Riel (horizontal, html.v3m body.land): quedan los periodos de tiempo y el avance. Nación queda en el botón País.
      Acciones y Carrera aparecen en el riel solo mientras la ficha del personaje (#topCard) está abierta.
      Más pasa a la columna de zoom, abajo a la izquierda, y el zoom sube para dejarle lugar.
      Los botones originales no se borran: quedan ocultos y el botón nuevo delega el toque, así que sus menús no cambian.
   2) Cuerpo: ropa (camiseta, camisa con cuello, chaqueta, vestido), tatuaje (brazo u hombro) y accesorio (reloj o collar).
      Campos opcionales en P.look: pr, tt, ac. Reemplaza el dibujo de ui_v26g.js (bodySVG).
   Solo interfaz y campos opcionales. No toca el motor, IndexedDB, el Worker ni imperioVida_v3 / imperioCfg. */

/* ---------- 1) riel y botones del personaje ----------
   Orden de los botones del riel (igual en cualquier idioma): Acciones, Carrera, Nación, Más.
   Acciones y Carrera solo aparecen cuando la ficha del personaje (#topCard) está abierta.
   Más pasa a la columna de zoom, abajo a la izquierda; el zoom sube para dejarle sitio. */
(function(){
  const css=`
html.v3m body.land .bottom>.in>.nav.v26h-hid{display:none!important}
html.v3m body.land .bottom>.in>.nav.v26h-pj{display:none!important}
html.v3m body.land.v26h-pshow .bottom>.in>.nav.v26h-pj{display:flex!important}
html.v3m body.land .bottom>.in{background:rgba(10,18,30,.3)!important}
html.v3m body.land .v26h-mas{display:flex;position:fixed;left:110px;bottom:calc(env(safe-area-inset-bottom) + 12px);z-index:30;width:44px;height:44px;border-radius:50%;border:1px solid rgba(255,255,255,.28);background:rgba(10,16,26,.55);backdrop-filter:blur(6px);-webkit-backdrop-filter:blur(6px);color:#eef3f8;font-size:9px;font-weight:700;flex-direction:column;align-items:center;justify-content:center;gap:1px;padding:0}
html.v3m body.land .zoom{top:auto!important;bottom:calc(env(safe-area-inset-bottom) + 64px)!important}
html.v4lt .v26h-mas{backdrop-filter:none;-webkit-backdrop-filter:none}
`;
  const st=document.createElement('style');st.id='v26h-css';st.textContent=css;document.head.appendChild(st);
})();

const V26H={done:false};
function v26hRail(){
  if(V26H.done)return;
  const bt=document.querySelector('.bottom');if(!bt)return;
  const navs=[...bt.querySelectorAll('.nav')];
  if(navs.length<4)return;// el riel aún no está montado: se reintenta
  const txt=b=>(b.textContent||'').replace(/\s+/g,' ').trim();
  const pick=(re,i)=>navs.find(b=>re.test(txt(b)))||navs[i];
  const acc=pick(/Acciones|Actions/,0), car=pick(/Carrera|Career/,1), nac=pick(/Nación|Nacion|Nation/,2), mas=pick(/Más|More/,3);
  V26H.done=true;
  acc.classList.add('v26h-pj');car.classList.add('v26h-pj');
  [nac,mas].forEach(b=>b.classList.add('v26h-hid'));
  // Más flotante en la columna de zoom (delega el toque al original del riel)
  const m=document.createElement('button');m.type='button';m.className='v26h-mas';m.setAttribute('aria-label',txt(mas)||'Más');m.innerHTML=mas.innerHTML;m.onclick=()=>mas.click();document.body.appendChild(m);
  // la ficha del personaje es #topCard: mientras esté visible, se muestran Acciones y Carrera en el riel
  const tc=document.getElementById('topCard');
  const shown=()=>{if(!tc)return false;const cs=getComputedStyle(tc),r=tc.getBoundingClientRect();return cs.display!=='none'&&cs.visibility!=='hidden'&&parseFloat(cs.opacity)>0.5&&r.width>0;};
  setInterval(()=>{document.body.classList.toggle('v26h-pshow',shown()||(typeof TUR!=='undefined'&&!!TUR));},250);
}
(function(){let n=0;const iv=setInterval(()=>{v26hRail();if(V26H.done||++n>120)clearInterval(iv);},500);})();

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

// al ocultar el modal se quita la clase de pantalla completa de «Nueva partida» (v2.6g)
(function(){
  if(typeof hideModal!=='function')return;
  const _hm=hideModal;
  hideModal=function(){const m=document.getElementById('modal');if(m)m.classList.remove('v26g-full');return _hm.apply(this,arguments);};
})();

/* ---------- 3) recorrido guiado: 23 tarjetas, una idea por tarjeta ----------
   Orden: observar (mapa, personaje) → actuar (tiempo, acciones, carrera) → ritmo (periodos, avanzar, noticias)
   → decidir (zoom, país, ejército) → explorar (Más: familia, economía, guía) → cierre.
   «Saltar» termina el recorrido en cualquier momento; «Guía» en Más lo repite. Se aplica después de fixTour (ui_v25g.js).
   Durante el recorrido, Acciones y Carrera quedan visibles en el riel para que no cambie la forma de la pantalla. */
const V26J_STEPS=[
 [null,'Bienvenido a ECONOMY','Vives año por año en el mundo real de 2026. Este recorrido es corto: puedes saltarlo.'],
 [null,'Tu objetivo','Vivir bien y, si quieres, llegar al poder. Cada decisión suma o resta.'],
 ['#mapWrap','Mueve el mapa','Arrastra para moverte y pellizca para acercar.'],
 ['#mapWrap','Toca una provincia','Verás su población, su economía y las acciones posibles allí.'],
 ['.mmodes','Modos de mapa','Cambian lo que ves: política, terreno, riqueza, población o felicidad.'],
 ['#topCard','Tu personaje','Nombre, edad, dinero y año.'],
 ['#topCard','Tus atributos','Salud, felicidad, inteligencia, apariencia e influencia. Cuídalos: abren o cierran opciones.'],
 ['#nAct','Tu tiempo libre','Cada año tienes 120 días. Cada acción gasta días; se recuperan unos 10 al mes.'],
 ['#nAct','Acciones','Estudiar cuesta unos 30 días; una cita, unos 5; una campaña, unos 45. Repetir una acción el mismo año rinde menos.'],
 ['#nCar','Carrera','Empleos, estudios y trayectorias: política, militar, empresa o fama.'],
 ['#v5per','Cuánto avanzar','Elige hora, día, semana, mes, año o 5 años.'],
 ['#ageBtn','Avanzar','Pulsa para avanzar el periodo elegido. Envejeces al cerrar cada año.'],
 ['#v5per','Qué corre cada día','Tu tiempo libre y las noticias avanzan a diario. La economía y la guerra cierran al final del mes o del año.'],
 ['#tick','Noticias','Titulares en vivo. Tócalos para abrir el portal regional, nacional o internacional.'],
 ['#v5per','El reloj se detiene','Solo se para ante decisiones importantes. Responde con calma: no hay prisa.'],
 ['#zIn','Zoom','Acerca para ver ciudades, carreteras e iconos de edificios.'],
 ['#v26jPais','País','Provincias, economía, diplomacia y poder. Se vuelve central cuando gobiernas.'],
 ['#v26jPais','Ejército y guerra','Divisiones, armamento y conflictos. Cada decisión militar tiene costo político.'],
 ['.v26h-mas','Más','Personas, bienes, finanzas, dinastía y ajustes.'],
 ['.v26h-mas','Familia y patrimonio','Tu red de personas, tus bienes y tus deudas viven aquí.'],
 ['.v26h-mas','Economía y empresas','Bolsa, empresas y precios. Tu dinero puede trabajar o costarte.'],
 ['.v26h-mas','Guía','Repite este recorrido desde Más → Guía cuando quieras.'],
 [null,'¡Listo!','Ya conoces lo básico. Tu vida empieza ahora.']
];
(function(){
  if(typeof startTour!=='function'||typeof TOUR==='undefined'||typeof tourShow!=='function')return;
  const _st=startTour;
  startTour=function(){
    const r=_st.apply(this,arguments);
    try{TOUR.length=0;V26J_STEPS.forEach(s=>TOUR.push(s.slice()));if(typeof TUR!=='undefined'&&TUR)tourShow();}catch(e){}
    return r;
  };
  const _ts=tourShow;
  tourShow=function(){
    try{
      // País: el botón visible de la barra superior (hay copias ocultas en otros menús)
      const pb=[...document.querySelectorAll('body *')].filter(x=>x.children.length<=2&&/^\W*(Country|País)\s*$/.test((x.textContent||'').trim())&&x.getBoundingClientRect().width>0).sort((a,b)=>a.children.length-b.children.length)[0];
      if(pb&&pb.id!=='v26jPais')pb.id='v26jPais';
      if(typeof TUR!=='undefined'&&TUR)document.body.classList.add('v26h-pshow');
    }catch(e){}
    return _ts.apply(this,arguments);
  };
})();
