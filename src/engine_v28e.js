/* ===== v2.8e: enfermedades que afectan la partida (solo Realista) =====
   Cada año (dentro de simWorld, que solo se llama una vez por año) se aplica el daño a P.s.salud,
   que es el mismo canal que usa el resto del juego. El tratamiento cuesta un monto anual y reduce el daño.
   La aparición es determinista: depende del año, la edad y la enfermedad (h21), no de Math.random. */
V28E_ON=true;
function v28eCat(id){return V28E_CAT.find(c=>c.id===id);}
function v28eYear(p){
  if(!V28E_ON||!p||!p.alive||!isReal())return;
  p.dz=p.dz||[];
  for(const d of p.dz){
    const c=v28eCat(d.id);if(!c)continue;
    const act=d.tr&&!(d.wait>0);
    const dmg=c.dmg*(1+Math.max(0,p.age-40)*0.01)*(act?(1-c.red):1)*(typeof v28fFactor==='function'?v28fFactor(c.sys,p):1)*(p.partner?0.9:1);
    p.s.salud-=dmg;
    if(d.tr){
      if(d.wait>0){v28fSet(p,'est',v28fHab(p).est-5);d.wait--;} // la espera en la atención pública estresa
      const cost=c.cost*U(p)*(d.inst==='pub'?0.5:1);
      if(p.dinero>=cost){p.dinero-=cost;}
      else{d.tr=false;log(`No puedes pagar el tratamiento de ${c.n.toLowerCase()}: sin tratamiento.`,'bad');}
    }
  }
  for(const c of V28E_CAT){
    if(p.age<c.age0||p.dz.some(x=>x.id===c.id))continue;
    const pr=c.p*(1+Math.max(0,p.age-40)*0.02);
    if(h21(`dz|${G.year}|${p.age}|${c.id}`)<pr){
      p.dz.push({id:c.id,y:G.year,tr:false});
      log(`Te diagnostican ${c.n.toLowerCase()}.`,'bad');
    }
  }
}
{const _v28eSW=simWorld;simWorld=function(){const r=_v28eSW.apply(this,arguments);try{v28eYear(P);}catch(e){console.warn('v28e',e);}return r;};}
