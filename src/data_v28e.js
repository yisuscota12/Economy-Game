/* ===== v2.8e: catálogo de enfermedades (solo Realista) =====
   dmg: puntos de salud que se pierden al año sin tratar (crece con la edad).
   p: probabilidad anual base de aparecer, a partir de age0.
   cost: costo anual del tratamiento, como fracción del salario medio.
   red: fracción del daño que el tratamiento evita.
   Contenido educativo, no consejo médico. Pendiente: revisión por un profesional de la salud. */
const V28E_CAT=[
  {id:'diab',n:'Diabetes tipo 2',sys:'endocrino',dmg:2,p:.004,age0:35,cost:.25,red:.7},
  {id:'hta',n:'Hipertensión',sys:'circulatorio',dmg:1.5,p:.008,age0:30,cost:.15,red:.6},
  {id:'asma',n:'Asma',sys:'respiratorio',dmg:1,p:.01,age0:5,cost:.1,red:.7},
  {id:'epoc',n:'EPOC',sys:'respiratorio',dmg:2.5,p:.004,age0:45,cost:.3,red:.5},
  {id:'cardio',n:'Cardiopatía isquémica',sys:'circulatorio',dmg:2.5,p:.003,age0:50,cost:.4,red:.5},
  {id:'ictus',n:'Ictus',sys:'nervioso',dmg:5,p:.0015,age0:55,cost:.5,red:.4},
  {id:'dep',n:'Depresión',sys:'nervioso',dmg:1.2,p:.006,age0:18,cost:.25,red:.6},
  {id:'ans',n:'Ansiedad',sys:'nervioso',dmg:.7,p:.008,age0:15,cost:.15,red:.6},
  {id:'migr',n:'Migraña',sys:'nervioso',dmg:.5,p:.01,age0:12,cost:.1,red:.5},
  {id:'insom',n:'Insomnio',sys:'nervioso',dmg:.6,p:.01,age0:15,cost:.1,red:.6}
];
