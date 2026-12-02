/* ===== v2.6n (parte 2b-iv) — rutas que traza el jugador (motor) =====
   El jugador traza una ruta entre dos provincias con la infraestructura de su modo:
   - Marítima: costa en las dos y un puerto en cada una (BLD.puerto).
   - Aérea: un aeropuerto en cada una (aeLvl > 0).
   - Terrestre: provincias vecinas, con carretera (BLD.carr) en cada una.
   Costo: 5,000 USD al trazarla y 300 USD al mes por ruta.
   Dueño y límite por dueño: cada empresa tiene 2 rutas base (sin agencia); la agencia de transporte tiene 2 + 1 por nivel.
   Efecto: los envíos de ese modo entre las dos naciones de la ruta tienen 5 % menos de retraso y pérdida por ruta
   (máx. 15 %); el flete de los insumos importados de las naciones con rutas baja 2 % por ruta (máx. 10 %).
   Sin azar. Si el módulo no se carga, no hay rutas ni efecto. */
const RUT_P={open:5000,mon:300,base:2,perAg:1,bonus:.05,cap:.15,freight:.02,fcap:.10};
const RUT_M={mar:'marítima',aer:'aérea',ter:'terrestre'};
function rutList(){return (P&&P.rut)||[];}
function rutOwn(own){return rutList().filter(r=>r.own===own);}
function rutMaxOf(own){return own==='ag'?RUT_P.base+(P&&P.ag?P.ag.lvl:0)*RUT_P.perAg:RUT_P.base;}
function rutMax(){return rutMaxOf('ag');}
function rutRule(a,b,m,own){
  own=own||'ag';
  if(!P||!P.alive)return {ok:false,why:'No hay partida activa.'};
  if(!RG[a]||!RG[b]||a===b)return {ok:false,why:'Elige dos provincias distintas.'};
  if(!RUT_M[m])return {ok:false,why:'Modo no válido.'};
  if(m==='ter'){if(!RG[a].adj.includes(b))return {ok:false,why:'Por tierra solo se unen provincias vecinas.'};
    if(!bl(a,'carr')||!bl(b,'carr'))return {ok:false,why:'Hace falta una carretera en cada provincia.'};}
  if(m==='mar'){if(!RG[a].co||!RG[b].co)return {ok:false,why:'Las dos provincias deben tener costa.'};
    if(!bl(a,'puerto')||!bl(b,'puerto'))return {ok:false,why:'Hace falta un puerto en cada provincia.'};}
  if(m==='aer'){if(!(aeLvl(a)>0)||!(aeLvl(b)>0))return {ok:false,why:'Hace falta un aeropuerto en cada provincia.'};}
  if(rutList().some(r=>r.m===m&&((r.a===a&&r.b===b)||(r.a===b&&r.b===a))))return {ok:false,why:'Ya existe esa ruta.'};
  if(rutOwn(own).length>=rutMaxOf(own))return {ok:false,why:own==='ag'?`La agencia ya tiene el máximo de rutas (${rutMaxOf('ag')}). Sube su nivel.`:`Tu empresa ya tiene el máximo de rutas (${rutMaxOf(own)}).`};
  if(P.dinero<RUT_P.open)return {ok:false,why:'No te alcanza el dinero para trazarla.'};
  return {ok:true,why:''};}
function rutCreate(a,b,m,own){own=own||'ag';const v=rutRule(a,b,m,own);if(!v.ok)return v.why;P.dinero-=RUT_P.open;
  if(!P.rut)P.rut=[];P.rut.push({id:a+'>'+b+'|'+m,a,b,m,own});return `Trazaste una ruta ${RUT_M[m]} entre ${RG[a].nm} y ${RG[b].nm}.`;}
function rutRemove(id){if(!P.rut)return;P.rut=P.rut.filter(r=>r.id!==id);}
// ruta que une las naciones de un envío del mismo modo
function rutF(f){const L=rutList();if(!L.length||f.dom)return 1;let k=0;
  for(const r of L){if(r.m!==f.m)continue;const na=G.regions[r.a].o,nb=G.regions[r.b].o;if((na===f.na&&nb===f.nb)||(na===f.nb&&nb===f.na))k++;}
  return 1-Math.min(RUT_P.cap,RUT_P.bonus*k);}
// rutas que tocan una nación (para el flete de sus importaciones)
function rutBizRed(nid){let k=0;for(const r of rutList()){if(G.regions[r.a].o===nid||G.regions[r.b].o===nid)k++;}return 1-Math.min(RUT_P.fcap,RUT_P.freight*k);}
// cada mes: mantenimiento de las rutas
function rutMonth(){if(!P||!P.alive||!rutList().length)return;P.dinero-=RUT_P.mon*rutList().length;}
