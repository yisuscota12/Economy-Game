/* ----- v2.6y (fase 7 · bloque C, paso B): gobernador y presupuesto de cada provincia, con fuga por corrupción.
   - Presupuesto: el tesoro del país (n.treas) se reparte entre sus provincias por población (RG.pop).
     Dentro de la provincia, las ciudades listadas (CITIES, asignadas con CITY_RG) muestran su parte por población.
   - Fuga: la corrupción de la provincia (FICHA_COR, riesgo 0–100) se lleva ese porcentaje del presupuesto.
   - Gobernador: nombre inventado y generado a partir del id (no es una persona real); rasgo según datos (corrupción y población).
   Efecto en apoyo local: término acotado (±5) según el gasto efectivo por habitante frente a la media nacional. Hoy vale 0 en casi todos los casos,
   porque la corrupción de nuestros datos es nacional (igual en todas las provincias de un país). Interruptor en Ajustes: CFG.gobY. ----- */
if(CFG.gobY==null)CFG.gobY=1;
const GOB_NOM=['Brevon','Kaldor','Eshta','Vorlen','Maruz','Telvar','Dorvanh','Sulmir','Raventh','Oskel','Ilvane','Tarsok','Venmor','Quelda','Hadrik','Morsen'];
const GOB_APE=['Ardeval','Lunesk','Corvani','Tessaro','Velmora','Ostrenz','Pelgar','Haskov','Ilmeri','Brandor','Sevarin','Kalmet','Doravi','Ferresk','Jorvane','Umbrel'];
function gobNombre(id){const h=scnHash(id);return GOB_NOM[h%GOB_NOM.length]+' '+GOB_APE[(h>>>8)%GOB_APE.length];}
function gobRasgo(id){const i=FICHA_IDX[id];const cor=(typeof FICHA_COR!=='undefined'&&i!==undefined)?FICHA_COR[i]:255;
  const pop=(RG[id]&&RG[id].pop)||0;
  if(cor!==255&&cor>=60)return 'Corrupto';if(pop>=1e6)return 'Técnico';return 'Leal';}
let BY_C={},BY_T=0;
/* Reparto del tesoro del país entre sus provincias; cacheado 500 ms (el tesoro cambia despacio) */
function budY(nid){const t=performance.now();if(t-BY_T>500){BY_C={};BY_T=t;}if(nid in BY_C)return BY_C[nid];
  const n=G.nations&&G.nations[nid];if(!n){BY_C[nid]=null;return null;}
  const provs=Object.keys(G.regions).filter(id=>G.regions[id]&&G.regions[id].o===nid);
  let tot=0;const w={};for(const id of provs){w[id]=(RG[id]&&RG[id].pop)||0;tot+=w[id];}
  const treas=n.treas||0;const out={treas,prov:{}};
  let sumE=0,sumP=0;
  for(const id of provs){const b=tot>0?treas*w[id]/tot:0;const i=FICHA_IDX[id];const cor=(typeof FICHA_COR!=='undefined'&&i!==undefined)?FICHA_COR[i]:255;
    const f=cor===255?0:cor/100;const fuga=b*f;out.prov[id]={bud:b,fuga,pct:cor===255?null:cor};
    const pop=w[id];if(pop>0){sumE+=b-fuga;sumP+=pop;}}
  /* Efecto acotado sobre el apoyo LOCAL (no cambia el apoyo nacional): gasto efectivo por habitante frente a la media nacional.
     término = 10 × (e/media − 1), limitado a ±5 puntos. Sin tesoro o sin población, término 0. */
  const media=sumP>0?sumE/sumP:0;
  for(const id of provs){const o=out.prov[id];const pop=w[id];const e=pop>0?(o.bud-o.fuga)/pop:0;
    const term=media>0&&pop>0?clamp(10*(e/media-1),-5,5):0;o.term=term;
    o.apoyo=clamp((n.approval||0)+term,0,100);}
  BY_C[nid]=out;return out;}
/* Ciudades listadas de la provincia: su parte del presupuesto de la provincia, por población (CITIES[i][2]) */
function budYCiudades(id,bud){if(typeof CITIES==='undefined'||typeof cityRid!=='function')return null;
  const lst=[];CITIES.forEach((c,i)=>{if(cityRid(i)===id)lst.push([c[3],c[2]||0]);});
  if(!lst.length)return null;const tot=lst.reduce((a,x)=>a+x[1],0)||1;
  return {n:lst.length,top:lst.sort((a,b)=>b[1]-a[1]).slice(0,3).map(([nm,p])=>[nm,bud*p/tot])};}
