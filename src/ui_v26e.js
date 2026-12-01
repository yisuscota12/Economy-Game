/* ===== v2.6e — portada: todo cabe en el encuadre (horizontal de iPhone), título con borde dorado y figuras de fondo en «Facetas» (prueba 1) =====
   1) Horizontal con poca altura (iPhone 11 en horizontal, unos 414 px): el logo se ajusta según vh, la columna de acciones
      se compacta y no hay desplazamiento. Antes el logo empujaba la columna fuera del borde derecho.
   2) «Facetas»: borde dorado en las letras del logo y en el globo.
   3) Figuras planas (barco, gráfica, globo terráqueo, moneda, avión, balón) que aparecen y se difuminan despacio.
      Solo en «Facetas»; apagadas en modo ligero (html.v4lt) y con movimiento reducido.
   Solo CSS y un envoltorio de coverShow. No toca el motor, IndexedDB ni las claves guardadas. */
(function(){
  const css=`
@media (orientation:landscape) and (max-height:560px){
 .cv-in{padding:calc(env(safe-area-inset-top) + 10px) 4vw calc(env(safe-area-inset-bottom) + 8px);overflow:hidden;align-items:center;gap:12px}
 .cv-in .cv-mid{min-width:0;flex:1 1 auto}
 .cv-in .cv-logo{font-size:clamp(28px,min(8.5vw,17vh),60px);max-width:100%;white-space:nowrap}
 .cv-in .cv-tag{margin-top:6px;font-size:13px}
 .cv-in .cv-act{width:min(380px,42vw);flex:0 0 auto;gap:6px}
 .cv-in .cv-b{padding:9px 12px;font-size:14px}
 .cv-in .cv-cont{padding:7px 12px}.cv-in .cv-ct b{font-size:15px}.cv-in .cv-ct small{font-size:11.5px}
 .cv-in .cv-fact{padding:7px 10px;font-size:12px;line-height:1.3}
 .cv-in .cv-sty{margin-top:0}
 .cv-in .cv-foot{font-size:10px}
}
#cover.cv-facetas .cv-logo{-webkit-text-stroke:1.6px #f2c14e}
.cv-facetas .cv-glb{stroke:#f2c14e}
.cv-flt{position:absolute;inset:0;overflow:hidden;pointer-events:none;z-index:0}
.cv-flt svg{position:absolute;width:var(--fw,120px);height:auto;opacity:0;animation:cvFlt 18s ease-in-out infinite;animation-delay:var(--fd,0s)}
.cv-flt .f1{left:4%;top:12%;--fw:150px;--fd:0s}
.cv-flt .f2{right:6%;top:8%;--fw:130px;--fd:-5s;animation-duration:22s}
.cv-flt .f3{left:46%;top:58%;--fw:110px;--fd:-9s;animation-duration:20s}
.cv-flt .f4{right:30%;top:46%;--fw:90px;--fd:-13s;animation-duration:24s}
.cv-flt .f5{left:24%;top:2%;--fw:100px;--fd:-7s;animation-duration:19s}
.cv-flt .f6{right:2%;top:62%;--fw:120px;--fd:-3s;animation-duration:26s}
@keyframes cvFlt{0%,100%{opacity:0;transform:translate(0,0) scale(.96)}35%,65%{opacity:.16;transform:translate(8px,-6px) scale(1)}}
html.v4lt .cv-flt{display:none}
@media (prefers-reduced-motion:reduce){.cv-flt{display:none}}
`;
  const st=document.createElement('style');st.id='v26e-css';st.textContent=css;document.head.appendChild(st);

  // figuras planas (vectores propios, sin arte de terceros); color blanco y trazo, el brillo lo pone la opacidad de la animación
  const FL=`<div class="cv-flt" aria-hidden="true">
<svg class="f1" viewBox="0 0 120 80"><path d="M8 50 L112 50 L96 72 L24 72 Z" fill="#fff"/><rect x="30" y="28" width="16" height="22" fill="#fff"/><rect x="50" y="18" width="16" height="32" fill="#fff"/><rect x="70" y="34" width="12" height="16" fill="#fff"/></svg>
<svg class="f2" viewBox="0 0 100 80"><path d="M4 76 H96 M4 6 V76" stroke="#fff" stroke-width="3" fill="none"/><polyline points="12,58 30,36 44,46 62,20 78,30 92,8" stroke="#fff" stroke-width="5" fill="none" stroke-linejoin="round"/></svg>
<svg class="f3" viewBox="0 0 100 100"><circle cx="50" cy="50" r="44" stroke="#fff" stroke-width="5" fill="none"/><ellipse cx="50" cy="50" rx="20" ry="44" stroke="#fff" stroke-width="4" fill="none"/><path d="M6 50 H94 M14 28 H86 M14 72 H86" stroke="#fff" stroke-width="4" fill="none"/></svg>
<svg class="f4" viewBox="0 0 100 100"><circle cx="50" cy="50" r="42" stroke="#fff" stroke-width="7" fill="none"/><text x="50" y="66" text-anchor="middle" font-size="54" font-weight="900" font-family="system-ui,sans-serif" fill="#fff">$</text></svg>
<svg class="f5" viewBox="0 0 120 100"><path d="M10 40 L60 30 L98 10 L104 16 L78 42 L84 62 L72 66 L50 50 L22 58 L14 54 Z" fill="#fff"/></svg>
<svg class="f6" viewBox="0 0 100 100"><circle cx="50" cy="50" r="42" stroke="#fff" stroke-width="5" fill="none"/><path d="M50 30 L66 42 L60 62 L40 62 L34 42 Z" fill="#fff"/><path d="M50 30 V12 M66 42 L84 36 M60 62 L72 80 M40 62 L28 80 M34 42 L16 36" stroke="#fff" stroke-width="4" fill="none"/></svg>
</div>`;

  // envuelve coverShow: al mostrar la portada «Facetas» se añaden las figuras; en los demás estilos no hay figuras
  if(typeof coverShow==='function'){
    const _cs=coverShow;
    coverShow=function(prev){
      _cs(prev);
      try{
        const c=document.getElementById('cover');if(!c)return;
        c.querySelectorAll('.cv-flt,.cv-flt2').forEach(n=>n.remove());
        if(c.classList.contains('cv-facetas'))c.insertAdjacentHTML('afterbegin',V26G_FLOATERS());
      }catch(e){}
    };
  }
})();
