/* ----- v2.6z: corrupción por provincia. Las 528 provincias emparejadas con una región de la SCD (CC0, 2022) usan el índice de su región
   (riesgo = 100 − SCI). El resto conserva el dato nacional (WGI). Las ciudades de la provincia heredan el valor. ----- */
if(typeof FICHA_COR!=='undefined'&&typeof FICHA_IDX!=='undefined'){for(const id in SCD_V26Z){const i=FICHA_IDX[id];if(i!==undefined)FICHA_COR[i]=Math.round(100-SCD_V26Z[id][0]);}}
function corFuente(id){const s=SCD_V26Z[id];return s?'regional':'nacional';}
/* Civil y Militar (paso C): datos nacionales del Banco Mundial, iguales para todas las provincias del país */
function nacFila(lab,v,txt){return `<div class="gvy-row"><span class="gvy-lab">${lab}</span><b>${txt}</b></div>`;}
function civHTML(id){const x=G.regions&&G.regions[id];const nid=x&&x.o!=null?x.o:null;const d=nid&&NAC_V26Z[nid];
  if(!d||!d.gasto_pub)return '<div class="gvy gvy-vacio">Civil: sin dato nacional para este país.</div>';
  return '<div class="gvy"><div class="gvy-tit">Administración pública</div>'+
    nacFila('Gasto público (% del PIB)',d.gasto_pub[1],d.gasto_pub[1].toFixed(1)+' % ('+d.gasto_pub[0]+')')+
    '<div class="gvy-src">Dato nacional, igual para todas las provincias del país. Es un indicador del gasto de las administraciones públicas, no el empleo público por provincia (no hay dato abierto).<br>Banco Mundial, GC.XPN.TOTL.GD.ZS (CC BY 4.0 por defecto).</div></div>';}
var milHTML=function(id){const x=G.regions&&G.regions[id];const nid=x&&x.o!=null?x.o:null;const d=nid&&NAC_V26Z[nid];
  if(!d||(!d.pers&&!d.gasto_mil))return '<div class="gvy gvy-vacio">Militar: sin dato nacional para este país.</div>';
  let h='<div class="gvy"><div class="gvy-tit">Fuerzas armadas</div>';
  if(d.pers){const per1000=d.pob?(d.pers[1]/d.pob[1]*1000):null;
    h+=nacFila('Personal militar',d.pers[1],d.pers[1].toLocaleString('es-MX')+' ('+d.pers[0]+')');
    if(per1000!=null)h+=nacFila('Por 1.000 habitantes',per1000,per1000.toFixed(1));}
  if(d.gasto_mil)h+=nacFila('Gasto militar (% del PIB)',d.gasto_mil[1],d.gasto_mil[1].toFixed(2)+' % ('+d.gasto_mil[0]+')');
  h+='<div class="gvy-src">Dato nacional, igual para todas las provincias del país. Banco Mundial (MS.MIL.TOTL.P1 y MS.MIL.XPND.GD.ZS). Licencia de cada indicador pendiente de verificar: su fuente original puede tener condiciones propias.</div></div>';
  return h;};
