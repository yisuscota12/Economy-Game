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
  /* Memoria anual del país: el efecto de Administración de un año se aplica a la fuga del año siguiente (sin circularidad). */
  if(n._y!==G.year){n._prev=n._cur||{};n._cur={};n._y=G.year;}
  const provs=Object.keys(G.regions).filter(id=>G.regions[id]&&G.regions[id].o===nid);
  let tot=0;const w={};for(const id of provs){w[id]=(RG[id]&&RG[id].pop)||0;tot+=w[id];}
  const treas=n.treas||0;const out={treas,prov:{}};
  /* Reparto por defecto con datos del Banco Mundial: Seguridad = gasto militar / gasto público; Administración y Servicios, a partes iguales del resto */
  const nd=(typeof NAC_V26Z!=='undefined'&&NAC_V26Z[nid])||null;
  const segShare=nd&&nd.gasto_mil&&nd.gasto_pub&&nd.gasto_pub[1]>0?clamp(nd.gasto_mil[1]/nd.gasto_pub[1],0,1):1/3;
  const admShare=(1-segShare)/2,srvShare=admShare;
  let sumE=0,sumP=0,sumS=0,sumA=0,sumV=0;
  for(const id of provs){const b=tot>0?treas*w[id]/tot:0;const i=FICHA_IDX[id];const cor=(typeof FICHA_COR!=='undefined'&&i!==undefined)?FICHA_COR[i]:255;
    let f=cor===255?0:cor/100;const prev=n._prev&&n._prev[id];if(prev&&prev.termAdm>0)f*=(1-prev.termAdm/100);
    /* Partidas de la provincia: las que eligió el gobernador (n._part, suman 1) o, si no, las de defecto */
    const pa=n._part&&n._part[id];const sS=pa?pa.seg:segShare,sA=pa?pa.adm:admShare,sV=pa?pa.srv:srvShare;
    const fuga=b*f,eff=b-fuga;out.prov[id]={bud:b,fuga,pct:cor===255?null:cor,eff,seg:eff*sS,adm:eff*sA,srv:eff*sV,partidas:{seg:sS,adm:sA,srv:sV},ajustada:!!pa};
    const pop=w[id];if(pop>0){sumE+=eff;sumS+=eff*sS;sumA+=eff*sA;sumV+=eff*sV;sumP+=pop;}}
  /* Medias nacionales por habitante (solo provincias con población) */
  const mE=sumP>0?sumE/sumP:0,mS=sumP>0?sumS/sumP:0,mA=sumP>0?sumA/sumP:0,mV=sumP>0?sumV/sumP:0;
  const crisisNac=typeof criOf==='function'?criOf(nid):null;
  for(const id of provs){const o=out.prov[id];const pop=w[id];
    const pc=(x)=>pop>0?x/pop:0;
    const termB=mE>0&&pop>0?clamp(10*(pc(o.eff)/mE-1),-5,5):0;      /* gasto efectivo por habitante (paso B) */
    const termSrv=mV>0&&pop>0?clamp(10*(pc(o.srv)/mV-1),-5,5):0;     /* Servicios (paso A) */
    const termAdm=mA>0&&pop>0?clamp(10*(pc(o.adm)/mA-1),-5,5):0;     /* Administración: reduce la fuga del año siguiente */
    const termSeg=mS>0&&pop>0?clamp(10*(pc(o.seg)/mS-1),-5,5):0;     /* Seguridad: reduce el riesgo de crisis local */
    o.termB=termB;o.termSrv=termSrv;o.termAdm=termAdm;o.termSeg=termSeg;
    o.term=clamp(termB+termSrv,-5,5);                                 /* total sobre el apoyo local, acotado a ±5 */
    o.apoyo=clamp((n.approval||0)+o.term,0,100);
    o.criLoc=crisisNac==null?null:clamp(crisisNac-termSeg,0,100);
    n._cur[id]={termAdm};}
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
  h+=`<div class="gvy-tit">Partidas (gasto efectivo)</div>`;
  const pp=p.partidas;const ya=p.ajustada&&G.nations[x.o]._part[id].year===G.year;
  h+=`<div class="gvy-row"><span class="gvy-lab">Seguridad / Administración / Servicios (%)</span><b>${Math.round(pp.seg*100)} / ${100-Math.round(pp.seg*100)-Math.round(pp.srv*100)} / ${Math.round(pp.srv*100)}</b></div>`;
  h+=`<div class="gvy-form"><input id="gvySeg" type="number" min="0" max="100" value="${Math.round(pp.seg*100)}" ${ya?'disabled':''}><input id="gvyAdm" type="number" min="0" max="100" value="${100-Math.round(pp.seg*100)-Math.round(pp.srv*100)}" ${ya?'disabled':''}><input id="gvySrv" type="number" min="0" max="100" value="${Math.round(pp.srv*100)}" ${ya?'disabled':''}><button id="gvyBtn" ${ya?'disabled':''} onclick="gvySetPartidas('${x.o}','${id}')">${ya?'Ajustado este año':'Guardar partidas'}</button></div>`;
  h+=`<div class="gvy-src" id="gvyMsg">${ya?'Ya ajustaste las partidas este año; podrás cambiarlas el próximo.':'Puedes cambiar las partidas una vez al año. Deben sumar 100.'}</div>`;
  h+=`<div class="gvy-row"><span class="gvy-lab">Seguridad (Militar)</span><b>${fmt(p.seg)}</b></div>`;
  h+=`<div class="gvy-row"><span class="gvy-lab">Administración (Civil)</span><b>${fmt(p.adm)}</b></div>`;
  h+=`<div class="gvy-row"><span class="gvy-lab">Servicios</span><b>${fmt(p.srv)}</b></div>`;
  if(p.criLoc!=null)h+=`<div class="gvy-row"><span class="gvy-lab">Riesgo de crisis local (efecto Seguridad ${p.termSeg>=0?'+':''}${p.termSeg.toFixed(1)})</span><b>${Math.round(p.criLoc)}%</b></div>`;
  h+=`<div class="gvy-src">Partidas por defecto: Seguridad = gasto militar ÷ gasto público del país (Banco Mundial); Administración y Servicios, a partes iguales del resto (supuesto). El efecto de Administración sobre la fuga se aplica al año siguiente, con tope del 5 %.</div>`;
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
  pan.civ.innerHTML=civHTML(id);
  pan.mil.innerHTML=milHTML(id);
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
  '.gvy{margin:0 0 10px;padding:8px 10px;border-radius:10px;background:rgba(14,22,30,.6);border:1px solid rgba(10,132,255,.18);color:#f2ead6;font:500 12px/1.35 system-ui,-apple-system,sans-serif}'+
  '.gvy-tit{font-weight:700;color:#0a84ff;margin:4px 0 2px}.gvy-row{display:flex;justify-content:space-between;gap:8px;margin:2px 0}.gvy-row b{font-variant-numeric:tabular-nums;text-align:right}'+
  '.gvy-src{margin-top:4px;font-size:10.5px;opacity:.6}'+
  '.gvt{display:flex;gap:4px;margin:0 0 8px}.gvt button{flex:1;padding:6px 4px;border-radius:8px;border:1px solid rgba(10,132,255,.22);background:rgba(14,22,30,.6);color:#f2ead6;font:600 12px system-ui,-apple-system,sans-serif}'+
  '.gvt button.on{background:rgba(10,132,255,.22);border-color:#0a84ff;color:#0a84ff}'+
  '.gvy-vacio{opacity:.75;font-style:italic}';
  document.head.appendChild(st);}
