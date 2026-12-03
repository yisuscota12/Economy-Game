/* ----- v2.7a: Secretaría de seguridad pública y fuerzas del orden en la pestaña Militar de la ficha. Datos en SEC_V27A (ui_v27a_seg_datos.js). ----- */
function secHTML(id){const x=G.regions&&G.regions[id];const nid=x&&x.o!=null?x.o:null;if(!nid)return '';
  const d=(typeof SEC_V27A!=='undefined'&&SEC_V27A[nid])||null;const lista=d?d.fuerzas:SEC_GENERICO;
  const sec=d?d.sec:'Secretaría de seguridad pública (nombre pendiente de verificar)';
  let h=`<div class="gvy"><div class="gvy-tit">Seguridad pública</div><div class="gvy-row"><span class="gvy-lab">Secretaría</span><b>${sec}</b></div>`;
  lista.forEach(([rol,nom,ok])=>{h+=`<div class="gvy-row"><span class="gvy-lab">${rol}</span><b>${nom}${ok?'':' <i>(pendiente)</i>'}</b></div>`;});
  h+=`<div class="gvy-src">${d?'Fuente: '+'<a href="'+d.fuente+'" target="_blank" rel="noopener">documento oficial</a>.':'Sin fuente verificada para este país: nombres genéricos.'} Las fuerzas marcadas «pendiente» aún no tienen nombre verificado.</div></div>`;
  return h;}
{const _milV27=milHTML;milHTML=function(id){return _milV27(id)+secHTML(id);};}
