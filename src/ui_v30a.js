// Interfaz v30: sin desenfoque (causa de bloqueos y pantallas negras en iPhone), sin barras de desplazamiento visibles
// y secciones de las hojas plegables (menús desplegables). El contenido sigue deslizándose con el dedo.
(function v30Style(){
  const s=document.createElement('style');s.id='v30ui';
  s.textContent=`
  #ov,.overlay,#sheet,#modal,.sheet,.card,.mapcard,.app,.bottom{backdrop-filter:none!important;-webkit-backdrop-filter:none!important}
  #sheet,#modal{overflow-y:auto!important;-webkit-overflow-scrolling:touch;scrollbar-width:none;max-height:94vh;}
  #sheet::-webkit-scrollbar,#modal::-webkit-scrollbar,#sheetIn::-webkit-scrollbar{display:none;width:0}
  details.v30{margin:8px 0;border-radius:14px;background:rgba(255,255,255,.05);overflow:hidden}
  details.v30>summary{cursor:pointer;list-style:none;padding:12px 14px;font-weight:600;display:flex;justify-content:space-between;align-items:center;font-size:15px}
  details.v30>summary::-webkit-details-marker{display:none}
  details.v30>summary::after{content:'▾';opacity:.7;transition:transform .2s;font-size:14px}
  details.v30[open]>summary::after{transform:rotate(180deg)}
  details.v30>.v30b{padding:0 14px 12px}`;
  document.head.appendChild(s);
})();
// Agrupa cada <h3> y lo que le sigue en un bloque plegable; el primero queda abierto.
function v30Fold(root){
  if(!root)return;
  const kids=[...root.children];
  if(!kids.some(k=>k.tagName==='H3'))return;
  if(root.querySelector('#mFam'))return; // el menú «Más» es una lista de botones: no se pliega (otros módulos insertan junto a ellos)
  let cur=null,first=true;
  const frag=document.createDocumentFragment();
  for(const k of kids){
    if(k.tagName==='H3'){
      cur=document.createElement('details');cur.className='v30';if(first)cur.open=true;first=false;
      const sm=document.createElement('summary');sm.textContent=k.textContent;cur.appendChild(sm);
      const body=document.createElement('div');body.className='v30b';cur.appendChild(body);
      frag.appendChild(cur);
    }else if(cur){cur.lastChild.appendChild(k);}
    else{frag.appendChild(k);}
  }
  root.innerHTML='';root.appendChild(frag);
}
const _v30Open=openSheetRaw;
openSheetRaw=function(html,bind){_v30Open(html,bind);try{v30Fold($('sheetIn'));}catch(e){}};

// La ficha de la provincia (panel inferior) también se pliega: su título es el nombre de la provincia.
function v30FoldSel(){
  const box=$('selInfo');
  if(!box||!G||!G.sel||!RG[G.sel]||box.querySelector('details.v30'))return;
  const d=document.createElement('details');d.className='v30';d.open=true;
  const sm=document.createElement('summary');sm.textContent=RG[G.sel].nm;d.appendChild(sm);
  const b=document.createElement('div');b.className='v30b';
  while(box.firstChild)b.appendChild(box.firstChild);
  d.appendChild(b);box.appendChild(d);
}
const _v30Sel=renderSel;
renderSel=function(){_v30Sel();try{v30FoldSel();}catch(e){}};

// Mapa WebGL en iPhone: un lienzo demasiado grande agota la memoria de la GPU y el navegador pierde el contexto
// (la pantalla queda negra). Se limita la cantidad de píxeles y, si el contexto se pierde, se recarga la página:
// el mapa vuelve a arrancar y el modo ligero queda activo para la siguiente carga.
var mapDpr=function(){
  const base=(typeof pxOn==='function'&&pxOn())?1:Math.min(2,window.devicePixelRatio||1);
  const w=wrap();const css=w.clientWidth*w.clientHeight;
  const cap=2200000;
  return css*base*base>cap?Math.sqrt(cap/Math.max(1,css)):base;
};
function v30Guard(){
  const c=$('glc');if(!c||c._v30)return;c._v30=1;
  c.addEventListener('webglcontextlost',()=>{try{localStorage.setItem('imperioLite','1');}catch(_){}setTimeout(()=>location.reload(),400);},false);
}
const _v30Fit=fitCanvas;
fitCanvas=function(){v30Guard();_v30Fit();};
