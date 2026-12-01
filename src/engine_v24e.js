/* ===== v2.6n (parte 2b-i) — fase 6: aduanas y aranceles =====
   Arancel de importación por grupo de ingreso del país (aproximado, redondeado, no es un dato oficial por país):
   alto ingreso 3 %, ingreso medio alto 6 %, ingreso medio bajo 8 %, bajo ingreso 9 %.
   Entra en el costo de los insumos importados de cada empresa (`lgImpFreight`, en `engine_v24a.js`), junto con el flete.
   Sin azar: es una tabla fija. Si el módulo no se carga (quita=v24e), lgArancel no existe y el costo queda como antes. */
const LG_ARA={'High income':.03,'Upper middle income':.06,'Lower middle income':.08,'Low income':.09};
function lgArancel(nid){const n=(typeof N0!=='undefined'&&N0[nid])||{};return LG_ARA[n.inc]!=null?LG_ARA[n.inc]:.05;}
// arancel para la interfaz (0 si el módulo no se carga)
function lgAr(nid){return typeof lgArancel==='function'?lgArancel(nid):0;}
