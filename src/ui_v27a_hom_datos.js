/* v2.7a (datos): homólogos funcionales de las agencias federales de EE. UU. por país.
   [nombre local, verificado]. verificado: true = aparece en una fuente consultada; false = criterio funcional (pendiente de verificar). */
const HOM_AGENCIAS=[['FBI','Investigación federal (FBI)'],['DEA','Antidrogas (DEA)'],['ATF','Armas y explosivos (ATF)'],['USMS','Captura de prófugos (Marshals)'],['BOP','Prisiones federales (BOP)'],['CBP','Fronteras y aduanas (CBP)'],['ICE','Migración e inmigración (ICE)'],['USSS','Protección de dignatarios (Servicio Secreto)'],['USCG','Guardacostas (Coast Guard)'],['TSA','Seguridad aeroportuaria (TSA)'],['FEMA','Protección civil federal (FEMA)'],['BIA','Policía en tierras indígenas (BIA)'],['USPP','Policía de parques (Park Police)'],['USCP','Policía del Capitolio (Capitol Police)']];
const HOM_V27A={
 MEX:{FBI:['Fiscalía General de la República (FGR)',false],CBP:['Guardia Nacional (fronteras)',false],USCG:['Secretaría de Marina (Armada)',false],FEMA:['Protección Civil',true]},
 IND:{CBP:['Fuerza de Seguridad Fronteriza (BSF)',true],TSA:['CISF (seguridad de instalaciones y aeropuertos)',false],USSS:['NSG (comandos de protección)',false],FEMA:['Defensa civil (pendiente)',false],FBI:['Oficina Central de Investigación (CBI)',false]},
 CHN:{FBI:['Oficina de Seguridad Pública (PSB), investigación',false],CBP:['Policía de fronteras (pendiente)',false],USCG:['Guardacostas (pendiente)',false],FEMA:['Protección civil (pendiente)',false]},
 IDN:{FBI:['Polri (Policía Nacional)',false],FEMA:['BNPB (Agencia Nacional para la Gestión de Desastres)',true],USCG:['Bakamla / Armada (pendiente)',false],CBP:['Polri, Inmigración (pendiente)',false]},
 PAK:{CBP:['Frontier Corps (fronteras)',false],FEMA:['Dirección General de Defensa Civil',true],FBI:['Policía federal (pendiente)',false]},
 BRA:{FBI:['Polícia Federal',true],CBP:['Polícia Federal (fronteras)',false],DEA:['Polícia Federal (antidrogas)',false],USCG:['Marinha do Brasil (pendiente)',false],FEMA:['Defesa Civil',false],BIA:['FUNAI (pendiente)',false]},
 JPN:{FBI:['Agencia Nacional de Policía (NPA)',false],FEMA:['Agencia de Gestión de Incendios y Desastres (FDMA)',false],USCG:['Guardacostas (pendiente)',false]},
 BGD:{FBI:['Policía de Bangladés (investigación)',false],FEMA:['Servicio de Bomberos y Protección Civil',true],CBP:['Border Guard Bangladesh (pendiente)',false]},
 RUS:{FBI:['MVD (investigación)',false],USSS:['Rosgvardia (protección)',false],FEMA:['EMERCOM',true],USCG:['Guardacostas (pendiente)',false]},
 ETH:{FBI:['Policía Federal de Etiopía',false],CBP:['Policía Federal (fronteras, pendiente)',false],FEMA:['Protección civil (pendiente)',false]},
 PHL:{FBI:['Policía Nacional Filipina (PNP)',false],FEMA:['Oficina de Protección contra Incendios (BFP)',false],USCG:['Guardia Costera de Filipinas (PCG)',true]},
 EGY:{FBI:['Policía Nacional de Egipto',false],USSS:['Fuerzas de Seguridad Central (CSF)',false],FEMA:['Defensa Civil',false]},
 COD:{FBI:['Policía Nacional Congoleña (PNC)',false],CBP:['Policía de fronteras (PNC)',false],FEMA:['Protección civil (PNC)',false]},
 VNM:{CBP:['Guardia Fronteriza (verificar)',false],FEMA:['Policía de prevención de incendios',true],FBI:['Policía Popular (investigación)',false]},
 TUR:{USCG:['Comando de Guardacostas',true],FBI:['Dirección General de Seguridad (Policía Nacional)',false],USSS:['Policía Nacional (protección)',false],FEMA:['Protección civil (pendiente)',false]},
 IRN:{FBI:['Comando General de Aplicación de la Ley (FARAJA)',false],FEMA:['Protección civil (pendiente)',false],USCG:['Guardacostas (pendiente)',false]},
 USA:{} ,NGA:{FBI:['Policía de Nigeria (investigación)',false],CBP:['Servicio de Inmigración de Nigeria (NIS)',false],FEMA:['Cuerpo de Seguridad y Defensa Civil (NSCDC)',false]},
 TZA:{FBI:['Policía de Tanzania (investigación)',false],FEMA:['Fuerza de Bomberos y Rescate',false]},
 SDN:{FBI:['Policía de Sudán (investigación)',false],USSS:['Fuerzas de Reserva Central (CRP)',false]},
 KEN:{FBI:['Dirección de Investigaciones Criminales (DCI)',true]},
 ARG:{FBI:['Policía Federal Argentina (investigaciones complejas)',true],DEA:['Policía Federal Argentina (antidrogas)',false],CBP:['Gendarmería Nacional (fronteras)',false],USCG:['Prefectura Naval Argentina',false],TSA:['Policía de Seguridad Aeroportuaria (PSA)',true]},
 CAN:{FBI:['Real Policía Montada de Canadá (RCMP)',true],CBP:['Agencia de Servicios Fronterizos (CBSA)',true],USCG:['Guardia Costera Canadiense',true],FEMA:['Public Safety Canada (coordinación)',false]},
 DEU:{FBI:['Oficina Federal de Investigación Criminal (BKA)',true],CBP:['Policía Federal (Bundespolizei)',true],USCG:['Policía Federal, policía fluvial y marítima (verificar)',false],FEMA:['Oficina Federal de Protección de la Población (BBK)',true],TSA:['Policía Federal (aviación)',false]},
 FRA:{FBI:['Policía Nacional (investigación)',false],CBP:['Policía de fronteras (pendiente)',false],FEMA:['Sécurité civile',true]},
 GBR:{FBI:['Agencia Nacional contra el Crimen (NCA)',true],CBP:['Border Force',true],USCG:['HM Coastguard',true],FEMA:['Civil Contingencies (dependencia pendiente)',false]},
 ITA:{FBI:['Polizia di Stato (investigación)',false],DEA:['Guardia di Finanza (narcotráfico y finanzas)',false],FEMA:['Dipartimento della Protezione Civile',false]}
};
