/* ===== v2.6f — tipografía por pantalla, modal que cabe en horizontal y aspecto del personaje (Parte 2, primera entrega) =====
   1) Tipografía (decisión del dueño): Cinzel en el nombre de la portada; Orbitron en títulos, botones y etiquetas del juego;
      Press Start 2P solo en títulos del modo pixel (html[data-px=p2]). Los textos largos siguen en la fuente del sistema para
      que se lean bien en el iPhone 11. Si una fuente no carga (sin red), el texto usa la fuente del sistema.
   2) Modal en horizontal con poca altura: ocupa de borde a borde con margen de 6 px y desplazamiento interno (antes se cortaba arriba).
   3) Aspecto del personaje en la creación de vida: piel, ojos, pelo y camisa. Se guarda en P.look (campo opcional; las partidas
      anteriores no lo tienen y mantienen su cara calculada por el nombre). faceV2 lo lee en src/ui_v16f_face.js.
   No toca el motor, IndexedDB, el Worker ni las claves imperioVida_v3 / imperioCfg. */

const V26F_PAL={
  sk:['#f6dcc4','#e8b98f','#c98a5b','#a86a3e','#7a4a2a','#4a2c1a'],
  ey:['#3b2a1e','#2e5f8c','#3f7a4a','#6e7f8a','#7a5a20'],
  hc:['#1b1410','#4a2e1a','#8a5a2b','#d6b36a','#b8432a','#e6e6ea'],
  sh:['#3d6ea8','#a8443d','#3d8a5a','#7a5aa8','#c08a2a','#2f6f6a','#8a3a5a']
};
// filas del selector: col = colores (usa V26F_PAL), txt = opciones con texto; sin valor (A) = automático
const V26F_ROWS=[
  {k:'sk',t:'Piel',col:1},{k:'ey',t:'Ojos',col:1},{k:'hc',t:'Pelo',col:1},
  {k:'hs',t:'Peinado',txt:['1','2','3','4','5','6','7','8']},
  {k:'bd',t:'Barba',txt:['Sin','Corta','Larga']},
  {k:'gl',t:'Lentes',txt:['Sin','Redon.','Cuadr.','Dorad.']},
  {k:'bh',t:'Altura',txt:['Baja','Media','Alta']},
  {k:'bk',t:'Complexión',txt:['Delgada','Media','Robusta']},
  {k:'bm',t:'Musculatura',txt:['Baja','Media','Alta']},
  {k:'pr',t:'Ropa',txt:['Camiseta','Camisa','Chaqueta','Vestido']},
  {k:'tt',t:'Tatuaje',txt:['Ninguno','Brazo','Hombro']},
  {k:'ac',t:'Accesorio',txt:['Ninguno','Reloj','Collar']},
  {k:'sh',t:'Camisa',col:1}
];
const V26F_LBL={sk:'Piel',ey:'Ojos',hc:'Pelo',hs:'Peinado',bd:'Barba',gl:'Lentes',sh:'Camisa'};
const V26F={look:{},armed:false};

(function(){
  // --- fuentes (Google Fonts, solo hojas de estilo permitidas) ---
  // v2.6g: las fuentes van incrustadas (src/fonts_v26g.js), sin red ni Google Fonts
  try{
    const fs0=document.createElement('style');fs0.id='v26g-fonts';fs0.textContent=(typeof V26G_FONTS_CSS!=='undefined')?V26G_FONTS_CSS:'';
    document.head.appendChild(fs0);
  }catch(e){}

  const css=`
#cover .cv-logo{font-family:'Cinzel','Times New Roman',serif;font-weight:900;letter-spacing:.08em}
.btn,.opt,.cv-b,.cv-ct b,.mode b,.sect,h2,h3{font-family:'Orbitron',system-ui,-apple-system,'Segoe UI',sans-serif;letter-spacing:.02em}
html[data-px="p2"] h2,html[data-px="p2"] h3,html[data-px="p2"] .sect{font-family:'Press Start 2P',monospace;font-size:12px;line-height:1.6;letter-spacing:0}
@media (orientation:landscape) and (max-height:560px){
 .modal{top:6px!important;bottom:6px!important;height:auto!important;max-height:none!important;transform:translateX(-50%)!important;left:50%;overflow-y:auto;overscroll-behavior:contain}
}
.v26f-box{margin:8px 0 2px}
.v26f-row{display:flex;align-items:center;gap:6px;flex-wrap:wrap;margin:0 0 6px}
.v26f-row .lb{flex:0 0 64px;font-size:12px;opacity:.85}
.v26f-sw{width:26px;height:26px;border-radius:50%;border:2px solid rgba(255,255,255,.35);padding:0;cursor:pointer;color:#fff;font-size:10px;line-height:1}
.v26f-sw.auto{background:linear-gradient(135deg,#888 49%,#333 51%)}
.v26f-sw.on{outline:2px solid #0a84ff;outline-offset:2px}
.v26f-tx{min-width:34px;height:26px;padding:0 6px;border-radius:13px;border:1px solid rgba(255,255,255,.35);background:rgba(10,16,26,.6);color:#eef3f8;font-size:12px;font-weight:700}
.v26f-tx.on{border-color:#0a84ff;color:#0a84ff}
.v26f-prev{display:flex;justify-content:center;margin:4px 0}
.v26f-prev svg{width:64px;height:64px}
`;
  const st=document.createElement('style');st.id='v26f-css';st.textContent=css;document.head.appendChild(st);
})();

