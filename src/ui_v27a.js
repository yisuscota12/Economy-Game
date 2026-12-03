/* ----- v2.7a: Secretaría de seguridad pública y fuerzas del orden en la pestaña Militar de la ficha. Datos en SEC_V27A (ui_v27a_seg_datos.js). ----- */
function secHTML(id){const x=G.regions&&G.regions[id];const nid=x&&x.o!=null?x.o:null;if(!nid)return '';
  const d=(typeof SEC_V27A!=='undefined'&&SEC_V27A[nid])||null;const lista=d?d.fuerzas:SEC_GENERICO;
  const sec=d?d.sec:'Secretaría de seguridad pública (nombre pendiente de verificar)';
  let h=`<div class="gvy"><div class="gvy-tit">Seguridad pública</div><div class="gvy-row"><span class="gvy-lab">Secretaría</span><b>${sec}</b></div>`;
  lista.forEach(([rol,nom,ok])=>{h+=`<div class="gvy-row"><span class="gvy-lab">${rol}</span><b>${nom}${ok?'':' <i>(pendiente)</i>'}</b></div>`;});
  if(nid!=='USA'&&typeof HOM_V27A!=='undefined'){const hm=HOM_V27A[nid]||{};h+=`<div class="gvy"><div class="gvy-tit">Homólogos de agencias federales de EE. UU.</div>`+HOM_AGENCIAS.map(([k,fn])=>{const e=hm[k];return `<div class="gvy-row"><span class="gvy-lab">${fn}</span><b>${e?e[0]:'<i>sin homólogo asignado</i>'}${e&&!e[1]?' <i>(criterio funcional)</i>':''}</b></div>`;}).join('')+`<div class="gvy-src">Homólogo = fuerza que cumple la misma función. Donde dice «criterio funcional», es nuestra asignación y falta verificarla en una fuente oficial.</div></div>`;}
  h+=`<div class="gvy-src">${d?'Fuente: '+'<a href="'+d.fuente+'" target="_blank" rel="noopener">documento oficial</a>.':'Sin fuente verificada para este país: nombres genéricos.'} Las fuerzas marcadas «pendiente» aún no tienen nombre verificado.</div></div>`;
  return h;}
{const _milV27=milHTML;milHTML=function(id){return _milV27(id)+secHTML(id);};}
