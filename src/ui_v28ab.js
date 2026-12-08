/* ===== v2.8ab: metas de los primeros años =====
   Cuatro metas sencillas. Se marcan solas al cumplirse (con aviso, una sola vez) y se ven en Más.
   No repiten los logros del juego: son pasos de arranque. */
const V28AB_GOALS=[
  {k:'edad',t:'Llega a los 18 años',d:'Ya puedes trabajar, comprar autos y abrir una cuenta.',ok:p=>p.age>=18},
  {k:'trabajo',t:'Consigue tu primer trabajo',d:'Tu primera fuente de ingresos.',ok:p=>p.age>=18&&!!p.job},
  {k:'ahorro',t:'Guarda medio año de salario',d:'Ten al menos medio año de salario en efectivo.',ok:p=>p.age>=18&&p.dinero>=0.5*U(p)},
  {k:'activo',t:'Haz tu primera compra grande',d:'Un auto, una casa o un negocio.',ok:p=>p.assets.length>0||!!p.house||!!p.biz},
];
function v28abS(){if(!G)return null;G.v28ab=G.v28ab||{done:{}};G.v28ab.done=G.v28ab.done||{};return G.v28ab;}
function v28abCheck(){
  const s=v28abS();if(!s||!P||!P.alive)return;
  for(const g of V28AB_GOALS){
    if(s.done[g.k])continue;
    let ok=false;try{ok=g.ok(P);}catch(e){}
    if(ok){s.done[g.k]=G.year;try{toast('🎯','Meta cumplida: '+g.t);}catch(e){}}
  }
}
{const _v28abR=render;render=function(...a){const r=_v28abR(...a);try{v28abCheck();}catch(e){console.warn('v28ab',e);}return r;};}
function showGoals(){
  const s=v28abS();const done=V28AB_GOALS.filter(g=>s&&s.done[g.k]).length;
  const items=V28AB_GOALS.map(g=>{const ok=!!(s&&s.done[g.k]);
    return `<div class="v28abg" style="display:flex;gap:10px;align-items:flex-start;padding:10px 0;border-bottom:1px solid rgba(255,255,255,.08)">`
      +`<span style="font-size:18px;line-height:1.2">${ok?'✅':'⬜️'}</span><div><b>${g.t}</b>${ok?` <small style="opacity:.6">· año ${s.done[g.k]}</small>`:''}<div class="hint" style="margin:2px 0 0">${g.d}</div></div></div>`;}).join('');
  openSheet(`<h3>Metas de tus primeros años</h3><div class="hint">${done} de ${V28AB_GOALS.length} cumplidas.</div>`+items);
}
{const _v28abOSR=openSheetRaw;openSheetRaw=function(h,bind){_v28abOSR(h,B=>{if(bind)bind(B);try{
  if(typeof h==='string'&&h.indexOf('<h3>Más</h3>')>=0&&!B.querySelector('[data-v28ab]')){
    const anchor=B.querySelector('[data-v28wdiary]')||B.querySelector('h3');
    const btn=document.createElement('button');btn.className='item';btn.dataset.v28ab='1';
    btn.innerHTML='<span><div class="t">🎯 Metas de tus primeros años</div><div class="s">Cuatro pasos para arrancar tu vida</div></span>';
    btn.onclick=showGoals;if(anchor)anchor.insertAdjacentElement('afterend',btn);
  }}catch(e){}});};}
