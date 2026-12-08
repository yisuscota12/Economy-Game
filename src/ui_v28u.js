/* ===== v2.8u: resumen de consecuencias antes de comprar casa ===== */
// Datos de la hipoteca por etiqueta (los guarda financeOptions en engine.js)
window.V28U_H=window.V28U_H||{};
(function(){const s=document.createElement('style');s.textContent='html body.land .modal:has(.v28uBox),html body .modal:has(.v28uBox){top:6px!important;bottom:auto!important;transform:translateX(-50%)!important;max-height:calc(100vh - 12px)!important;overflow:auto!important;width:min(92vw,460px)!important}';document.head.appendChild(s);})();
function v28uRow(a,b,c){return `<div class="frow ${c||''}"><span>${a}</span><span>${b}</span></div>`;}
function v28uConfirm(lbl,go){
  const p=P,T=U(p),isC=/contado/.test(lbl),H=window.V28U_H[lbl];
  if(!isC&&!H){go();return;}
  const price=isC?5*T:H.price, down=isC?price:H.down, after=p.dinero-down;
  const saving=livingCost(Object.assign({},p,{house:null}))-livingCost(Object.assign({},p,{house:{val:price}}));
  let rows=v28uRow('Precio de la casa',fmt(price))
    +v28uRow(isC?'Pagas de contado':'Enganche que pagas',fmt(down))
    +v28uRow('Te queda en efectivo',fmt(after),after<0?'tot':'')
    +(isC?'':v28uRow(`Pago de la hipoteca (20 años, tasa ${pct(H.hr*100)})`,'+'+fmt(H.pay)+'/año'))
    +v28uRow('Gastos de vida que bajan','−'+fmt(saving))
    +(isC?'':v28uRow('Gasto extra neto al año',(H.pay-saving>0?'+':'−')+fmt(Math.abs(H.pay-saving)),'tot'))
    +v28uRow('Felicidad','+8');
  showModal(`<div class="v28uBox"><h2>Confirmar compra</h2><div class="fin">${rows}</div>`
    +`<button class="opt" id="v28uOk">Confirmar compra</button><button class="opt" id="v28uNo">Cancelar</button></div>`,
    m=>{m.querySelector('#v28uOk').onclick=()=>{hideModal();go();};m.querySelector('#v28uNo').onclick=hideModal;});
}
// Envuelve el clic de los botones de casa de cualquier hoja (Bienes y Finanzas)
function v28uWire(b){
  b.querySelectorAll('.item[data-i]').forEach(el=>{
    const t=el.querySelector('.t'),txt=t?t.textContent:'';
    if(el.disabled||!el.onclick||!/^Comprar casa (de contado|con hipoteca)/.test(txt))return;
    const orig=el.onclick;
    el.onclick=e=>v28uConfirm(txt,()=>orig.call(el,e));
  });
}
const _v28uOS=openSheet;
openSheet=function(h,bind){_v28uOS(h,b=>{if(bind)bind(b);v28uWire(b);});};
