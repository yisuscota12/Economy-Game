/* ===== v2.8aa: comparador de autos en Bienes y negocios =====
   Tabla con los cuatro modelos lado a lado: precio, felicidad, apariencia, valor tras 1 y 5 años.
   Usa la misma regla de depreciación del juego (×0.88 al año). */
function v28aaTable(){
  const T=U(P),DEP=0.88;
  const rows=CARS.map(c=>{const price=c.k*T,y1=price*DEP,y5=price*Math.pow(DEP,5);
    return `<tr><td><b>${c.n}</b></td><td>${fmt(price)}</td><td>+${c.h}</td><td>${c.ap?'+'+c.ap:'—'}</td><td>${fmt(y5)}</td><td>−${fmt(price-y5)}</td></tr>`;}).join('');
  return `<h3>Comparar autos</h3><div class="hint">Lo que cambia al comprar cada modelo. Un auto pierde 12 % de su valor cada año.</div>`
    +`<style>.v28aat td,.v28aat th{padding:4px 5px;white-space:nowrap}</style><div style="overflow-x:auto"><table class="v28aat" style="width:100%;border-collapse:collapse;font-size:12px">`
    +`<tr style="opacity:.7;text-align:right"><th style="text-align:left">Modelo</th><th>Precio</th><th>Felicidad</th><th>Apariencia</th><th>Tras 5 años</th><th>Pierdes en 5</th></tr>`
    +rows+`</table></div><button class="btn" id="v28aaBack" style="margin-top:10px">← Volver a Bienes</button>`;
}
{const _v28aaOS=openSheet;openSheet=function(h,bind){_v28aaOS(h,b=>{if(bind)bind(b);try{
  if(typeof h==='string'&&h.indexOf('<h3>Bienes y negocios</h3>')>=0&&!b.querySelector('[data-v28aa]')){
    const hint=b.querySelector('h3');const btn=document.createElement('button');btn.className='item';btn.dataset.v28aa='1';
    btn.innerHTML='<span><div class="t">🔎 Comparar autos</div><div class="s">Precio, felicidad y cuánto pierde cada modelo en 5 años</div></span>';
    btn.onclick=()=>openSheet(v28aaTable(),c=>{const bk=c.querySelector('#v28aaBack');if(bk)bk.onclick=()=>showAssets();});
    if(hint)hint.insertAdjacentElement('afterend',btn);
  }}catch(e){console.warn('v28aa',e);}});};}