function gobYHTML(id){
  const x=G.regions&&G.regions[id];if(!x||x.o==null)return '';
  const B=budY(x.o);if(!B||!B.prov[id])return '';const p=B.prov[id];
  let h=`<div class="gvy-tit">Gobernador</div><div class="gvy-row"><span class="gvy-lab">${gobNombre(id)}</span><b>${gobRasgo(id)}</b></div>`;
  h+=`<div class="gvy-tit">Presupuesto</div><div class="gvy-row"><span class="gvy-lab">Asignado</span><b>${fmt(p.bud)}</b></div>`;
  h+=`<div class="gvy-row"><span class="gvy-lab">Se lleva la corrupción${p.pct!=null?' ('+Math.round(p.pct)+' %)':''}</span><b>${fmt(p.fuga)}</b></div>`;
  const sg=p.term>=0?'+':'';
  h+=`<div class="gvy-row"><span class="gvy-lab">Apoyo local (presupuesto ${sg}${p.term.toFixed(1)})</span><b>${Math.round(p.apoyo)}%</b></div>`;
  const c=budYCiudades(id,p.bud);
  if(c)h+=`<div class="gvy-src">Ciudades listadas: ${c.n}. Mayores: ${c.top.map(([nm,v])=>nm+' '+fmt(v)).join(', ')}.</div>`;
  h+=`<div class="gvy-src">Tesoro del país repartido por población. El término de apoyo local vale 0 mientras la corrupción sea igual en todas las provincias del país.</div>`;
  return h;}
{const _rsY=renderSel;renderSel=function(){_rsY.apply(this,arguments);try{
  if(CFG.gobY===0)return;
  const box=$('selInfo');if(!box||!G.sel||!RG[G.sel])return;const id=G.sel;
  const gx=box.querySelector('.gvx');if(!gx)return;
  const y=document.createElement('div');y.className='gvy';y.innerHTML=gobYHTML(id);
  if(y.innerHTML)gx.after(y);
  /* Pestañas de la ficha (paso C): Resumen · Gobierno · Civil · Militar. Civil y Militar aún no tienen datos en el juego. */
  const vacio=t=>`<div class="gvy gvy-vacio">${t}</div>`;
  const pan={res:gx,gob:y.innerHTML?y:document.createElement('div'),civ:document.createElement('div'),mil:document.createElement('div')};
  pan.civ.innerHTML=vacio('Civil: sin datos todavía en el juego (censo, empleo y servicios por provincia).');
  pan.mil.innerHTML=vacio('Militar: sin datos todavía en el juego (guarnición y bases por provincia).');
  pan.gob.dataset.p='gob';pan.civ.dataset.p='civ';pan.mil.dataset.p='mil';
  gx.dataset.p='res';
  [pan.civ,pan.mil].forEach(d=>gx.after(d));
  const tabs=document.createElement('div');tabs.className='gvt';
  tabs.innerHTML=[['res','Resumen'],['gob','Gobierno'],['civ','Civil'],['mil','Militar']].map(([k,t])=>`<button data-t="${k}">${t}</button>`).join('');
  gx.before(tabs);
  const mostrar=k=>{for(const q in pan)pan[q].style.display=q===k?'':'none';tabs.querySelectorAll('button').forEach(b=>b.classList.toggle('on',b.dataset.t===k));GVT=k;};
  tabs.querySelectorAll('button').forEach(b=>b.onclick=()=>mostrar(b.dataset.t));
  mostrar(GVT||'res');
}catch(e){}};}
let GVT='res';
{const st=document.createElement('style');st.textContent=
  '.gvy{margin:0 0 10px;padding:8px 10px;border-radius:10px;background:rgba(14,22,30,.6);border:1px solid rgba(245,220,140,.18);color:#f2ead6;font:500 12px/1.35 system-ui,-apple-system,sans-serif}'+
  '.gvy-tit{font-weight:700;color:#f5dc8c;margin:4px 0 2px}.gvy-row{display:flex;justify-content:space-between;gap:8px;margin:2px 0}.gvy-row b{font-variant-numeric:tabular-nums;text-align:right}'+
  '.gvy-src{margin-top:4px;font-size:10.5px;opacity:.6}'+
  '.gvt{display:flex;gap:4px;margin:0 0 8px}.gvt button{flex:1;padding:6px 4px;border-radius:8px;border:1px solid rgba(245,220,140,.22);background:rgba(14,22,30,.6);color:#f2ead6;font:600 12px system-ui,-apple-system,sans-serif}'+
  '.gvt button.on{background:rgba(245,220,140,.22);border-color:#f5dc8c;color:#f5dc8c}'+
  '.gvy-vacio{opacity:.75;font-style:italic}';
  document.head.appendChild(st);}
/* Interruptor en Ajustes */
{const _ssY=showSettings;showSettings=function(){_ssY();const b=$('sheetIn');if(!b)return;const x=document.createElement('button');x.className='item';
  x.innerHTML=`<span><div class="t">Gobernador y presupuesto en la ficha: ${CFG.gobY?'visibles':'ocultos'}</div><div class="s">Nombre y rasgo del gobernador, presupuesto de la provincia y lo que se lleva la corrupción.</div></span>`;
  x.onclick=()=>{CFG.gobY=CFG.gobY?0:1;saveCfg();showSettings();};
  const h3=b.querySelector('h3');if(h3)h3.after(x);};}
