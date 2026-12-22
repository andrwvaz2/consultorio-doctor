// Ilustraciones en un solo estilo: contorno grueso tinta + rellenos planos de la paleta. viewBox 0 0 100 100.
const INK='#3b2f2a',SKIN='#ffd3a8',SAGE='#58b947',RED='#ef5b4b',WHITE='#fffdf6',SKY='#4aa8e0',SUN='#ffc933',GRAPE='#8e5bc0',PINK='#f4908a';
// U: contorno unido de varias formas (se dibujan dos veces: trazo grueso atrás, relleno encima)
const U=(shapes,fill=SKIN)=>`<g fill="${INK}" stroke="${INK}" stroke-width="9" stroke-linejoin="round">${shapes}</g><g fill="${fill}" stroke="none">${shapes}</g>`;
const P=(d,fill=SKIN)=>`<path d="${d}" fill="${fill}"/>`;
const L=(d,w=4)=>`<path d="${d}" fill="none" stroke-width="${w}"/>`;
const C=(x,y,r,fill)=>`<circle cx="${x}" cy="${y}" r="${r}" fill="${fill}"/>`;
const ICONOS={
cabeza:P('M18 52C18 26 34 14 50 14S82 26 82 52C82 74 68 88 50 88S18 74 18 52Z')+P('M17 46C14 22 34 8 52 10C72 12 86 26 83 46C74 34 62 26 50 26S28 34 17 46Z',INK)+C(36,56,3.5,INK)+C(64,56,3.5,INK)+L('M38 72C45 79 55 79 62 72')+P('M12 54C6 54 6 68 14 68M88 54C94 54 94 68 86 68','none')+L('M88 20L96 14M90 32L98 32M84 8L88 0',3.5),
ojo:P('M6 50C24 22 76 22 94 50C76 78 24 78 6 50Z',WHITE)+C(50,50,16,SKY)+C(50,50,7,INK)+C(55,45,3,WHITE)+L('M24 30L18 18M50 22L50 10M76 30L82 18',4),
oido:P('M40 90C26 84 24 68 30 58C20 30 38 10 58 12C80 14 86 40 70 56C62 64 66 78 54 88C50 91 45 92 40 90Z')+L('M42 66C38 44 52 34 60 42C66 50 56 54 54 60',4)+L('M90 30L98 26M92 44L100 44',3.5),
nariz:P('M50 12C48 42 40 54 28 64C20 72 28 86 42 84C47 83 53 83 58 84C72 86 80 72 72 64C60 54 52 42 50 12Z')+P('M36 72C38 68 46 68 46 74C46 80 38 80 36 72Z',INK)+P('M64 72C62 68 54 68 54 74C54 80 62 80 64 72Z',INK)+L('M82 30C88 34 90 40 88 46',3.5),
diente:P('M24 30C26 14 42 16 50 22C58 16 74 14 76 30C78 46 68 52 66 70C65 86 56 88 54 72C53 64 47 64 46 72C44 88 35 86 34 70C32 52 22 46 24 30Z',WHITE)+L('M34 28C36 24 40 24 42 26',3.5),
garganta:P('M12 46C28 22 72 22 88 46C72 82 28 82 12 46Z',INK)+P('M30 36L70 36L66 47L34 47Z',WHITE)+P('M32 68C40 58 60 58 68 68C60 78 40 78 32 68Z',PINK)+P('M50 47C45 47 45 62 50 62C55 62 55 47 50 47Z',PINK),
pancita:P('M24 10L40 10C44 20 56 20 60 10L76 10L86 36C94 62 80 90 50 92C20 90 6 62 14 36Z',PINK)+L('M46 62C48 66 54 66 54 62',4)+L('M18 18L12 26M82 18L88 26',3.5)+P('M36 76C44 82 56 82 64 76','none').replace('fill="none"','fill="none" stroke-width="4"'),
pecho:L('M50 8L50 40',9)+L('M50 8L50 40',2).replace('stroke-width="2"',`stroke-width="2" style="stroke:${SKIN}"`)+P('M44 34C30 30 14 50 14 74C14 88 30 90 40 82C46 76 44 52 44 34Z',PINK)+P('M56 34C70 30 86 50 86 74C86 88 70 90 60 82C54 76 56 52 56 34Z',PINK)+L('M44 44C36 46 30 54 28 64M56 44C64 46 70 54 72 64',3.5),
brazo:U('<rect x="14" y="54" width="68" height="26" rx="13"/><rect x="58" y="14" width="26" height="66" rx="13"/><circle cx="71" cy="20" r="15"/>')+P('M14 54H44V80H14Z',SKY).replace('<path','<path stroke="'+INK+'" stroke-width="4" stroke-linejoin="round"')+L('M64 22H78',3.5),
mano:U('<rect x="24" y="40" width="54" height="46" rx="18"/><rect x="24" y="12" width="12" height="42" rx="6"/><rect x="39" y="6" width="12" height="48" rx="6"/><rect x="54" y="10" width="12" height="44" rx="6"/><rect x="68" y="20" width="11" height="36" rx="5.5"/><rect x="6" y="42" width="30" height="13" rx="6.5" transform="rotate(-38 22 48)"/>'),
pierna:U('<rect x="34" y="6" width="26" height="64" rx="13"/><rect x="34" y="58" width="52" height="28" rx="14"/>')+P('M34 46H60V58H34Z',GRAPE).replace('<path','<path stroke="'+INK+'" stroke-width="4"'),
pie:U('<path d="M36 22C52 14 68 28 66 46C65 62 62 72 58 84C54 96 32 96 30 82C28 66 22 30 36 22Z"/><circle cx="66" cy="24" r="6.5"/><circle cx="56" cy="14" r="7"/><circle cx="43" cy="11" r="7"/><circle cx="31" cy="15" r="6.5"/>'),
fiebre:U('<rect x="40" y="8" width="20" height="64" rx="10"/><circle cx="50" cy="76" r="17"/>',WHITE)+`<rect x="46.5" y="28" width="7" height="48" rx="3.5" fill="${RED}"/><circle cx="50" cy="76" r="10" fill="${RED}"/>`+L('M66 22H76M66 34H72M66 46H76',3.5),
tos:C(42,54,34,SKIN).replace('/>',' stroke="'+INK+'" stroke-width="4"/>')+L('M28 46C32 40 38 40 40 46M48 46C52 40 58 40 60 46',4)+`<ellipse cx="44" cy="70" rx="8" ry="10" fill="${INK}"/>`+C(82,40,7,SKY).replace('/>',' stroke="'+INK+'" stroke-width="3.5"/>')+C(92,56,5,SKY).replace('/>',' stroke="'+INK+'" stroke-width="3.5"/>')+C(84,72,8,SKY).replace('/>',' stroke="'+INK+'" stroke-width="3.5"/>'),
herida:`<g transform="rotate(-40 50 50)">`+U('<rect x="4" y="30" width="92" height="40" rx="20"/>',SUN)+`<rect x="32" y="30" width="36" height="40" fill="${WHITE}" stroke="${INK}" stroke-width="4"/>`+C(44,42,2,INK)+C(56,42,2,INK)+C(44,58,2,INK)+C(56,58,2,INK)+C(50,50,2,INK)+`</g>`,
sueno:P('M60 10C34 14 22 42 32 64C42 86 70 90 88 74C66 74 52 58 56 38C58 26 62 18 60 10Z',SUN)+L('M66 14H82L66 34H82',4)+L('M82 40H94L82 54H94',3.5),
};
// Huesitos: formas CERRADAS (solo M L C Z absolutos) que se pintan en orden con relleno de fondo: sirven para pantalla y PDF.
const _c=(x,y,r)=>{const k=.5523*r;return `M${x+r} ${y}C${x+r} ${y+k} ${x+k} ${y+r} ${x} ${y+r}C${x-k} ${y+r} ${x-r} ${y+k} ${x-r} ${y}C${x-r} ${y-k} ${x-k} ${y-r} ${x} ${y-r}C${x+k} ${y-r} ${x+r} ${y-k} ${x+r} ${y}Z`};
const _hueso=(x1,y1,x2,y2,w,k)=>{ // eje + dos nudillos en cada punta
  const dx=x2-x1,dy=y2-y1,l=Math.hypot(dx,dy),nx=-dy/l*w/2,ny=dx/l*w/2,f=n=>+n.toFixed(1);
  const e=k*.62,ox=-dy/l*e,oy=dx/l*e;
  return [`M${f(x1+nx)} ${f(y1+ny)}L${f(x2+nx)} ${f(y2+ny)}L${f(x2-nx)} ${f(y2-ny)}L${f(x1-nx)} ${f(y1-ny)}Z`,
    _c(f(x1+ox),f(y1+oy),k),_c(f(x1-ox),f(y1-oy),k),_c(f(x2+ox),f(y2+oy),k),_c(f(x2-ox),f(y2-oy),k)];};
