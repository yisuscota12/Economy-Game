/* ===== v2.8v: «Te conviene» (siguiente paso) también en Rápido y Realista ===== */
// ezTip solo se mostraba en Fácil (ezOn). Aquí se usa la misma lógica en cualquier nivel;
// la preferencia «Sugerencia del siguiente paso» (z.next) sigue mandando.
const _v28vTip=ezTip;
ezTip=function(){
  if(ezOn())return _v28vTip();
  if(!G||!P)return null;
  const z=ezEnsure();
  if(!z.next||!P.alive||P.ruler)return null;
  for(const t of EZ_TIPS){if(z.tx[t[0]]===G.year)continue;try{if(t[1](P))return t;}catch(e){}}
  return null;
};
// En horizontal #topCard queda oculta, así que el aviso se pasa al mapa (arriba, centrado).
const _v28vPaint=ezTipPaint;
ezTipPaint=function(){
  _v28vPaint();
  try{
    const el=document.getElementById('ezTip'),mw=document.getElementById('mapWrap');
    if(!el||!mw||el.style.display==='none')return;
    if(el.parentElement!==mw)mw.appendChild(el);
    el.style.position='absolute';el.style.top='52px';el.style.left='50%';el.style.transform='translateX(-50%)';
    el.style.zIndex='30';el.style.width='max-content';el.style.maxWidth='calc(100% - 24px)';
  }catch(e){}
};
