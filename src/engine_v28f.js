/* ===== v2.8f: hábitos que modifican el daño de las enfermedades (solo Realista) =====
   Seis hábitos, cada uno de 0 a 100 (100 = lo mejor). 50 es neutro: no cambia el daño.
   Cada enfermedad depende de los hábitos que le corresponden (V28F_DEP). */
const V28F_HAB=[
  ['sue','Sueño','😴'],['act','Actividad física','🏃'],['ali','Alimentación','🥗'],
  ['alc','Alcohol (moderación)','🍷'],['tab','Tabaco (no fumar)','🚭'],['est','Manejo del estrés','🧘']];
const V28F_DEP={
  nervioso:['sue','est'], circulatorio:['act','ali','tab'], respiratorio:['act','tab'],
  endocrino:['ali','act'], muscular:['act'], renal:['alc','ali'], digestivo:['ali','alc'], inmune:['sue','est'], esqueletico:['act']};
function v28fHab(p){p.hab=p.hab||{sue:50,act:50,ali:50,alc:50,tab:50,est:50};return p.hab;}
// Factor del daño según los hábitos del sistema: 50 = 1.0; 100 = 0.3 (mínimo, con piso); 0 = 1.6
function v28fFactor(sys,p){
  const keys=V28F_DEP[sys];if(!keys||!keys.length)return 1;
  const h=v28fHab(p);const avg=keys.reduce((a,k)=>a+(h[k]??50),0)/keys.length;
  // Beneficio (por encima de 50) más fuerte que el castigo (por debajo de 50): cuidarse debe notarse.
  const k=avg>50?1.0:0.6;
  return Math.max(0.3,1+(50-avg)/50*k);
}
function v28fSet(p,k,v){const h=v28fHab(p);h[k]=clamp(Math.round(v),0,100);}
