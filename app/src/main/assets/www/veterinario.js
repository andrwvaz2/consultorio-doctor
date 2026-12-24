// Oficio Veterinario: datos e ilustraciones (mismo estilo que dibujos.js). Se carga después de dibujos.js y antes de app.js.
const TAN='#e0a96d',FUR='#c98a4b';
const paw=(x,y,s)=>`<g fill="${TAN}" stroke="${INK}" stroke-width="3"><circle cx="${x-7*s}" cy="${y-5*s}" r="${3.6*s}"/><circle cx="${x}" cy="${y-9*s}" r="${3.6*s}"/><circle cx="${x+7*s}" cy="${y-5*s}" r="${3.6*s}"/><ellipse cx="${x}" cy="${y+3*s}" rx="${8*s}" ry="${6.5*s}"/></g>`;
Object.assign(ICONOS,{
// mascotas
m_perro:P('M22 28C8 28 6 58 18 68C25 62 27 44 29 34Z',FUR)+P('M78 28C92 28 94 58 82 68C75 62 73 44 71 34Z',FUR)+U('<path d="M24 40C24 22 36 16 50 16S76 22 76 40V58C76 76 64 88 50 88S24 76 24 58Z"/>',SKIN)+P('M36 62C36 52 64 52 64 62C64 75 56 82 50 82S36 75 36 62Z',WHITE)+P('M43 57C43 52 57 52 57 57C57 62 53 65 50 65S43 62 43 57Z',INK)+C(38,44,3.6,INK)+C(62,44,3.6,INK)+L('M50 65V70',3.5)+L('M43 72C46 77 54 77 57 72',3.5)+P('M47 75C47 83 53 83 53 75',PINK),
m_gato:U('<path d="M20 34L28 12L44 24C48 23 52 23 56 24L72 12L80 34C86 44 86 56 80 66C73 82 62 88 50 88S27 82 20 66C14 56 14 44 20 34Z"/>',TAN)+P('M26 32L30 21L38 27Z',PINK)+P('M74 32L70 21L62 27Z',PINK)+L('M45 26V34M55 26V34',4)+`<ellipse cx="37" cy="50" rx="4.5" ry="6" fill="${INK}"/><ellipse cx="63" cy="50" rx="4.5" ry="6" fill="${INK}"/>`+P('M45 62L55 62L50 68Z',PINK)+L('M50 68V72M44 76C47 79 50 76 50 72C50 76 53 79 56 76',3.5)+L('M8 56L28 60M8 68L28 66M92 56L72 60M92 68L72 66',3),
m_conejo:U('<ellipse cx="35" cy="26" rx="11" ry="25"/><ellipse cx="65" cy="26" rx="11" ry="25"/>',WHITE)+`<ellipse cx="35" cy="28" rx="4.5" ry="17" fill="${PINK}" stroke="none"/><ellipse cx="65" cy="28" rx="4.5" ry="17" fill="${PINK}" stroke="none"/>`+U('<ellipse cx="50" cy="66" rx="31" ry="24"/>',WHITE)+C(38,62,3.6,INK)+C(62,62,3.6,INK)+P('M45 68L55 68L50 74Z',PINK)+L('M50 74V78M43 80C46 83 50 80 50 78C50 80 54 83 57 80',3.5)+P('M46 81H54V89H46Z',WHITE)+L('M10 70L26 72M90 70L74 72',3),
m_tortuga:P('M10 66H90V74H10Z',SAGE)+U('<path d="M14 66C14 42 30 26 50 26S86 42 86 66Z"/>',SAGE)+L('M50 28V66M30 38L37 66M70 38L63 66M18 54H82',3.5)+U('<circle cx="86" cy="56" r="11"/>',SAGE)+C(89,53,2.6,INK)+L('M84 61C87 63 91 62 92 60',3)+P('M20 70H36V84H20Z',SAGE)+P('M64 70H80V84H64Z',SAGE)+L('M10 70L4 76',5),
m_pajaro:L('M44 28C42 18 50 14 52 4',4)+U('<ellipse cx="48" cy="56" rx="30" ry="28"/>',SKY)+P('M30 62C30 76 44 82 54 80C62 76 66 66 62 58C52 54 38 54 30 62Z',WHITE)+P('M24 54C16 52 12 62 14 72C22 70 28 64 28 58Z',GRAPE)+P('M76 48L94 56L76 64Z',SUN)+C(62,46,4.2,INK)+C(63.4,44.6,1.5,WHITE)+L('M38 84V92M54 84V92M32 92H44M48 92H60',3.5),
// síntomas de mascota
vpatita:U(`<circle cx="24" cy="46" r="9"/><circle cx="40" cy="30" r="9"/><circle cx="60" cy="30" r="9"/><circle cx="76" cy="46" r="9"/><path d="M50 50C34 50 22 66 28 78C33 88 44 84 50 84S67 88 72 78C78 66 66 50 50 50Z"/>`,TAN)+P('M40 66H60V74H40Z',WHITE)+L('M44 70H56',3)+L('M88 10V24M81 17H95',4),
vcomer:U('<path d="M10 54H90C90 76 74 88 50 88S10 76 10 54Z"/>',SKY)+C(32,48,7,FUR)+C(48,42,7,FUR)+C(64,48,7,FUR)+C(40,54,6,FUR)+C(56,53,6,FUR)+L('M26 70C34 76 44 78 54 76',3.5)+L('M80 24L90 14M86 36L98 34',3.5),
vtriste:U('<path d="M16 40C16 22 32 14 50 14S84 22 84 40V58C84 78 68 88 50 88S16 78 16 58Z"/>',SKIN)+L('M28 40L42 46M72 40L58 46',4)+C(36,56,3.6,INK)+C(64,56,3.6,INK)+L('M38 76C44 68 56 68 62 76',4)+P('M30 62C26 70 26 74 30 74C34 74 34 70 30 62Z',SKY),
vbano:U('<path d="M8 48H92V58C92 76 80 86 66 86H34C20 86 8 76 8 58Z"/>',SKY)+C(28,30,8,WHITE)+C(48,22,11,WHITE)+C(70,32,7,WHITE)+C(84,18,5,WHITE)+L('M22 86V94M78 86V94',5)+L('M16 60C30 66 70 66 84 60',3),
vgeneral:U('<rect x="20" y="14" width="60" height="76" rx="8"/>',WHITE)+P('M38 8H62V22H38Z',SUN)+L('M32 42H68M32 54H58',3.5)+`<path d="M32 72L43 82L68 60" fill="none" stroke="${SAGE}" stroke-width="8" stroke-linecap="round" stroke-linejoin="round"/>`,
// revisión
vcorazon:U('<path d="M50 88C20 66 10 48 10 32C10 18 21 10 32 10C41 10 47 15 50 22C53 15 59 10 68 10C79 10 90 18 90 32C90 48 80 66 50 88Z"/>',RED)+L('M24 30C24 24 28 21 33 21',3.5)+L('M88 52L96 52M86 64L94 68',3.5),
vpeso:U('<rect x="8" y="42" width="84" height="46" rx="12"/>',SKY)+P('M28 42C28 20 72 20 72 42Z',WHITE)+L('M50 42L58 28',4)+L('M36 36L38 32M50 30V26M64 36L62 32',3)+L('M22 72H78',4),
});
ICONOS.vtos=ICONOS.tos;ICONOS.vtemperatura=ICONOS.fiebre;ICONOS.vorejas=ICONOS.oido;ICONOS.vdientes=ICONOS.diente;
Object.assign(ICONOS_T,{
cobijita:U('<path d="M8 28C28 20 72 36 92 26V74C72 84 28 68 8 78Z"/>',GRAPE)+L('M8 44C28 36 72 52 92 42M8 60C28 52 72 68 92 58',3.5)+L('M92 34L98 36M92 50L98 52M92 66L98 68',3.5),
paseo:`<path d="M14 10C14 40 36 40 38 66" fill="none" stroke="${INK}" stroke-width="10" stroke-linecap="round"/><path d="M14 10C14 40 36 40 38 66" fill="none" stroke="${RED}" stroke-width="5" stroke-linecap="round"/>`+U('<rect x="28" y="62" width="22" height="12" rx="6"/>',SUN)+paw(66,40,1.1)+paw(78,74,1.1),
comida:U('<path d="M24 24H76L84 90H16Z"/>',SUN)+L('M24 24C34 12 66 12 76 24',4)+P('M30 46H70V72H30Z',WHITE)+paw(50,62,.8)+L('M36 36H64',3.5),
abrazos:U('<path d="M50 80C26 62 16 48 16 34C16 22 26 14 36 14C44 14 48 18 50 24C52 18 56 14 64 14C74 14 84 22 84 34C84 48 74 62 50 80Z"/>',PINK)+`<path d="M6 66C22 84 40 90 50 90C60 90 78 84 94 66" fill="none" stroke="${INK}" stroke-width="12" stroke-linecap="round"/><path d="M6 66C22 84 40 90 50 90C60 90 78 84 94 66" fill="none" stroke="${SKIN}" stroke-width="6" stroke-linecap="round"/>`+L('M44 38C44 32 50 30 50 36',3.5)
});
Object.assign(ICONOS_T,{
bano:ICONOS.vbano,
cepillo:U('<ellipse cx="42" cy="38" rx="28" ry="22"/><rect x="34" y="56" width="16" height="34" rx="8"/>',SKY)+C(30,32,3.4,WHITE)+C(42,28,3.4,WHITE)+C(54,32,3.4,WHITE)+C(34,44,3.4,WHITE)+C(48,44,3.4,WHITE)+L('M78 24C86 30 70 40 80 48C88 54 76 62 84 70',4),
dientes:`<g transform="rotate(-35 50 50)"><rect x="8" y="42" width="74" height="16" rx="8" fill="${INK}" stroke="${INK}" stroke-width="8"/><rect x="8" y="42" width="74" height="16" rx="8" fill="${GRAPE}" stroke="none"/><rect x="62" y="30" width="26" height="14" rx="4" fill="${WHITE}" stroke="${INK}" stroke-width="4"/><path d="M68 30V22M75 30V22M82 30V22" stroke="${INK}" stroke-width="3.5"/></g>`+C(22,24,8,WHITE)+C(34,12,5,WHITE)+C(12,40,5,WHITE),
unitas:paw(40,56,1.6).replace('stroke-width="3"','stroke-width="3.6"')+U('<rect x="62" y="12" width="14" height="54" rx="6" transform="rotate(20 69 39)"/>',SUN)+L('M66 22L72 20M68 34L74 32M71 46L77 44',3)+L('M12 18L18 24M10 30L18 30',3.5),
venda:U(`<circle cx="22" cy="46" r="9"/><circle cx="38" cy="30" r="9"/><circle cx="58" cy="30" r="9"/><circle cx="76" cy="46" r="9"/><path d="M50 50C34 50 22 66 28 78C33 88 44 84 50 84S67 88 72 78C78 66 66 50 50 50Z"/>`,TAN)+`<g transform="rotate(-12 50 66)"><rect x="18" y="58" width="64" height="22" rx="6" fill="${WHITE}" stroke="${INK}" stroke-width="4.5"/><path d="M34 58V80M50 58V80M66 58V80" stroke="${INK}" stroke-width="3"/></g>`,
compresa:U('<rect x="12" y="34" width="76" height="44" rx="10"/>',SKY)+L('M24 48C32 42 40 54 48 48S64 44 76 50',3.5)+L('M24 62C32 56 40 68 48 62S64 58 76 64',3.5)+P('M50 0C44 8 41 12 41 16C41 21 45 24 50 24S59 21 59 16C59 12 56 8 50 0Z',SKY)+L('M82 14L90 22M90 14L82 22',3.5),
gotas:P('M6 66C24 42 76 42 94 66C76 92 24 92 6 66Z',WHITE)+C(50,67,16,SKY)+C(50,67,7,INK)+C(55,62,3,WHITE)+P('M50 2C43 12 40 17 40 23C40 29 44 32 50 32S60 29 60 23C60 17 57 12 50 2Z',SKY),
orejitas:ICONOS.oido+U('<circle cx="22" cy="26" r="13"/>',WHITE)+L('M16 22C18 18 24 18 26 22',3)+L('M6 44L14 40M4 56H14',3.5),
calcomania:U('<circle cx="50" cy="44" r="34"/>',SUN)+P('M50 18L57 35L76 37L62 49L66 68L50 58L34 68L38 49L24 37L43 35Z',RED)+P('M34 74L26 96L38 90L44 98L50 76Z',SKY)+P('M66 74L74 96L62 90L56 98L50 76Z',GRAPE)+L('M86 14L94 8M90 28L98 28',3.5),
descanso:ICONOS_T.reposo,
});
// ---- datos ----
const MASCOTAS=[['perro','Perro','m_perro'],['gato','Gato','m_gato'],['conejo','Conejo','m_conejo'],['tortuga','Tortuga','m_tortuga'],['pajaro','Pájaro','m_pajaro']];
const mascotaIcono=e=>(MASCOTAS.find(m=>m[0]===e)||MASCOTAS[0])[2];
const VET_SINT=[['vpatita','Le duele la patita','Patita: reposo y una vendita de colores'],['vcomer','No quiere comer','No quiere comer: poquito de comida rica y agüita fresca'],
['vtos','Tiene tos','Tos: mucha calma y aire fresco'],['vtriste','Está triste','Tristeza: mimos, juegos suaves y compañía'],
['vbano','Necesita baño','Baño: agüita tibia, espuma y toalla suavecita'],['vgeneral','Revisión general','Revisión general: ¡todo en orden, a seguir cuidándolo!']];
const VET_REV=[['vcorazon','Corazón'],['vtemperatura','Temperatura'],['vorejas','Orejas'],['vdientes','Dientes'],['vpeso','Peso']];
const VET_PARTES=[['cabeza','Cabecita'],['pecho','Pecho'],['brazo','Patita de adelante'],['pierna','Patita de atrás']];
const vetTratDef=()=>[['bano','Baño con burbujas','Baño con burbujas: agüita tibia y mucha espuma'],['cepillo','Cepillar pelo','Cepillar el pelo: despacito y con cariño'],
['dientes','Cepillar dientes','Cepillar los dientes: espuma suave y sonrisa brillante'],['unitas','Cortar uñitas','Cortar uñitas: con mucho cuidado y un premio al final'],
['venda','Vendar patita','Vendar la patita: una vendita de colores'],['curita','Curita','Curita: una con dibujitos'],
['compresa','Compresa fresquita','Compresa fresquita: un ratito para sentirse mejor'],['gotas','Gotas para ojitos','Gotitas para los ojitos: suavecito y sin miedo'],
['orejitas','Limpiar orejitas','Limpiar orejitas: con una toallita suave'],['calcomania','Vacuna de valiente','Vacuna de valiente: una calcomanía por ser tan valiente'],
['comida','Comida especial','Comida especial: un platito de su favorita'],['agua','Agua fresca','Agua fresca: un platito siempre limpio'],
['descanso','Cobijita y descanso','Cobijita y descanso: calentito en su camita'],['paseo','Paseo tranquilo','Paseo tranquilo: despacito y sin prisa'],
['abrazos','Muchos abrazos','Muchos abrazos: todos los que haga falta']].map(([id,nombre,linea])=>({id,nombre,linea}));
const vetDef=()=>({nombre:'Veterinario Leo',lema:'Cuidamos con muchos mimos',
  mascotas:[['m0','Max','perro',1],['m1','Luna','gato',2],['m2','Copo','conejo',4],['m3','Tuga','tortuga',3],['m4','Pío','pajaro',0]].map(([id,nombre,especie,color])=>({id,nombre,especie,color})),
  tratamientos:vetTratDef()});
// peso de juguete por especie (solo es parte del juego)
const VET_PESO={perro:'12.0 kg',gato:'4.0 kg',conejo:'2.0 kg',tortuga:'1.0 kg',pajaro:'90 g'};
