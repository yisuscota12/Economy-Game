/* ===== v2.6n — fase 6, parte 2a (motor): eventos de envíos =====
   Cada mes, por modo de transporte (mar y aéreo), una probabilidad pequeña de un evento que dura 1–2 meses
   (mar: huelga portuaria; aéreo: cierre del espacio aéreo) en un país de los que tienen envíos de ese modo.
   Mientras dura, los dados de retraso y pérdida de sus envíos se multiplican (×2.2 mar, ×2.0 aéreo).
   Azar determinista (h21, sembrado por el mes y el modo): no usa Math.random, así que una partida cargada se repite.
   Si el módulo no se carga (prueba con quita=v24d), lgMonth usa el factor 1. Textos de noticia en español (pendientes de traducción). */
const LG_DIS={mar:{nm:'huelga portuaria',f:1.5,p:.03,dur:[1,2]},aer:{nm:'cierre del espacio aéreo',f:1.4,p:.02,dur:[1,1]}};
function lgDisRoll(t){const L=lgEnsure();if(!L)return;L.dis=(L.dis||[]).filter(d=>d.until>=t);
  const F=lgFlows();
  for(const m of ['mar','aer']){const D=LG_DIS[m];if(L.dis.some(d=>d.m===m))continue;
    if(!(h21('dis|'+t+'|'+m)<D.p))continue;
    const nats=[...new Set(F.filter(f=>f.m===m).flatMap(f=>[f.na,f.nb]))].sort();
    if(!nats.length)continue;
    const nat=nats[Math.floor(h21('dis2|'+t+'|'+m)*nats.length)];
    const dur=D.dur[0]+Math.floor(h21('dis3|'+t+'|'+m)*(D.dur[1]-D.dur[0]+1));
    L.dis.push({m,nat,until:t+dur-1,t0:t});
    try{const n=(typeof nat==='string'&&G.nations[nat])?G.nations[nat].name:nat;mkNews(`${D.nm[0].toUpperCase()+D.nm.slice(1)} en ${n}: los envíos ${m==='mar'?'marítimos':'aéreos'} se retrasan y se pierden más de lo normal durante ${dur} mes${dur>1?'es':''}.`);}catch(e){}
  }
}
function lgDisF(f){const L=G&&G.lg;if(!L||!L.dis||!L.dis.length)return 1;let k=1;
  for(const d of L.dis)if(d.m===f.m&&(f.na===d.nat||f.nb===d.nat))k*=LG_DIS[d.m].f;return k;}