const H=(...a)=>_hueso(...a);
const _rib=(s,y)=>`M50 ${y}C${50+s*22} ${y-8} ${50+s*44} ${y+2} ${50+s*38} ${y+26}C${50+s*36} ${y+10} ${50+s*22} ${y+3} 50 ${y+9}Z`;
const _vert=y=>`M44 ${y}L56 ${y}L56 ${y+7}L44 ${y+7}Z`;
const HUESOS={
cabeza:['M50 8C78 8 90 28 86 50C85 58 80 62 76 66L76 76L24 76L24 66C20 62 15 58 14 50C10 28 22 8 50 8Z',_c(35,46,11),_c(65,46,11),'M50 54L43 68L57 68Z','M26 78L74 78L74 90L26 90Z','M38 78L38 90','M50 78L50 90','M62 78L62 90'].map(d=>d),
pecho:[_rib(-1,26),_rib(1,26),_rib(-1,38),_rib(1,38),_rib(-1,50),_rib(1,50),_rib(-1,62),_rib(1,62),'M45 20L55 20L55 74L45 74Z',..._hueso(48,18,22,26,6,4),..._hueso(52,18,78,26,6,4)],
brazo:[..._hueso(50,10,50,46,13,7),..._hueso(41,56,40,88,8,5),..._hueso(60,56,62,88,8,5)],
mano:[..._hueso(40,80,40,62,15,0.1),..._hueso(30,60,24,36,8,4.5),..._hueso(24,32,22,16,6,4),..._hueso(42,58,40,26,8,4.5),..._hueso(40,22,40,8,6,4),..._hueso(56,58,58,28,8,4.5),..._hueso(58,24,59,12,6,4),..._hueso(68,60,74,38,7,4),..._hueso(75,34,78,22,5.5,3.5),..._hueso(24,70,10,52,8,4.5),..._hueso(8,48,4,38,6,4)],
pierna:[..._hueso(50,10,50,44,14,8),_c(50,52,7),..._hueso(44,60,44,88,9,5),..._hueso(60,62,60,86,5,3.5)],
pie:[..._hueso(40,86,40,72,18,0.1),..._hueso(60,86,60,72,12,0.1),..._hueso(26,66,22,40,8,4.5),..._hueso(38,64,36,34,8,4.5),..._hueso(50,64,50,32,8,4.5),..._hueso(62,66,64,38,8,4.5),..._hueso(74,68,80,46,8,4.5),..._hueso(22,36,20,24,6,4),..._hueso(36,30,36,16,6,4),..._hueso(50,28,50,12,6,4),..._hueso(64,34,66,20,6,4),..._hueso(80,42,84,30,6,4)],
};
const PARTES_RX=[['cabeza','Cabeza'],['pecho','Pecho'],['brazo','Brazo'],['mano','Mano'],['pierna','Pierna'],['pie','Pie']];
const svgIcono=k=>`<svg viewBox="0 0 100 100" style="filter:url(#crayon)" stroke-width="4.5" stroke="${INK}" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${ICONOS[k]}</svg>`;
const svgHuesos=(ds,fondo='#101418',trazo='#faf3e3',w=2.2)=>`<svg viewBox="0 0 100 100" style="filter:url(#crayon)" aria-hidden="true">${ds.map(d=>`<path d="${d}" fill="${fondo}" stroke="${trazo}" stroke-width="${w}" stroke-linejoin="round"/>`).join('')}</svg>`;

