/* ===== v2.6n (parte 2b-ii) — fase 6: agencias de comercio (solo IA) =====
   Cada país con al menos 2 importaciones internacionales tiene una agencia de comercio que reduce las probabilidades
   de retraso y pérdida de sus importaciones, entre 10 % y 25 % según su fuerza (fija por partida: h21 sobre el país).
   No la maneja el jugador. Sin pantalla nueva. Si el módulo no se carga (quita=v24f), el factor es 1. */
const LG_AG={min:.10,max:.25,minFlows:2};
function lgAgRoll(){const L=lgEnsure();if(!L)return;const F=lgFlows();const cnt={};
  for(const f of F){if(f.dom)continue;cnt[f.nb]=(cnt[f.nb]||0)+1;}
  L.ag={};for(const k in cnt){if(cnt[k]>=LG_AG.minFlows)L.ag[k]=LG_AG.min+(LG_AG.max-LG_AG.min)*h21('ag|'+k);}}
function lgAgF(f){const L=G&&G.lg;if(!L||!L.ag||f.dom)return 1;const s=L.ag[f.nb];return s!=null?1-s:1;}
