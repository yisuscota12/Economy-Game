/* ===== v2.8w: inmersión: diario del año, voces de la familia, cartas, pausa antes de decidir,
   memoria de provincias, estación del año, ambiente sonoro y epitafio ===== */
function v28wS(){if(!G)return null;G.v28w=G.v28w||{diary:[],visits:{},pending:0};const w=G.v28w;w.diary=w.diary||[];w.visits=w.visits||{};return w;}
const V28W_SEASONS=[['❄️','invierno',500],['🌱','primavera',900],['☀️','verano',1400],['🍂','otoño',700]];
// Países cuyo territorio está mayormente al sur del ecuador (códigos del juego). Sus estaciones van al revés.
const V28W_SOUTH=new Set(['ARG','AUS','BOL','BRA','BWA','CHL','MDG','MOZ','NAM','NZL','PER','PRY','URY','ZAF','ZMB','ZWE','AGO','PNG']);
// Estación según la latitud y el clima de la provincia (TERR, de terreno). Tropical: lluvias / seca.
const V28W_TROP=[['🌧️','temporada de lluvias',700],['☀️','temporada seca',1400]];
function v28wSeason(rid){const d=(G&&G.mk&&G.mk.doy)||0;const i=Math.min(3,Math.floor(d/91.25));
  const r=rid||(P&&P.r);const t=TRN(r);const lat=t[3]||0;
  if(!t[3]&&!t[0]&&!t[1]&&!t[2]){const nid=P&&natOf(P)?natOf(P).id:'';return V28W_SEASONS[V28W_SOUTH.has(nid)?(i+2)%4:i];}
  if(Math.abs(lat)<=23.5){const wet=(d>=120&&d<=300)!==(lat<0);return V28W_TROP[wet?0:1];}
  return V28W_SEASONS[lat<0?(i+2)%4:i];}
const _v28wSig=s=>(s>=0?'+':'−')+fmt(Math.abs(s));

/* 1) Diario del año + 2) voces + 3) cartas: al cambiar de año */
function v28wYear(p,y,snap){
  const w=v28wS();if(!w)return;
  const ev=p.log.filter(l=>l.y===y&&l.c!=='age'&&l.t).map(l=>l.t).slice(0,4);
  const dd=Math.round(p.dinero-snap.d),df=Math.round(p.s.felicidad-snap.f);
  // voces de la familia: una por año, como mucho
  let voice=null;
  if(p.partner){voice=df<0?`${p.partner.name} nota que estás distante.`:`${p.partner.name} te prepara algo para la cena.`;}
  const kids=(p.children||[]).filter(c=>c.age>=12&&c.age<22);
  if(kids.length&&(!voice||y%2===0)){const c=kids[y%kids.length];voice=`${c.name}: ${df<0?'¿Estás bien? Casi no te vemos.':'Quiero contarte algo de la escuela.'}`;}
  // cartas: la regla más urgente manda; máximo una por año
  let letter=null;
  if(p.late>0&&p.debts.some(d=>d.type==='Hipoteca'))letter=['🏦',`El banco te escribe: tienes ${p.late} año(s) de atraso en pagos.`];
  else if(p.age>=18&&!p.job&&y%3===0)letter=['✉️','Un viejo amigo te escribe: «Hay trabajo en la fábrica de la ciudad».'];
  else if(p.dinero>=6*U(p)&&y%4===0)letter=['✉️','Tu hermana te escribe: «Cuéntame en qué vas a invertir ese dinero».'];
  const line=ev[0]||'Un año sin grandes sobresaltos.';
  w.diary.push({y,age:p.age,dd,df,ev,voice,letter:letter?letter[1]:null,line});
  if(w.diary.length>150)w.diary.splice(0,w.diary.length-150);
  if(voice)try{toast('💬',voice);}catch(e){}
  if(letter)try{toast(letter[0],letter[1]);}catch(e){}
  // el diario se abre solo si hubo algo que contar y la pantalla está libre
  if(ev.length)w.pending=1;
}
const _v28wAge=ageUp;
ageUp=function(){
  const p=P;if(!p||!p.alive||p.event)return _v28wAge();
  const y0=G.year,snap={d:p.dinero,f:p.s.felicidad};
  const r=_v28wAge();
  if(G.year!==y0)try{v28wYear(p,G.year-1,snap);}catch(e){console.warn('v28w año',e);}
  return r;
};
function v28wFree(){return !P.event&&!sheetIsOpen()&&!$('modal').classList.contains('on');}
function showDiary(){
  const w=v28wS();if(!w)return;w.pending=0;
  const list=w.diary.slice(-40).reverse();
  const items=list.length?list.map(e=>`<div class="v28wd"><div class="v28wdh" style="display:flex;justify-content:space-between;gap:10px;flex-wrap:wrap"><b>${e.y} · ${e.age} años</b><span>${_v28wSig(e.dd)} dinero · ${_v28wSig(e.df)} felicidad</span></div>`
    +`<p>${e.ev.length?e.ev.join(' · '):'Un año sin grandes sobresaltos.'}</p>`
    +(e.voice?`<p class="v28wq">💬 ${e.voice}</p>`:'')+(e.letter?`<p class="v28wq">✉️ ${e.letter}</p>`:'')+`</div>`).join(''):'<div class="hint">Tu diario aparecerá al cumplir el primer año.</div>';
  openSheet(`<h3>Diario de tu vida</h3>`+items);
}
{const _v28wRender=render;render=function(...a){const r=_v28wRender(...a);try{const w=v28wS();if(w&&w.pending&&v28wFree())setTimeout(()=>{if(v28wFree())showDiary();},900);const py=$('pYear');if(py&&G&&G.mk)py.textContent=`${G.year} · ${v28wSeason()[0]} ${v28wSeason()[1]}`;v28wAmbUpdate();}catch(e){}return r;};}

