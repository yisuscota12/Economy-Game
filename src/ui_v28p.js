/* ===== v2.8p — motivo bajo los botones apagados (solo texto de ayuda) =====
   Cuando una acción no está disponible, se explica por qué junto al botón. No cambia ninguna condición. */
function v28pOpHint(canS){
  if(canS.s&&canS.ss&&canS.bc)return '';
  const m=[];
  if(!canS.s)m.push('Vender requiere tener acciones de esta empresa.');
  if(!canS.ss)m.push('El corto necesita una cuenta de margen activa.');
  if(!canS.bc)m.push('Recomprar solo si tienes una posición en corto.');
  return `<div class="hint" style="margin:4px 0 0;font-size:12px">${m.join(' ')}</div>`;
}
