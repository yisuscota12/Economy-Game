/* ===== v2.6g — portada con 24 figuras, nueva partida a pantalla completa con cierre, y cuerpo del personaje (altura, complexión, musculatura) =====
   1) Portada «Facetas»: 24 figuras planas (8 tipos × 3) repartidas en toda la pantalla, que aparecen y se difuminan con
      escalonado continuo. Solo CSS y SVG; apagadas en modo ligero (html.v4lt) y con movimiento reducido.
   2) «Crear nueva partida» ocupa toda la pantalla y tiene una ✕ para cerrarla sin empezar (vuelve al mapa o a la portada).
   3) Cuerpo: silueta de cuerpo completo en la vista previa de «Aspecto» (altura, complexión y musculatura en P.look.bh/bk/bm).
      Se dibuja en src/ui_v26g.js con las mismas paletas de piel y camisa de ui_v26f.js.
   Solo interfaz y campos opcionales de P.look. No toca el motor, IndexedDB, el Worker ni imperioVida_v3 / imperioCfg. */

/* ---------- 1) figuras de la portada ---------- */
function V26G_FLOATERS(){
  const T={
    ship:'<svg viewBox="0 0 120 80"><path d="M8 50 L112 50 L96 72 L24 72 Z" fill="#fff"/><rect x="30" y="28" width="16" height="22" fill="#fff"/><rect x="50" y="18" width="16" height="32" fill="#fff"/><rect x="70" y="34" width="12" height="16" fill="#fff"/></svg>',
    chart:'<svg viewBox="0 0 100 80"><path d="M4 76 H96 M4 6 V76" stroke="#fff" stroke-width="3" fill="none"/><polyline points="12,58 30,36 44,46 62,20 78,30 92,8" stroke="#fff" stroke-width="5" fill="none" stroke-linejoin="round"/></svg>',
    globe:'<svg viewBox="0 0 100 100"><circle cx="50" cy="50" r="44" stroke="#fff" stroke-width="5" fill="none"/><ellipse cx="50" cy="50" rx="20" ry="44" stroke="#fff" stroke-width="4" fill="none"/><path d="M6 50 H94 M14 28 H86 M14 72 H86" stroke="#fff" stroke-width="4" fill="none"/></svg>',
    coin:'<svg viewBox="0 0 100 100"><circle cx="50" cy="50" r="42" stroke="#fff" stroke-width="7" fill="none"/><text x="50" y="66" text-anchor="middle" font-size="54" font-weight="900" font-family="system-ui,sans-serif" fill="#fff">$</text></svg>',
    plane:'<svg viewBox="0 0 120 100"><path d="M10 40 L60 30 L98 10 L104 16 L78 42 L84 62 L72 66 L50 50 L22 58 L14 54 Z" fill="#fff"/></svg>',
    ball:'<svg viewBox="0 0 100 100"><circle cx="50" cy="50" r="42" stroke="#fff" stroke-width="5" fill="none"/><path d="M50 30 L66 42 L60 62 L40 62 L34 42 Z" fill="#fff"/><path d="M50 30 V12 M66 42 L84 36 M60 62 L72 80 M40 62 L28 80 M34 42 L16 36" stroke="#fff" stroke-width="4" fill="none"/></svg>',
    tank:'<svg viewBox="0 0 120 70"><rect x="8" y="40" width="104" height="20" rx="6" fill="#fff"/><rect x="30" y="22" width="50" height="20" rx="4" fill="#fff"/><rect x="76" y="30" width="38" height="6" rx="2" fill="#fff"/><circle cx="26" cy="54" r="5" fill="#3a9be0"/><circle cx="60" cy="54" r="5" fill="#3a9be0"/><circle cx="94" cy="54" r="5" fill="#3a9be0"/></svg>',
    house:'<svg viewBox="0 0 100 100"><path d="M50 8 L94 46 H80 V92 H20 V46 H6 Z" fill="#fff"/><rect x="42" y="62" width="16" height="30" fill="#3a9be0"/></svg>'
  };
  const kinds=Object.keys(T);let h='<div class="cv-flt2" aria-hidden="true">';
  for(let i=0;i<24;i++){
    const k=kinds[i%kinds.length],col=i%6,row=Math.floor(i/6);
    const left=(col*16.5+(row%2)*7)%96, top=row*23+((i*37)%16), w=64+(i*13)%56;
    const dur=12+(i%5)*2.5, delay=-(i*0.75);
    h+=`<div class="cv-fi" style="left:${left.toFixed(1)}%;top:${top}%;width:${w}px;animation-duration:${dur}s;animation-delay:${delay.toFixed(2)}s">${T[k]}</div>`;
  }
  return h+'</div>';
}

/* ---------- 3) cuerpo completo (vista previa) ---------- */
// look: bh altura (0 baja, 1 media, 2 alta), bk complexión (0 delgada, 1 media, 2 robusta), bm musculatura (0 baja, 1 media, 2 alta)


(function(){
  const css=`
.cv-flt2{position:absolute;inset:0;overflow:hidden;pointer-events:none;z-index:0}
.cv-fi{position:absolute;opacity:0;animation:cvFi 14s linear infinite}
.cv-fi svg{display:block;width:100%;height:auto}
@keyframes cvFi{0%{opacity:0;transform:translate(0,8px) scale(.92)}22%{opacity:.15}55%{opacity:.15;transform:translate(0,-6px) scale(1)}85%{opacity:.1}100%{opacity:0;transform:translate(0,-16px) scale(1.02)}}
html.v4lt .cv-flt2{display:none}
@media (prefers-reduced-motion:reduce){.cv-flt2{display:none}}
#modal.v26g-full{left:6px!important;right:6px!important;top:6px!important;bottom:6px!important;width:auto!important;max-width:none!important;height:auto!important;max-height:none!important;transform:none!important;margin:0!important;overflow-y:auto;overscroll-behavior:contain;border-radius:16px}
#modal.v26g-full select[data-noi18n]{margin-right:52px}
.v26g-x{position:absolute;top:10px;right:10px;z-index:3;width:40px;height:40px;border-radius:50%;border:1px solid rgba(255,255,255,.3);background:rgba(10,16,26,.85);color:#eef3f8;font-size:18px;line-height:1;padding:0;cursor:pointer}
.v26f-prev svg.v26g-body{width:70px;height:140px}
`;
  const st=document.createElement('style');st.id='v26g-css';st.textContent=css;document.head.appendChild(st);
})();

/* ---------- 2) nueva partida a pantalla completa, con cierre ---------- */
(function(){
  if(typeof showModal==='function'){
    const _sm=showModal;
    showModal=function(h,b){const m=document.getElementById('modal');if(m)m.classList.remove('v26g-full');return _sm(h,b);};
  }
  if(typeof showStart==='function'){
    const _st=showStart;
    showStart=function(f,k){
      try{if(typeof v4DropsClose==='function')v4DropsClose();}catch(e){}
      _st(f,k);
      try{
        const m=document.getElementById('modal');
        if(m&&m.classList.contains('on')&&m.querySelector('#sGo')){
          m.classList.add('v26g-full');
          if(!m.querySelector('#v26gX')){
            m.insertAdjacentHTML('afterbegin','<button type="button" class="v26g-x" id="v26gX" aria-label="Cerrar">✕</button>');
            m.querySelector('#v26gX').onclick=()=>{hideModal();try{if(!P||!P.alive)coverShow(false);}catch(e){}};
          }
        }
      }catch(e){}
    };
  }
})();
