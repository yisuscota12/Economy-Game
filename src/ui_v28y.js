/* ===== v2.8y: recordatorio de pagos del año (deudas y hipoteca) ===== */
// Mismo cálculo que debtPay (engine.js): cada deuda paga min(pago, saldo con interés).
function v28yDue(p){
  if(!p||!p.alive||!p.debts||!p.debts.length)return null;
  const items=p.debts.map(d=>({t:d.type,a:Math.min(d.pay,d.bal*(1+d.rate))})).filter(x=>x.a>0);
  if(!items.length)return null;
  const tot=items.reduce((s,x)=>s+x.a,0);
  return {items,tot,ok:p.dinero>=tot};
}
function v28yPaint(){
  let el=$('v28yDue');const mw=$('mapWrap');
  const info=(G&&P&&!P.event&&!sheetIsOpen()&&!$('modal').classList.contains('on'))?v28yDue(P):null;
  if(!info||!mw){if(el)el.style.display='none';return;}
  if(!el){el=document.createElement('div');el.id='v28yDue';el.setAttribute('role','button');el.onclick=()=>showFinance();mw.appendChild(el);}
  const names=[...new Set(info.items.map(x=>x.t))].join(', ');
  el.innerHTML=info.ok
    ?`<span class="v28yl" style="white-space:nowrap">📅 Pagos de este año</span> <span style="white-space:nowrap">${fmt(info.tot)} · tienes ${fmt(P.dinero)}</span><small>${names}</small>`
    :`<span class="v28yl" style="white-space:nowrap">⚠️ Pagos de este año</span> <span style="white-space:nowrap">${fmt(info.tot)} · te faltan ${fmt(info.tot-P.dinero)}</span><small>${names}</small>`;
  el.dataset.bad=info.ok?'':'1';
  el.style.cssText='position:absolute;top:112px;left:50%;transform:translateX(-50%);z-index:29;display:flex;flex-direction:column;align-items:flex-start;gap:2px;max-width:calc(100% - 24px);width:max-content;padding:8px 14px;border-radius:14px;font:600 13px/1.2 -apple-system,system-ui,sans-serif;color:#fff;background:'+(info.ok?'rgba(30,32,38,.92)':'rgba(120,28,28,.94)')+';border:1px solid '+(info.ok?'rgba(255,255,255,.12)':'rgba(255,120,120,.5)')+';cursor:pointer';
  el.querySelector('small').style.cssText='font-size:11px;font-weight:400;opacity:.75';
  el.style.display='flex';
}
{const _v28yR=render;render=function(...a){const r=_v28yR(...a);try{v28yPaint();}catch(e){console.warn('v28y',e);}return r;};}
