// Diagnóstico dentro del juego: registra errores, eventos del mapa y tiempos, y muestra un informe copiable.
// No envía nada a ningún servicio. El registro se guarda en sessionStorage para sobrevivir a una recarga.
const V30D={buf:[],max:200};
function v30Log(kind,msg){
  const e={t:Math.round(performance.now()),k:kind,m:String(msg).slice(0,200)};
  V30D.buf.push(e);if(V30D.buf.length>V30D.max)V30D.buf.shift();
  try{sessionStorage.setItem('v30diag',JSON.stringify(V30D.buf.slice(-50)));}catch(_){}
}
try{const old=sessionStorage.getItem('v30diag');if(old)V30D.buf=JSON.parse(old).slice(-50);}catch(_){}
window.addEventListener('error',e=>v30Log('error',(e.message||'')+' @'+String(e.filename||'').split('/').pop()+':'+e.lineno));
window.addEventListener('unhandledrejection',e=>v30Log('promesa',(e.reason&&(e.reason.message||e.reason))||'sin motivo'));
document.addEventListener('visibilitychange',()=>v30Log('visibilidad',document.visibilityState));
const _ce=console.error;console.error=function(...a){v30Log('consola',a.map(String).join(' '));return _ce.apply(this,a);};
const _cw=console.warn;console.warn=function(...a){v30Log('aviso',a.map(String).join(' '));return _cw.apply(this,a);};
// Cuadros lentos (solo con la página visible)
(function v30Frames(){
  let last=performance.now();
  function tick(t){if(document.visibilityState==='visible'&&t-last>250)v30Log('cuadro lento',Math.round(t-last)+' ms');last=t;requestAnimationFrame(tick);}
  requestAnimationFrame(tick);
})();
// Contexto WebGL del mapa
const _v30bFit=fitCanvas;
fitCanvas=function(){
  const c=$('glc');
  if(c&&!c._v30b){c._v30b=1;c.addEventListener('webglcontextlost',()=>v30Log('gl','contexto perdido'));c.addEventListener('webglcontextrestored',()=>v30Log('gl','contexto restaurado'));}
  _v30bFit();
};
// Selección de provincia: tiempo de dibujo de la ficha
const _v30dSel=renderSel;
renderSel=function(){const t0=performance.now();_v30dSel();v30Log('seleccion',((G&&G.sel)||'-')+' '+(performance.now()-t0).toFixed(1)+' ms');};
function v30Report(){
  const cv=id=>{const c=$(id);return c?c.width+'x'+c.height:'n/d';};
  const mem=performance.memory?Math.round(performance.memory.usedJSHeapSize/1048576)+' MB usados de '+Math.round(performance.memory.jsHeapSizeLimit/1048576)+' MB':'n/d';
  const head=[
    'Fecha: '+new Date().toISOString(),
    'Dispositivo: '+navigator.userAgent,
    'Ventana: '+innerWidth+'x'+innerHeight+' · DPR '+devicePixelRatio,
    'Memoria del dispositivo: '+(navigator.deviceMemory||'n/d')+' GB · heap JS: '+mem,
    'Mapa: modo '+(typeof mapMode!=='undefined'?mapMode:'?')+' · lienzos glc '+cv('glc')+', lc '+cv('lc'),
    'Visibilidad: '+document.visibilityState,
    '— Registro (últimas '+V30D.buf.length+' entradas) —'
  ];
  const lines=V30D.buf.map(e=>String(e.t).padStart(8)+' ms  ['+e.k+']  '+e.m);
  return head.concat(lines.length?lines:['(sin entradas)']).join('\n');
}
function v30OpenDiag(){
  const txt=v30Report();
  openSheet(`<h3>Diagnóstico</h3><div class="hint">Si la pantalla se pone negra, copia este informe y envíalo.</div>
    <textarea id="v30dTxt" readonly style="width:100%;height:240px;box-sizing:border-box;font:12px/1.4 ui-monospace,monospace;background:#0b1118;color:#cfe3f5;border:1px solid #2a3a4c;border-radius:10px;padding:8px">${txt.replace(/</g,'&lt;')}</textarea>
    <button class="item" id="v30dCopy"><span><div class="t">📋 Copiar informe</div></span></button>
    <button class="item" id="v30dClear"><span><div class="t">🗑️ Borrar registro</div></span></button>`,
  b=>{
    b.querySelector('#v30dCopy').onclick=()=>{
      const ta=b.querySelector('#v30dTxt');ta.select();
      const ok=()=>v30Log('diagnóstico','informe copiado');
      if(navigator.clipboard&&navigator.clipboard.writeText){navigator.clipboard.writeText(ta.value).then(ok,()=>{try{document.execCommand('copy');ok();}catch(_){}});}
      else{try{document.execCommand('copy');ok();}catch(_){}}
    };
    b.querySelector('#v30dClear').onclick=()=>{V30D.buf=[];try{sessionStorage.removeItem('v30diag');}catch(_){}v30OpenDiag();};
  });
}
// Botón en el menú «Más»: se añade cuando la hoja muestra ese menú (el contenido llega después del clic).
function v30AddDiagBtn(){
  const sh=$('sheetIn');if(!sh||sh.querySelector('#v30dOpen'))return;
  const t=sh.textContent||'';
  if(!t.includes('Diario de tu vida')||!t.includes('Menú principal'))return;
  const b=document.createElement('button');b.className='item';b.id='v30dOpen';
  b.innerHTML='<span><div class="t">🛠️ Diagnóstico</div><div class="s">Registro de errores y tiempos, para copiar si la pantalla se pone negra</div></span>';
  b.onclick=v30OpenDiag;sh.appendChild(b);
}
new MutationObserver(v30AddDiagBtn).observe(document.getElementById('sheetIn'),{childList:true,subtree:true});
