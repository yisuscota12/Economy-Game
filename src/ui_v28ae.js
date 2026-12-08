/* ===== v2.8ae: recuadro del tutorial visible cuando el objetivo es más grande que la pantalla =====
   Si el objetivo (p. ej. #mapWrap en horizontal) sale por arriba o por abajo, el recuadro se fija
   arriba, justo debajo de los botones superiores, para que «Siguiente» siempre se vea. */
{const _v28aeTS=tourShow;tourShow=function(){
  const out=_v28aeTS.apply(this,arguments);
  try{
    if(!TUR||!TUR.box)return out;
    const [sel]=TOUR[TUR.i];const el=sel&&document.querySelector(sel);
    if(!el)return out;
    const r=el.getBoundingClientRect();
    if(r.width>0&&(r.top<0||r.bottom>window.innerHeight||r.height>window.innerHeight*0.5)){
      TUR.box.style.top='60px';TUR.box.style.bottom='auto';
    }
  }catch(e){console.warn('v28ae',e);}
  return out;
};}
