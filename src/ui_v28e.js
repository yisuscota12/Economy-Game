/* ===== v2.8e: tratamiento de enfermedades en la hoja «Tu cuerpo» (solo Realista) ===== */
function v28eToggle(i,inst){
  const d=P.dz[i];if(!d)return;const c=v28eCat(d.id);if(!c)return;
  if(d.tr){d.tr=false;d.wait=0;log(`Dejas el tratamiento de ${c.n.toLowerCase()}.`,'bad');showBody();return;}
  const pub=inst==='pub',cost=c.cost*U(P)*(pub?0.5:1);
  const txt=pub?'Pública: cuesta la mitad, pero el tratamiento empieza en un año (la espera).':'Privada: cuesta completa y empieza de inmediato.';
  v28uModal('Tratamiento',
    v28uRow('Enfermedad',c.n)+v28uRow('Institución',pub?'Pública':'Privada')+v28uRow('Costo por año',fmt(cost))
    +v28uRow('Te queda en efectivo',fmt(P.dinero-cost),P.dinero-cost<0?'tot':'')+v28uRow('Daño evitado',Math.round(c.red*100)+' %')
    +`<div class="hint" style="margin-top:6px">${txt}</div>`,
    ()=>{if(P.dinero<cost){toast('⚠️','No te alcanza para este tratamiento.');return;}d.tr=true;d.inst=pub?'pub':'priv';d.wait=pub?1:0;log(`Empiezas tratamiento de ${c.n.toLowerCase()} (${pub?'pública':'privada'}).`,'good');showBody();});
}
{const _v28eOS=openSheet;openSheet=function(h,bind){_v28eOS(h,b=>{if(bind)bind(b);try{
  if(typeof h==='string'&&h.indexOf('<h3>Tu cuerpo</h3>')>=0&&isReal()&&P.dz&&P.dz.length&&!b.querySelector('[data-v28e]')){
    const sec=document.createElement('div');sec.dataset.v28e='1';sec.style.marginTop='12px';
    sec.innerHTML='<div class="sect">Enfermedades</div>'+P.dz.map((d,i)=>{const c=v28eCat(d.id);if(!c)return'';
      const cost=c.cost*U(P);
      return `<div style="display:flex;justify-content:space-between;align-items:center;gap:8px;padding:8px 0;border-bottom:1px solid rgba(255,255,255,.08)"><div><b>${c.n}</b><div class="hint" style="margin:2px 0 0">${d.tr?((d.inst==='pub'?'Pública':'Privada')+(d.wait>0?' · empieza el próximo año':' · en tratamiento')+' · evita '+Math.round(c.red*100)+' % del daño'):'Sin tratar · empeora cada año'} · ${fmt(d.tr&&d.inst==='pub'?cost*0.5:cost)} al año</div></div>${d.tr?`<button class="btn" data-v28etog="${i}" data-v28einst="">Dejar</button>`:`<button class="btn" data-v28etog="${i}" data-v28einst="pub">Pública · ${fmt(cost*0.5)}</button><button class="btn" data-v28etog="${i}" data-v28einst="priv">Privada · ${fmt(cost)}</button>`}</div>`;}).join('')
      +(P.partner?`<div class="hint" style="margin-top:8px">Tu pareja ayuda en casa: el daño baja 10 %.</div>`:'')+`<div class="hint" style="margin-top:8px">La atención pública estresa mientras esperas. Contenido educativo, no consejo médico.</div>`;
    b.appendChild(sec);
    sec.querySelectorAll('[data-v28etog]').forEach(x=>x.onclick=()=>v28eToggle(+x.dataset.v28etog,x.dataset.v28einst));
  }}catch(e){console.warn('v28e ui',e);}});};}
/* ----- hábitos (v2.8f): solo Realista, dentro de «Tu cuerpo» ----- */
const V28F_TXT={sue:'Dormir bien baja el daño de la depresión, la ansiedad y el insomnio.',act:'Moverse baja el daño cardiovascular, respiratorio y muscular.',ali:'Comer bien baja el daño de la diabetes, la hipertensión y la digestión.',alc:'Tomar con moderación protege el hígado y los riñones.',tab:'No fumar baja el daño del corazón, los pulmones y la circulación.',est:'Manejar el estrés baja el daño nervioso e inmune.'};
function v28fAdjust(k,d){v28fSet(P,k,v28fHab(P)[k]+d);showBody();}
{const _v28fOS=openSheet;openSheet=function(h,bind){_v28fOS(h,b=>{if(bind)bind(b);try{
  if(typeof h==='string'&&h.indexOf('<h3>Tu cuerpo</h3>')>=0&&isReal()&&!b.querySelector('[data-v28fhab]')){
    const hab=v28fHab(P);const sec=document.createElement('div');sec.dataset.v28fhab='1';sec.style.marginTop='12px';
    sec.innerHTML='<div class="sect">Hábitos del año</div>'+V28F_HAB.map(([k,label,icon])=>{const v=hab[k];
      return `<div style="display:flex;align-items:center;gap:8px;padding:6px 0;border-bottom:1px solid rgba(255,255,255,.08)">`
        +`<span style="width:22px">${icon}</span><div style="flex:1"><b>${label}</b> <small style="opacity:.7">${v} / 100</small><div class="hint" style="margin:2px 0 0">${V28F_TXT[k]}</div></div>`
        +`<button class="btn" data-v28fdec="${k}">−</button><button class="btn" data-v28finc="${k}">+</button></div>`;}).join('')
      +`<div class="hint" style="margin-top:8px">Los hábitos no cuestan dinero, pero se notan en la salud con el tiempo. Contenido educativo, no consejo médico.</div>`;
    b.appendChild(sec);
    sec.querySelectorAll('[data-v28fdec]').forEach(x=>x.onclick=()=>v28fAdjust(x.dataset.v28fdec,-10));
    sec.querySelectorAll('[data-v28finc]').forEach(x=>x.onclick=()=>v28fAdjust(x.dataset.v28finc,10));
  }}catch(e){console.warn('v28f ui',e);}});};}
