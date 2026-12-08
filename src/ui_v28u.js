/* ===== v2.8u: resumen de consecuencias antes de comprar casa, autos y abrir negocio ===== */
// Datos de la hipoteca por etiqueta (los guarda financeOptions en engine.js)
window.V28U_H=window.V28U_H||{};
window.V28U_BZR=null; // región de la hoja «Abrir negocio» (la guarda showBizNew)
(function(){const s=document.createElement('style');s.textContent='html body.land .modal:has(.v28uBox),html body .modal:has(.v28uBox){top:6px!important;bottom:auto!important;transform:translateX(-50%)!important;max-height:calc(100vh - 12px)!important;overflow:auto!important;width:min(92vw,460px)!important}';document.head.appendChild(s);})();
function v28uRow(a,b,c){return `<div class="frow ${c||''}"><span>${a}</span><span>${b}</span></div>`;}
// Modal genérico: título, filas del resumen y «Confirmar» / «Cancelar». Solo «Confirmar» ejecuta go().
function v28uModal(title,rows,go){
  showModal(`<div class="v28uBox"><h2>${title}</h2><div class="fin">${rows}</div>`
    +`<button class="opt" id="v28uOk">Confirmar</button><button class="opt" id="v28uNo">Cancelar</button></div>`,
    m=>{m.querySelector('#v28uOk').onclick=()=>{hideModal();go();};m.querySelector('#v28uNo').onclick=hideModal;});
}
// Casa (contado o hipoteca)
function v28uConfirm(lbl,go){
  const p=P,T=U(p),isC=/contado/.test(lbl),H=window.V28U_H[lbl];
  if(!isC&&!H){go();return;}
  const price=isC?5*T:H.price, down=isC?price:H.down, after=p.dinero-down;
  const saving=livingCost(Object.assign({},p,{house:null}))-livingCost(Object.assign({},p,{house:{val:price}}));
  const rows=v28uRow('Precio de la casa',fmt(price))
    +v28uRow(isC?'Pagas de contado':'Enganche que pagas',fmt(down))
    +v28uRow('Te queda en efectivo',fmt(after),after<0?'tot':'')
    +(isC?'':v28uRow(`Pago de la hipoteca (20 años, tasa ${pct(H.hr*100)})`,'+'+fmt(H.pay)+'/año'))
    +v28uRow('Gastos de vida que bajan','−'+fmt(saving))
    +(isC?'':v28uRow('Gasto extra neto al año',(H.pay-saving>0?'+':'−')+fmt(Math.abs(H.pay-saving)),'tot'))
    +v28uRow('Felicidad','+8');
  v28uModal('Confirmar compra',rows,go);
}
// Auto (cualquiera de CARS)
function v28uCarConfirm(c,go){
  const p=P,T=U(p),price=c.k*T,after=p.dinero-price;
  const rows=v28uRow('Auto',c.n)
    +v28uRow('Precio',fmt(price))
    +v28uRow('Te queda en efectivo',fmt(after),after<0?'tot':'')
    +v28uRow('Felicidad','+'+c.h)
    +(c.ap?v28uRow('Apariencia','+'+c.ap):'')
    +v28uRow('Valor después de 1 año (se deprecia 12 %)',fmt(price*.88),'tot');
  v28uModal('Confirmar compra',rows,go);
}
// Abrir negocio (mismos cálculos que showBizNew / bzOpen)
function v28uBizConfirm(k,l,go){
  const r=window.V28U_BZR,T=BZ[BZK[k]];
  if(r==null||!T){go();return;}
  const {cap,wc}=bzOpenCost(k,r),tot=cap+wc,loan=l==='1',debt=loan?tot*.5:0,pay=tot-debt,after=P.dinero-pay;
  const rv=bzRv(T,r)*bzU(r),mg=Math.round((T.gm-T.L-T.rs-.02-(T.re?.24:T.fin?0:T.K/10)-(T.roy||0))*100);
  const rows=v28uRow('Negocio',`${T.ic} ${T.n}`)
    +v28uRow('Capital inicial',fmt(cap))
    +v28uRow('Capital de trabajo',fmt(wc))
    +v28uRow('Pagas de tu bolsillo',fmt(pay))
    +(loan?v28uRow('Deuda con el banco (la mitad)',fmt(debt)):'')
    +v28uRow('Te queda en efectivo',fmt(after),after<0?'tot':'')
    +v28uRow('Ventas estimadas al año',fmt(rv))
    +v28uRow('Margen típico',mg+' %')
    +v28uRow('Tiempo que toma','10 días');
  v28uModal('Confirmar apertura',rows,go);
}
// Envuelve el clic de los botones de casa y autos en las hojas de Bienes y Finanzas
function v28uWire(b){
  b.querySelectorAll('.item[data-i]').forEach(el=>{
    const t=el.querySelector('.t'),txt=t?t.textContent:'';
    if(el.disabled||!el.onclick)return;
    const car=CARS.find(c=>txt.indexOf(c.n+' (')===0);
    const isHouse=/^Comprar casa (de contado|con hipoteca)/.test(txt);
    if(!car&&!isHouse)return;
    const orig=el.onclick;
    el.onclick=e=>{if(car)v28uCarConfirm(car,()=>orig.call(el,e));else v28uConfirm(txt,()=>orig.call(el,e));};
  });
}
// Envuelve el clic de «Abrir con mi dinero» / «Con crédito» en la hoja de negocio
function v28uWireBiz(B){
  B.querySelectorAll('.bzc [data-op]').forEach(x=>{
    if(x.disabled||!x.onclick)return;
    const orig=x.onclick,[k,l]=x.dataset.op.split(':');
    x.onclick=e=>v28uBizConfirm(k,l,()=>orig.call(x,e));
  });
}
// Guarda la región de la hoja de negocio
const _v28uSBN=showBizNew;
showBizNew=function(r){window.V28U_BZR=r;return _v28uSBN(r);};
const _v28uOS=openSheet;
openSheet=function(h,bind){_v28uOS(h,b=>{if(bind)bind(b);v28uWire(b);});};
const _v28uOSR=openSheetRaw;
openSheetRaw=function(h,bind){_v28uOSR(h,B=>{if(bind)bind(B);v28uWireBiz(B);});};