/* ---------- aspecto: selector y vista previa en la creación de vida ---------- */
function v26fPreviewHTML(sex,country){
  try{
    const c=(typeof cultOf==='function')?cultOf(country):'hisp';
    return faceV2({name:'vista previa',sex:sex||'M',age:25,c,look:V26F.look},64)+(typeof bodySVG==='function'?bodySVG(V26F.look,sex||'M'):'');
  }catch(e){return '';}
}
function v26fInsert(m){
  if(!m||m.querySelector('#v26fBox'))return;
  const sP=m.querySelector('#sP');if(!sP)return;
  const anchor=sP.previousElementSibling;// la etiqueta «País de nacimiento»
  const rows=V26F_ROWS.map(r=>{const k=r.k;
    const opts=r.col?V26F_PAL[k].map((col,i)=>`<button type="button" class="v26f-sw${V26F.look[k]===i?' on':''}" data-v26k="${k}" data-v26i="${i}" style="background:${col}" title="${r.t} ${i+1}"></button>`).join('')
      :r.txt.map((t,i)=>`<button type="button" class="v26f-tx${V26F.look[k]===i?' on':''}" data-v26k="${k}" data-v26i="${i}">${t}</button>`).join('');
    return `<div class="v26f-row"><span class="lb">${r.t}</span>`+
    `<button type="button" class="v26f-sw auto${V26F.look[k]==null?' on':''}" data-v26k="${k}" data-v26i="-1" title="Automático">A</button>`+opts+`</div>`;}).join('');
  const box=`<div class="v26f-box" id="v26fBox"><div class="sect">Aspecto</div><div class="v26f-prev" id="v26fPrev">${v26fPreviewHTML(m.querySelector('#sX')&&m.querySelector('#sX').value,sP.value)}</div>${rows}</div>`;
  if(anchor)anchor.insertAdjacentHTML('beforebegin',box);else sP.insertAdjacentHTML('beforebegin',box);
  const refresh=()=>{const pv=m.querySelector('#v26fPrev');if(pv)pv.innerHTML=v26fPreviewHTML(m.querySelector('#sX').value,sP.value);};
  m.querySelectorAll('[data-v26k]').forEach(b=>b.onclick=()=>{
    const k=b.dataset.v26k,i=+b.dataset.v26i;
    if(i<0)delete V26F.look[k];else V26F.look[k]=i;
    m.querySelectorAll(`[data-v26k="${k}"]`).forEach(x=>x.classList.toggle('on',x===b));
    refresh();
  });
  // al cambiar sexo o país, la vista previa se actualiza
  sP.addEventListener('change',refresh);
  m.querySelector('#sX').addEventListener('change',refresh);
  // la elección se aplica solo al pulsar «Comenzar vida» (capturado antes del manejador de showStart)
  const go=m.querySelector('#sGo');
  if(go)go.addEventListener('click',()=>{V26F.armed=true;},true);
}

// showStart: al abrir el formulario se inserta el selector de aspecto (se reinicia la elección si es una vida nueva)
(function(){
  if(typeof showStart!=='function')return;
  const _st=showStart;
  showStart=function(fresh,keepWorld){
    _st(fresh,keepWorld);
    try{
      const m=document.getElementById('modal');
      if(m&&m.classList.contains('on')&&m.querySelector('#sGo')&&!keepWorld){
        if(fresh)V26F.look={};
        v26fInsert(m);
      }
    }catch(e){}
  };
})();

// save: la primera vez tras pulsar «Comenzar vida» guarda el aspecto en la nueva vida (P.look)
(function(){
  if(typeof save!=='function')return;
  const _sv=save;
  save=function(){
    try{
      if(V26F.armed&&typeof P!=='undefined'&&P&&P.alive){
        if(Object.keys(V26F.look).length)P.look=Object.assign({},V26F.look);
        V26F.armed=false;
      }
    }catch(e){}
    return _sv.apply(this,arguments);
  };
})();