// Tratamientos (misma técnica que ICONOS)
const ICONOS_T={
paleta:U('<rect x="44" y="60" width="12" height="34" rx="5"/><path d="M26 54V30C26 16 36 8 50 8S74 16 74 30V54C74 60 70 64 64 64H36C30 64 26 60 26 54Z"/>',SKY)+P('M58 12C70 14 72 26 70 40',WHITE).replace('fill="#fffdf6"','fill="none" stroke="#fffdf6"')+C(40,36,5,WHITE)+P('M44 62V92',SUN).replace('fill="#ffc933"','fill="none"'),
pastilla:U('<rect x="10" y="32" width="80" height="36" rx="18" transform="rotate(-30 50 50)"/>',WHITE)+`<g transform="rotate(-30 50 50)"><path d="M50 32H28C18 32 10 40 10 50S18 68 28 68H50Z" fill="${RED}" stroke="${INK}" stroke-width="4.5"/><path d="M50 32V68" stroke="${INK}"/><path d="M24 42L34 42" stroke="${WHITE}" stroke-width="4"/></g>`+L('M80 14L84 6M88 22L96 20M74 8L72 0',3.5),
juguito:U('<path d="M24 28H76L70 90H30Z"/>',WHITE)+P('M27 44H73L69 88H31Z',SUN)+C(46,66,6,WHITE)+`<path d="M58 28L66 6H86" fill="none" stroke="${RED}" stroke-width="7"/>`+`<path d="M58 28L66 6H86" fill="none" stroke="${INK}" stroke-width="2.5"/>`+L('M24 28H76',5),
sopita:U('<path d="M10 50H90C90 74 74 88 50 88S10 74 10 50Z"/>',RED)+P('M16 54H84',INK).replace('fill="#3b2f2a"','fill="none"')+C(36,62,4,SUN)+C(56,70,4,WHITE)+C(66,60,3,SUN)+L('M34 36C28 28 40 24 34 14M54 36C48 28 60 24 54 14M74 36C68 28 80 24 74 14',4),
sueter:U('<path d="M34 12L10 28L6 62L24 66L26 88H74L76 66L94 62L90 28L66 12C62 22 38 22 34 12Z"/>',GRAPE)+L('M34 12C38 22 62 22 66 12',4)+L('M26 78H74',4)+P('M44 40L56 40L50 54Z',SUN)+L('M10 52L24 54M90 52L76 54',3),
jarabe:U('<rect x="30" y="38" width="38" height="52" rx="8"/><rect x="39" y="18" width="20" height="22" rx="3"/>',PINK)+P('M33 56H65V82C65 86 62 87 60 87H38C35 87 33 86 33 82Z',WHITE)+P('M37 12H61V22H37Z',SKY)+L('M43 68H57M43 76H54',3.5)+`<path d="M82 90C78 84 84 76 90 70" fill="none" stroke="${INK}" stroke-width="9" stroke-linecap="round"/><ellipse cx="92" cy="64" rx="7" ry="9" fill="${SUN}" stroke="${INK}" stroke-width="4"/>`,
curita:U('<rect x="8" y="34" width="84" height="32" rx="16" transform="rotate(-35 50 50)"/>',SKIN)+`<g transform="rotate(-35 50 50)"><rect x="36" y="34" width="28" height="32" fill="${WHITE}" stroke="${INK}" stroke-width="4"/><circle cx="44" cy="43" r="2.2" fill="${INK}"/><circle cx="56" cy="43" r="2.2" fill="${INK}"/><circle cx="50" cy="50" r="2.2" fill="${INK}"/><circle cx="44" cy="57" r="2.2" fill="${INK}"/><circle cx="56" cy="57" r="2.2" fill="${INK}"/></g>`,
reposo:U('<rect x="6" y="52" width="88" height="26" rx="6"/><rect x="6" y="36" width="10" height="52" rx="3"/>',SKY)+P('M18 52C18 40 24 36 32 36S46 40 46 52Z',WHITE)+P('M52 52V78H92V56C92 52 88 52 86 52Z',SUN)+C(60,40,10,SKIN)+L('M58 38L62 38M55 44H65',3)+L('M72 18H84L72 30H86M88 6H96L88 14H98',3.5),
agua:U('<path d="M22 26H78L72 90H28Z"/>',WHITE)+P('M26 46H74L70 88H30Z',SKY)+L('M34 56C40 52 46 60 52 56S64 56 68 58',3.5)+L('M22 26H78',5)+P('M50 0C44 8 40 12 40 16C40 21 44 24 50 24S60 21 60 16C60 12 56 8 50 0Z',SKY),
besito:U('<path d="M8 52C20 34 36 32 50 42C64 32 80 34 92 52C80 74 62 80 50 80C38 80 20 74 8 52Z"/>',RED)+L('M12 54C30 58 70 58 88 54',4)+P('M50 44C42 38 38 46 50 54C62 46 58 38 50 44Z',PINK)+P('M72 8C66 0 56 8 72 22C88 8 78 0 72 8Z',PINK)+L('M90 8L96 4',3),
generico:U('<path d="M50 90C20 68 10 50 10 34C10 20 21 12 32 12C41 12 47 17 50 24C53 17 59 12 68 12C79 12 90 20 90 34C90 50 80 68 50 90Z"/>',PINK)+P('M50 36L55 46L66 47L58 55L60 66L50 60L40 66L42 55L34 47L45 46Z',SUN)
};
const svgTrat=k=>`<svg viewBox="0 0 100 100" style="filter:url(#crayon)" stroke-width="4.5" stroke="${INK}" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${ICONOS_T[k]||ICONOS_T.generico}</svg>`;