/* Interruptor en Ajustes */
{const _ssY=showSettings;showSettings=function(){_ssY();const b=$('sheetIn');if(!b)return;const x=document.createElement('button');x.className='item';
  x.innerHTML=`<span><div class="t">Gobernador y presupuesto en la ficha: ${CFG.gobY?'visibles':'ocultos'}</div><div class="s">Nombre y rasgo del gobernador, presupuesto de la provincia y lo que se lleva la corrupción.</div></span>`;
  x.onclick=()=>{CFG.gobY=CFG.gobY?0:1;saveCfg();showSettings();};
  const h3=b.querySelector('h3');if(h3)h3.after(x);};}

/* Guardar las partidas que eligió el gobernador (una vez por año) */
function gvySetPartidas(nid,id){const n=G.nations[nid];if(!n)return;
  const q=k=>document.querySelector('#sheetIn #'+k)||document.getElementById(k);
  const v=['gvySeg','gvyAdm','gvySrv'].map(k=>parseFloat(/** @type {HTMLElement} *//** @type {HTMLInputElement} */((q(k))).value));
  const msg=q('gvyMsg');
  if(v.some(x=>!isFinite(x)||x<0)){if(msg)msg.textContent='Los valores deben ser números de 0 a 100.';return;}
  const sum=v[0]+v[1]+v[2];if(Math.abs(sum-100)>.5){if(msg)msg.textContent='Las partidas suman '+Math.round(sum)+' y deben sumar 100.';return;}
  if(n._part&&n._part[id]&&n._part[id].year===G.year){if(msg)msg.textContent='Ya ajustaste las partidas este año.';return;}
  n._part=n._part||{};n._part[id]={seg:v[0]/100,adm:v[1]/100,srv:v[2]/100,year:G.year};
  BY_C={};BY_T=0;
  try{toast('✅','Partidas guardadas para este año.');}catch(e){}
  if(typeof renderSel==='function')renderSel();
}
{const st=document.createElement('style');st.textContent='.gvy-form{display:flex;gap:6px;align-items:center;margin:6px 0}.gvy-form input{width:58px;padding:5px;border-radius:6px;border:1px solid rgba(10,132,255,.3);background:#0e161e;color:#f2ead6}.gvy-form button{flex:1;padding:6px;border-radius:8px;border:1px solid #0a84ff;background:rgba(10,132,255,.18);color:#0a84ff;font:600 12px system-ui,sans-serif}.gvy-form button:disabled{opacity:.5}';document.head.appendChild(st);}
