/* ===== v2.8z: avance rápido: las decisiones tomadas al azar se avisan =====
   El modo por defecto sigue decidiendo solo los eventos menores (es una opción de Ajustes).
   Ahora cada decisión automática deja un aviso con la opción elegida; varias seguidas se agrupan. */
let V28Z_Q=[],V28Z_T=null;
function v28zFlush(){const q=V28Z_Q;V28Z_Q=[];V28Z_T=null;if(!q.length)return;
  try{toast('⏩',q.length===1?`Decidido al azar: ${q[0]}`:`Decidido al azar ${q.length} veces (último: ${q[q.length-1]})`);}catch(e){}}
const _v28zRes=resolveEvent;
resolveEvent=function(i,by){
  let label=null;
  if(by==='Avance rápido'){try{const e=EV.find(x=>x.id===P.event.id);label=e.opts(P)[i].t;}catch(e){}}
  const r=_v28zRes(i,by);
  if(label){V28Z_Q.push(label);clearTimeout(V28Z_T);V28Z_T=setTimeout(v28zFlush,1500);}
  return r;};