/* 4) Pausa antes de decidir (compras grandes): «Pensándolo…» antes de mostrar el resumen */
{const _v28wM=v28uModal;v28uModal=function(title,rows,go){showModal(`<div class="v28uBox"><p class="src" style="margin:22px 0;text-align:center">Pensándolo…</p></div>`);setTimeout(()=>_v28wM(title,rows,go),380);};}

/* 5) Memoria de provincias: al abrir una provincia recuerda la última visita */
{const _v28wPA=provActionsHTML;provActionsHTML=function(rid){const h=_v28wPA(rid);const w=v28wS();if(!w||!P)return h;
  const v=w.visits[rid];let memo='';
  if(v&&v.y!==G.year)memo=`<div class="hint">Última visita en ${v.y}: ${v.t}</div>`;
  else if(v&&v.pY)memo=`<div class="hint">Última visita en ${v.pY}: ${v.pT}</div>`;
  if(!v||v.y!==G.year){const last=P.log.slice().reverse().find(l=>l.c!=='age'&&l.t);w.visits[rid]={y:G.year,t:last?last.t:'nada especial',pY:v?v.y:null,pT:v?v.t:null};}
  return memo+h;};}

/* 8) Epitafio al morir: se añade al resumen de fin de vida */
{const _v28wDD=showDeath;showDeath=function(){_v28wDD();try{const w=v28wS(),m=$('modal');if(!w||!m||!w.diary.length)return;
  const best=w.diary.reduce((a,b)=>b.dd>a.dd?b:a,w.diary[0]),last=w.diary[w.diary.length-1];
  const pros=best.dd>0?`Su año más próspero fue ${best.y}, con ${_v28wSig(best.dd)} de dinero.`:'Ningún año le dejó dinero de más.';m.insertAdjacentHTML('afterbegin',`<p class="v28wepi">Vivió ${P.age} años. ${pros} Lo último que anotó en su diario: «${last.line}»</p>`);}catch(e){}};}

/* 6) Sonido de ambiente según la estación (solo con el sonido activado) */
let V28W_AMB=null;
function v28wAmbUpdate(){
  try{
    if(!CFG.snd){if(V28W_AMB){try{V28W_AMB.src.stop();}catch(e){}V28W_AMB=null;}return;}
    const c=ac();if(!c)return;
    if(!V28W_AMB){const buf=c.createBuffer(1,c.sampleRate*2,c.sampleRate),d=buf.getChannelData(0);let last=0;
      for(let i=0;i<d.length;i++){last=(last+(Math.random()*2-1)*0.05)*0.995;d[i]=last*3;}
      const src=c.createBufferSource(),f=c.createBiquadFilter(),g=c.createGain();src.buffer=buf;src.loop=true;f.type='lowpass';g.gain.value=0.035;
      src.connect(f);f.connect(g);g.connect(c.destination);src.start();V28W_AMB={src,f};}
    const cl=TRN(P&&P.r)[1];V28W_AMB.f.frequency.value=cl==='d'?2200:cl==='f'?380:v28wSeason()[2];
  }catch(e){}
}
/* Entrada «Diario de tu vida» en el menú Más */
{const _v28wOSR=openSheetRaw;openSheetRaw=function(h,bind){_v28wOSR(h,B=>{if(bind)bind(B);try{
  if(typeof h==='string'&&h.indexOf('<h3>Más</h3>')>=0&&!B.querySelector('[data-v28wdiary]')){const h3=B.querySelector('h3');
    const btn=document.createElement('button');btn.className='item';btn.dataset.v28wdiary='1';btn.innerHTML='<span><div class="t">📰 Diario de tu vida</div><div class="s">Lo que pasó cada año, con voces y cartas</div></span>';
    btn.onclick=showDiary;if(h3)h3.insertAdjacentElement('afterend',btn);else B.prepend(btn);}}catch(e){}});};}
