/* ===== v2.6n (parte 2b-iii) — agencia de comercio del jugador (motor, parte 1) =====
   El jugador funda una agencia de comercio en su país (si el país tiene envíos internacionales).
   - Fundar: 60,000 USD. Subir de nivel: 40,000 × nivel actual (máximo nivel 3).
   - Gestiona hasta 3 × nivel de los envíos internacionales más grandes que salen o llegan a su país.
   - Comisión: 5 % del flete (valor × costo de transporte) de la parte del envío que la agencia consigue:
     0.04 % del envío por nivel. Se cobra cada mes (anual/12). Un envío grande da del orden de miles de USD al año.
   - Costo fijo mensual: 1,500 × nivel USD.
   - Reduce 5 % por nivel (máx. 25 %, + reputación) las probabilidades de retraso y pérdida de los envíos que gestiona.
   - Reputación: sube 0.1 al mes (máx. 100) mientras la agencia funciona.
   Sin azar. Si el módulo no se carga (quita=v24g), el factor es 1 y no hay ingreso ni gasto. */
const AG_P={fund:60000,up:40000,fix:1500,fee:.05,share:.0004,capK:3,maxLv:3};
function agCap(){return AG_P.capK*(P.ag?P.ag.lvl:0);}
function agCanOpen(){if(typeof P==='undefined'||!P||!P.alive)return 'no';if(P.ag)return 'ya';if(P.dinero<AG_P.fund)return 'dinero';return 'ok';}
// elige los envíos que gestiona ahora (sin cobrar); el cobro es mensual
function agSetIds(){if(!P.ag)return;const me=natOf(P).id;P.ag.ids=lgFlows().filter(f=>!f.dom&&(f.na===me||f.nb===me)).sort((a,b)=>b.v-a.v).slice(0,agCap()).map(f=>f.id);}
function agOpen(){const k=agCanOpen();if(k!=='ok')return k;P.dinero-=AG_P.fund;P.ag={lvl:1,rep:50,ids:[],ing:0,gas:0};agSetIds();return 'ok';}
function agUp(){if(!P.ag||P.ag.lvl>=AG_P.maxLv)return 'max';const c=AG_P.up*P.ag.lvl;if(P.dinero<c)return 'dinero';P.dinero-=c;P.ag.lvl++;agSetIds();return 'ok';}
// cada mes: elige los envíos gestionados, cobra comisión y paga el costo fijo
function agPlayerMonth(F){if(typeof P==='undefined'||!P||!P.alive||!P.ag)return;const me=natOf(P).id;const A=P.ag;
  const mine=F.filter(f=>!f.dom&&(f.na===me||f.nb===me)).sort((a,b)=>b.v-a.v).slice(0,agCap());
  A.ids=mine.map(f=>f.id);
  const ing=mine.reduce((s,f)=>s+f.v*f.tc0*AG_P.fee*AG_P.share*A.lvl/12,0),gas=AG_P.fix*A.lvl;
  A.ing=ing;A.gas=gas;P.dinero+=ing-gas;A.rep=Math.min(100,(A.rep||50)+.1);}
// factor sobre los dados de retraso y pérdida para un envío gestionado por el jugador
function agPlayerF(f){const A=(typeof P!=='undefined')&&P&&P.ag;if(!A||!A.ids||A.ids.indexOf(f.id)<0)return 1;
  return 1-Math.min(.25,.05*A.lvl+.001*((A.rep||50)-50));}
