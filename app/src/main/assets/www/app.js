const $=s=>document.querySelector(s);
const post0=null;
// ---------- configuración (todo vive en el aparato: localStorage) ----------
const COLORES=[{c:'#ffd6d0',d:'#d9402f',l:'#ef5b4b'},{c:'#fff1b0',d:'#d49b00',l:'#ffc933'},{c:'#cfe9fa',d:'#2a85bd',l:'#4aa8e0'},
  {c:'#d6f0cc',d:'#3f9a30',l:'#58b947'},{c:'#e6d8f5',d:'#6d3fa0',l:'#8e5bc0'},{c:'#ffd9ec',d:'#c2468a',l:'#f06aae'}];
// [clave, etiqueta, línea de receta por defecto]
const SINT=[
['cabeza','Cabeza','Cabeza: una siestita y un besito en la frente'],['ojo','Ojo','Ojo: descansar los ojitos y no ver la tele'],
['oido','Oído','Oído: escuchar música suavecita'],['nariz','Nariz','Nariz: sonarse con muchos pañuelitos'],
['diente','Diente','Diente: cepillarse con espuma de burbujas'],['garganta','Garganta','Garganta: té tibio con miel y cantar bajito'],
['pancita','Pancita','Pancita: sopita caliente y reposo'],['pecho','Pecho','Pecho: respirar profundo como globito'],
['brazo','Brazo','Brazo: una curita mágica y un abrazo suave'],['mano','Mano','Mano: lavarse con jabón y chocar los cinco'],
['pierna','Pierna','Pierna: descansar con los pies en alto'],['pie','Pie','Pie: calcetines calientitos y cosquillas'],
['fiebre','Fiebre','Fiebre: medicina de mentiritas y mucha agua'],['tos','Tos','Tos: jarabe de mentiritas y tapar la boquita'],
['herida','Herida','Herida: curita con dibujitos y valentía'],['sueno','Sueño','Sueño: cobijita, cuento y a roncar']];
const TRAT=[
['paleta','Paleta de hielo','Paleta de hielo: una bien fría y despacito'],['pastilla','Pastilla de mentiritas','Pastilla de mentiritas: una con agüita'],
['juguito','Juguito','Juguito natural: un vasito bien rico'],['sopita','Sopita caliente','Sopita caliente: un platito completo'],
['sueter','Suéter','Suéter: abrigarse bien calientito'],['jarabe','Jarabe','Jarabe de mentiritas: una cucharadita'],
['curita','Curita','Curita: una con dibujitos'],['reposo','Reposo','Reposo: un ratito en la camita'],
['agua','Mucha agua','Mucha agua: un vasito cada rato'],['besito','Besito','Besito: uno de buenas noches']];
const trDef=()=>TRAT.map(([id,nombre,linea])=>({id,nombre,linea}));
const SIEMPRE=['1 abrazo cada hora','dormir temprano'],SIEMPRE_VET=['1 mimo cada hora','agüita fresca siempre'];
const ini=n=>n.trim().split(/\s+/).map(w=>w[0]||'').join('').slice(0,2).toUpperCase();
const PAC_DEF=['Papá','Mamá','Hermana','Abuelo','Abuela','Primo'].map((n,i)=>({id:'p'+i,nombre:n,color:i%6,ini:ini(n)}));
const defaults=()=>({v:1,listo:false,pin:null,nombre:'Doctor Leo',lema:'Curamos con muchos abrazos',cedula:'Cédula: ABRAZOS-1',logo:null,
  pacientes:PAC_DEF.map(p=>({...p})),sintomas:{},tratamientos:trDef(),sonido:true,vet:vetDef()});
const CFGK='consultorio.cfg';
const LS=k=>{try{return JSON.parse(localStorage.getItem(k))}catch{return null}};
// config del oficio Veterinario: una config guardada sin 'vet' (Doctor v1.3/1.4) carga con los valores por defecto
function normVet(v,d){if(!v||typeof v!=='object')return d;
  const m=Array.isArray(v.mascotas)?v.mascotas.filter(p=>p&&typeof p.nombre==='string'&&p.nombre.trim()).slice(0,12).map((p,i)=>({id:typeof p.id==='string'?p.id.slice(0,24):'m'+i,nombre:p.nombre.slice(0,16),especie:MASCOTAS.some(e=>e[0]===p.especie)?p.especie:'perro',color:(p.color|0)%6})):[];
  const t=Array.isArray(v.tratamientos)?v.tratamientos.filter(t=>t&&typeof t.id==='string'&&typeof t.nombre==='string'&&t.nombre.trim()).slice(0,20).map(t=>({id:t.id.slice(0,24),nombre:t.nombre.slice(0,22),linea:typeof t.linea==='string'?t.linea.slice(0,90):''})):null;
  return{nombre:typeof v.nombre==='string'&&v.nombre.trim()?v.nombre.slice(0,24):d.nombre,lema:typeof v.lema==='string'?v.lema.slice(0,48):d.lema,mascotas:m.length?m:d.mascotas,tratamientos:t||d.tratamientos}}
function cargar(){const d=defaults(),c=LS(CFGK);if(!c||c.v!==1)return d;return{...d,...c,vet:normVet(c.vet,d.vet),pacientes:Array.isArray(c.pacientes)&&c.pacientes.length?c.pacientes:d.pacientes,sintomas:c.sintomas&&typeof c.sintomas==='object'?c.sintomas:{},tratamientos:Array.isArray(c.tratamientos)?c.tratamientos.filter(t=>t&&typeof t.id==='string'&&typeof t.nombre==='string'):d.tratamientos}}
let cfg=cargar();
function guardar(){try{localStorage.setItem(CFGK,JSON.stringify(cfg));return true}catch{aviso('No hay espacio para guardar. Prueba con una foto más chica.');return false}}
const linea=k=>(cfg.sintomas[k]||'').trim()||SINT.find(s=>s[0]===k)[2];
const hash=p=>{let h1=0xdeadbeef,h2=0x41c6ce57;for(const ch of 'consultorio:'+p){const c=ch.charCodeAt(0);h1=Math.imul(h1^c,2654435761);h2=Math.imul(h2^c,1597334677)}
  h1=Math.imul(h1^h1>>>16,2246822507)^Math.imul(h2^h2>>>13,3266489909);h2=Math.imul(h2^h2>>>16,2246822507)^Math.imul(h1^h1>>>13,3266489909);return String(4294967296*(2097151&h2)+(h1>>>0))}; // candado de niños, no seguridad fuerte
function aviso(t,ms=3200){const e=document.createElement('div');e.className='toast';e.textContent=t;document.body.append(e);setTimeout(()=>e.remove(),ms)}
let modo='doctor',especie='',edad='',paciente='',pid='',sel=new Set(),selT=new Set(),lineas=[],fecha='',placas=[],firma=[],turno=0;

// ---------- oficio activo: 'doctor' o 'vet' (mismas pantallas, otros datos) ----------
const V=()=>modo==='vet',MASC=()=>V()?cfg.vet.mascotas:cfg.pacientes,TRATS=()=>V()?cfg.vet.tratamientos:cfg.tratamientos;
const limpiaNom=n=>n.replace(/^(veterinari[oa]|vet\.?|doctor|doctora|dr\.?|dra\.?)\s+/i,'').slice(0,14);
const nombreC=(m=modo)=>m==='vet'?cfg.vet.nombre:cfg.nombre,lemaC=(m=modo)=>m==='vet'?cfg.vet.lema:cfg.lema+' · '+cfg.cedula,
  logoC=(m=modo)=>m==='vet'?(cfg.logo||'oficio-veterinario.svg'):logoSrc(),firmaNom=(m=modo)=>(m==='vet'?'Vet. ':/^(dra\.?|doctora)\s/i.test(nombreC(m).trim())?'Dra. ':'Dr. ')+limpiaNom(nombreC(m));
// ---------- navegación ----------
function ir(id){if(id!=='xray'&&id!=='logocam'&&typeof cam!=='undefined')cam.detener();
  document.querySelectorAll('.pantalla').forEach(p=>p.classList.toggle('activa',p.id===id));scrollTo(0,0);
  if(id==='home')aplica();
  if(id==='tratamiento')pintaTrat();
  if(id==='espera'){cabOficio();pintaPacientes()}
  if(id==='revision')pintaRev();
  if(id==='recetas')listarRecetas();
  if(id==='ajustes'){pintaAjustes();pintaAviso()}
  if(id==='acerca'){const v=window.Consultorio&&Consultorio.version?Consultorio.version():'';$('#verTxt').textContent=v?'Versión '+v:'Versión web'}}
document.addEventListener('click',e=>{const b=e.target.closest('[data-ir]');if(b)ir(b.dataset.ir)});
// botón atrás de Android: devuelve true si la app lo manejó
window.atras=()=>{if(!$('#edPac').hidden)return cierraEd(),true;const a=document.querySelector('.pantalla.activa');if(!a||a.id==='home'||a.id==='setup')return false;
  if(a.id==='pin')return $('#pinCancel').click(),true;if(a.id==='recorte')return $('#recCancel').click(),true;if(a.id==='logocam')return $('#lcCancel').click(),true;
  const b=a.querySelector('.atras');if(b){b.click();return true}return false};

// el nombre del consultorio va siempre en un solo color (tinta); cada palabra en una pieza para no partirse a la mitad
function manuscrito(el,txt){el.innerHTML=txt.split(' ').map(w=>'<span class="p">'+w.replace(/&/g,'&amp;').replace(/</g,'&lt;')+'</span>').join(' ')}
const logoSrc=()=>cfg.logo||'logo.png';
function aplica(){pintaMudo()} // el inicio es de «Cuando sea grande»: el nombre del doctor/veterinario solo aparece dentro de cada oficio
function cabOficio(){const v=V();$('#esperaLogo').src=logoC();manuscrito($('#esperaNom'),nombreC());$('#esperaEy').textContent=v?'VETERINARIA':'CONSULTORIO'}
function pintaMudo(){$('#mudo').textContent='Sonido: '+(cfg.sonido===false?'no':'sí')}
$('#mudo').onclick=()=>{cfg.sonido=!(cfg.sonido!==false);guardar();pintaMudo();Snd.ding()};

// ---------- primera vez: nombre + PIN ----------
$('#sNombre').value=cfg.nombre;$('#sLema').value=cfg.lema;
$('#sSig').onclick=()=>{cfg.nombre=$('#sNombre').value.trim().slice(0,24)||'Doctor Leo';cfg.lema=$('#sLema').value.trim().slice(0,48)||defaults().lema;guardar();
  pedirPin('crear','Crea un PIN de 4 números',()=>{cfg.listo=true;guardar();aviso('¡Listo! Los papás entran a Ajustes con el PIN.');ir('home')},()=>ir('setup'))};
let pinModo,pinBuf='',pinPrimero=null,pinOk=null,pinNo=null;
const T=$('#teclado');['1','2','3','4','5','6','7','8','9','⌫','0',''].forEach(k=>{const b=document.createElement('button');b.textContent=k;if(!k)b.style.visibility='hidden';b.onclick=()=>tecla(k);T.append(b)});
function pedirPin(modo,tit,ok,no){pinModo=modo;pinBuf='';pinPrimero=null;pinOk=ok;pinNo=no;$('#pinTit').textContent=tit;$('#pinMsg').textContent='';pintaPuntos();ir('pin')}
function pintaPuntos(){document.querySelectorAll('.puntos i').forEach((p,i)=>p.classList.toggle('on',i<pinBuf.length))}
function tecla(k){if(k==='⌫')pinBuf=pinBuf.slice(0,-1);else if(k&&pinBuf.length<4)pinBuf+=k;pintaPuntos();if(pinBuf.length<4)return;
  const b=pinBuf;pinBuf='';setTimeout(pintaPuntos,150);
  if(pinModo==='entrar'){if(hash(b)===cfg.pin)pinOk();else $('#pinMsg').textContent='PIN equivocado, intenta otra vez'}
  else if(!pinPrimero){pinPrimero=b;$('#pinTit').textContent='Repite el PIN';$('#pinMsg').textContent=''}
  else if(b===pinPrimero){cfg.pin=hash(b);guardar();pinOk()}
  else{pinPrimero=null;$('#pinTit').textContent='Crea un PIN de 4 números';$('#pinMsg').textContent='No coincidieron, empezamos de nuevo'}}
$('#pinCancel').onclick=()=>pinNo?pinNo():ir('home');
$('#irAjustes').onclick=()=>pedirPin('entrar','PIN de papás',()=>ir('ajustes'),()=>ir('home'));

// ---------- sala de espera y consulta ----------
function pintaPacientes(){const c=$('#pacientes');c.innerHTML='';MASC().forEach(p=>{const co=COLORES[p.color%6],b=document.createElement('button');b.className='carta paciente';
  b.style.cssText=`--pc:${co.c};--pd:${co.d};--lc:${co.l}`;const n=document.createElement('span'),l=document.createElement('span');
  if(V()){l.className='mascota';l.innerHTML=svgIcono(mascotaIcono(p.especie))}else{l.className='letra';l.textContent=(p.ini||ini(p.nombre)).slice(0,2)}n.className='nom';n.textContent=p.nombre;b.append(l,n);
  b.onclick=()=>{paciente=p.nombre;especie=p.especie||'';edad='';pid=p.id;sel.clear();selT.clear();placas=[];firma=[];turnoNuevo();if(V())Snd.animal(especie);$('#nomPac').textContent=paciente;$('#nomPac2').textContent=paciente;$('#nomPac3').textContent=paciente;$('#xPac').textContent=paciente.toUpperCase();
    document.querySelectorAll('#grid .carta').forEach(x=>x.classList.remove('sel'));pintaPlacas();ir('sintomas')};c.append(b)})}
function pintaSint(){const g=$('#grid');g.innerHTML='';(V()?VET_SINT:SINT).forEach(([k,l])=>{const b=document.createElement('button');b.className='carta'+(k==='fiebre'?' fiebre':'');b.dataset.k=k;b.innerHTML=svgIcono(k)+l;
  b.onclick=()=>{sel.has(k)?sel.delete(k):sel.add(k);b.classList.toggle('sel',sel.has(k));if(k==='fiebre'&&sel.has(k))termometro()};g.append(b)})}
function turnoNuevo(){const hoy=new Date().toLocaleDateString('en-CA'),t=LS('consultorio.turno')||{};turno=(t.dia===hoy?t.n:0)+1;
  localStorage.setItem('consultorio.turno',JSON.stringify({dia:hoy,n:turno}));$('#nTurno').textContent=turno;if(V())setTimeout(()=>Snd.campana(),650);else Snd.ding()}
function pintaPlacas(){$('#notaPlacas').textContent=placas.length?'Placas de rayos X: '+placas.map(p=>p.parte).join(', '):''}
const figPlaca=p=>`<figure>${p.img?`<img src="${p.img}" alt="">`:svgHuesos(p.d,'#101418','#fffaf0',2.4)}${p.parte}</figure>`;

// ---------- sonidos y animaciones ----------
let ovCerrar=null;
function overlay(icono,texto,cls,ms,stop){ovCerrar&&ovCerrar();const o=$('#overlay');$('#ovIcono').innerHTML=icono;$('#ovIcono').className=cls||'';o.className='overlay on'+(cls==='fiebre'?' fiebre':'');$('#ovTexto').textContent=texto;
  clearTimeout(o._t);const cerrar=()=>{o.classList.remove('on');stop&&stop();clearTimeout(o._t);ovCerrar=null};ovCerrar=cerrar;o.onclick=cerrar;o._t=setTimeout(cerrar,ms);return cerrar}
const CORAZON='<svg viewBox="0 0 100 100" style="filter:url(#crayon)"><path d="M50 88C20 66 10 48 10 32C10 18 21 10 32 10C41 10 47 15 50 22C53 15 59 10 68 10C79 10 90 18 90 32C90 48 80 66 50 88Z" fill="#ef5b4b" stroke="#3b2f2a" stroke-width="5" stroke-linejoin="round"/></svg>';
$('#corazon').onclick=()=>{const stop=Snd.latido(5);overlay(CORAZON,'Escuchando el corazón…','pulso',5200,stop)};
function termometro(normal){let iv;overlay(svgIcono(normal?'vtemperatura':'fiebre'),'36.0 °C',normal?'':'fiebre',3800,()=>clearInterval(iv)); // al cerrar el aviso se para el termómetro (si no, pisaba el texto del siguiente)
  let T=36.0;iv=setInterval(()=>{T=Math.min(38.5,+(T+.1).toFixed(1));$('#ovTexto').textContent=T.toFixed(1)+' °C';if(Math.round(T*10)%5===0)Snd.pip();
    if(T>=38.5){clearInterval(iv);if(normal)$('#ovTexto').textContent='38.5 °C · ¡todo bien!';Snd.pip(880);setTimeout(()=>Snd.pip(1046.5),320)}},120);setTimeout(()=>clearInterval(iv),3800)}
const sinMovimiento=()=>window.matchMedia&&matchMedia('(prefers-reduced-motion: reduce)').matches;
function confeti(){const cv=$('#confeti'),x=cv.getContext('2d');cv.width=innerWidth;cv.height=innerHeight;const col=['#ef5b4b','#ffc933','#4aa8e0','#58b947','#8e5bc0'];
  const P=Array.from({length:70},()=>({x:Math.random()*cv.width,y:-Math.random()*cv.height/2,v:3+Math.random()*5,r:8+Math.random()*10,c:col[Math.random()*5|0]}));
  let t=sinMovimiento()?999:0;(function f(){x.clearRect(0,0,cv.width,cv.height);P.forEach(p=>{p.y+=p.v;x.fillStyle=p.c;x.fillRect(p.x,p.y,p.r,p.r*.6)});if(++t<170)requestAnimationFrame(f);else x.clearRect(0,0,cv.width,cv.height)})();
  const m=document.createElement('div');m.textContent='¡Paciente curado!';m.style.cssText='position:fixed;top:36%;left:0;right:0;text-align:center;font:64px Gochi,cursive;color:#ef5b4b;z-index:10;padding:0 12px;text-shadow:3px 3px 0 #3b2f2a,0 0 14px #fffaf0';
  document.body.append(m);setTimeout(()=>m.remove(),2600)}

// ---------- veterinario: revisión (corazón, temperatura, orejas, dientes, peso) ----------
function pintaRev(){const g=$('#gridRev');g.innerHTML='';VET_REV.forEach(([k,l])=>{const b=document.createElement('button');b.className='carta';b.innerHTML=svgIcono(k)+l;b.onclick=()=>revisar(k);g.append(b)})}
function revisar(k){
  if(k==='vcorazon'){const stop=Snd.latido(5);overlay(CORAZON,'Escuchando el corazón…','pulso',5200,stop)}
  else if(k==='vtemperatura')termometro(true);
  else if(k==='vorejas'){overlay(svgIcono('vorejas'),'Orejitas: limpias','',2600);Snd.pip(880)}
  else if(k==='vdientes'){overlay(svgIcono('vdientes'),'Dientes: ¡blanquitos!','',2600);Snd.pip(988)}
  else{overlay(svgIcono('vpeso'),VET_PESO[especie]||'Peso: ¡perfecto!','',2600);Snd.pip(784)}}
$('#irRevision').onclick=()=>ir('revision');

// ---------- cámara (puente nativo DoctorCam en la app; getUserMedia en navegadores seguros) ----------
const cam={modo:null,raf:0,stream:null,cv:null,img:new Image(),
  dibuja(src,w,h,rot){const cv=cam.cv,x=cv.getContext('2d'),sw=rot%180?h:w,sh=rot%180?w:h,s=Math.max(cv.width/sw,cv.height/sh);
    x.save();x.fillStyle='#000';x.fillRect(0,0,cv.width,cv.height);x.translate(cv.width/2,cv.height/2);x.rotate(rot*Math.PI/180);x.drawImage(src,-w*s/2,-h*s/2,w*s,h*s);x.restore()},
  async iniciar(cv){cam.detener();cam.cv=cv;
    if(!window.DoctorCam&&navigator.mediaDevices&&navigator.mediaDevices.getUserMedia){
      try{const s=cam.stream=await navigator.mediaDevices.getUserMedia({video:{facingMode:{ideal:'environment'}},audio:false});
        const v=document.createElement('video');v.muted=true;v.playsInline=true;v.srcObject=s;await v.play();cam.modo='web';
        const loop=()=>{if(cam.modo!=='web')return;if(v.videoWidth)cam.dibuja(v,v.videoWidth,v.videoHeight,0);cam.raf=requestAnimationFrame(loop)};loop();return 'ok'}
      catch(e){cam.detener();return e&&(e.name==='NotAllowedError'||e.name==='SecurityError')?'denegado':'error'}}
    if(window.DoctorCam){return new Promise(res=>{cam.modo='nativa';const t=setTimeout(()=>res('error'),45000);
        window.camaraEstado=e=>{clearTimeout(t);res(e)};
        window.camaraFrame=(b64,rot)=>{if(cam.modo!=='nativa')return;cam.img.onload=()=>cam.dibuja(cam.img,cam.img.naturalWidth,cam.img.naturalHeight,rot);cam.img.src='data:image/jpeg;base64,'+b64};
        try{DoctorCam.abrir()}catch{res('error')}})}
    return 'error'},
  detener(){if(cam.modo==='nativa'){try{DoctorCam.cerrar()}catch{}}cancelAnimationFrame(cam.raf);if(cam.stream)cam.stream.getTracks().forEach(t=>t.stop());cam.stream=null;cam.modo=null;
    $('#xCam').hidden=true;$('#xTinte').hidden=true},
  foto(){const cv=document.createElement('canvas');cv.width=cv.height=480;const x=cv.getContext('2d');
    x.filter='grayscale(1) contrast(1.25) brightness(.8)';x.drawImage($('#xCam'),0,0);x.filter='none';x.fillStyle='rgba(8,28,48,.5)';x.fillRect(0,0,480,480);
    x.save();x.translate(48,48);x.scale(3.84,3.84);x.strokeStyle='#fffaf0';x.lineWidth=2;x.lineJoin='round';x.fillStyle='rgba(10,13,16,.4)';
    parteRx.d.forEach(d=>{const q=new Path2D(d);x.fill(q);x.stroke(q)});x.restore();
    x.strokeStyle='#ffc933';x.lineWidth=14;x.beginPath();x.roundRect(7,7,466,466,36);x.stroke();return cv.toDataURL('image/jpeg',.75)}};

// ---------- rayos X ----------
let parteRx=null,rxTimer=null,rxStops=[],rxTok=0,rxCam=false;
function pintaPartes(){const g=$('#xPartes');g.innerHTML='';g.classList.toggle('tres',!V());(V()?VET_PARTES:PARTES_RX).forEach(([k,n])=>{const b=document.createElement('button');b.className='carta';b.innerHTML=svgHuesos(HUESOS[k],'#161c22','#fffaf0',2.4)+n;b.onclick=()=>escanear(k,n);g.append(b)})}
$('#irRayos').onclick=()=>{rxReset();ir('xray')};
function rxReset(){rxTok++;clearTimeout(rxTimer);rxStops.forEach(f=>f());rxStops=[];cam.detener();rxCam=false;$('#xNota').textContent='';$('#xElige').hidden=false;$('#xPlaca').hidden=true;$('#scan').classList.remove('va');$('#xHuesos').classList.remove('ver')}
async function escanear(k,n){parteRx={k,parte:n,d:HUESOS[k]};rxReset();const tok=rxTok;$('#xElige').hidden=true;$('#xPlaca').hidden=false;
  $('#xTitulo').textContent=n;$('#xHuesos').innerHTML='';$('#xBotones').hidden=true;$('#veredicto').textContent='Abriendo la cámara…';
  const est=await cam.iniciar($('#xCam'));if(tok!==rxTok){cam.detener();return}
  rxCam=est==='ok';$('#xCam').hidden=!rxCam;$('#xTinte').hidden=!rxCam;
  $('#xNota').textContent=rxCam?'Apunta la tablet a la partecita del cuerpo':est==='denegado'?'No hay permiso para la cámara, ¡pero igual hacemos la placa!':'No pude abrir la cámara, ¡pero igual hacemos la placa!';
  $('#xHuesos').innerHTML=svgHuesos(HUESOS[k],rxCam?'rgba(10,13,16,.4)':'#0a0d10','#fffaf0',1.8);$('#veredicto').textContent='Escaneando…';
  void $('#scan').offsetWidth;$('#scan').classList.add('va');rxStops=[Snd.monitor(4)];Snd.barrido(3);
  rxTimer=setTimeout(()=>{$('#xHuesos').classList.add('ver');$('#veredicto').textContent='Huesitos: bien';$('#xBotones').hidden=false},3200)}
$('#otraParte').onclick=rxReset;
$('#tomarPlaca').onclick=()=>{if(rxCam){try{parteRx.img=cam.foto()}catch{}}const i=placas.findIndex(p=>p.k===parteRx.k);if(i<0)placas.push(parteRx);else placas[i]=parteRx;pintaPlacas();rxReset();ir('sintomas')};

// ---------- tratamientos ----------
function pintaTrat(){const g=$('#gridT');g.innerHTML='';
  if(!TRATS().length){g.innerHTML='<p class="nota">No hay tratamientos. Los papás pueden agregarlos en Ajustes.</p>';return}
  TRATS().forEach(t=>{const b=document.createElement('button');b.className='carta'+(selT.has(t.id)?' sel':'');b.innerHTML=svgTrat(t.id);
    const s=document.createElement('span');s.textContent=t.nombre;b.append(s);b.onclick=()=>{selT.has(t.id)?selT.delete(t.id):selT.add(t.id);b.classList.toggle('sel',selT.has(t.id));Snd.pip()};g.append(b)})}
$('#aTrat').onclick=()=>ir('tratamiento');
// ---------- paciente editable en la receta (no cambia el paciente guardado de la sala de espera) ----------
const edadTxt=e=>{e=(e||'').trim();return !e?'':/^\d+$/.test(e)?(e==='1'?'1 año':e+' años'):e};
const pacLinea=(n,e)=>n+(edadTxt(e)?' · '+edadTxt(e):'');
function pintaPac(){$('#rPac').textContent=paciente;$('#rEdad').textContent=edadTxt(edad)?' · '+edadTxt(edad):''}
$('#rPacBtn').onclick=()=>{$('#edNom').value=paciente;$('#edEdad').value=edad;$('#edPac').hidden=false;setTimeout(()=>$('#edNom').focus(),50)};
const cierraEd=()=>{$('#edPac').hidden=true};
$('#edNo').onclick=cierraEd;
$('#edOk').onclick=()=>{paciente=$('#edNom').value.trim().slice(0,24)||paciente;edad=$('#edEdad').value.trim().slice(0,12);pintaPac();cierraEd()};
['edNom','edEdad'].forEach(i=>$('#'+i).addEventListener('keydown',e=>{if(e.key==='Enter')$('#edOk').click()}));
// ---------- receta + firma ----------
$('#aReceta').onclick=()=>{lineas=[...(V()?VET_SINT:SINT).filter(s=>sel.has(s[0])).map(s=>V()?s[2]:linea(s[0])),...TRATS().filter(t=>selT.has(t.id)).map(t=>(t.linea||'').trim()||t.nombre),...(V()?SIEMPRE_VET:SIEMPRE)];
  fecha=new Date().toLocaleDateString('es-MX',{day:'numeric',month:'long',year:'numeric'});
  manuscrito($('#rNombre'),nombreC());$('#rLema').textContent=lemaC();$('#rLogo').src=logoC();$('#rFirmaNom').textContent=firmaNom();$('#rEy').textContent=V()?'VETERINARIA':'CONSULTORIO';$('#rPacEt').textContent=V()?'Mascota:':'Paciente:';
  pintaPac();$('#rFecha').textContent=fecha;$('#rLineas').innerHTML='';lineas.forEach(l=>{const li=document.createElement('li');li.textContent=l;$('#rLineas').append(li)});
  $('#rPlacas').innerHTML=placas.map(figPlaca).join('');$('#msg').textContent='';ir('receta');pintaFirma()};
const pad=$('#pad'),pc=pad.getContext('2d');let trazo=null;const AZUL='#1f4fa8';
function trazos(c,st,x,y,w,h,lw){c.lineCap='round';c.lineJoin='round';
  [[AZUL,lw,1],['#3f78d6',lw*.4,.6]].forEach(([col,l,al])=>{c.strokeStyle=col;c.lineWidth=l;c.globalAlpha=al;
    st.forEach(s=>{c.beginPath();c.moveTo(x+s[0][0]*w,y+s[0][1]*h);if(s.length===1)c.lineTo(x+s[0][0]*w+.1,y+s[0][1]*h);else s.slice(1).forEach(p=>c.lineTo(x+p[0]*w,y+p[1]*h));c.stroke()})});c.globalAlpha=1}
function pintaFirma(){pc.clearRect(0,0,pad.width,pad.height);trazos(pc,firma,0,0,pad.width,pad.height,9);$('#padBox').classList.toggle('lleno',firma.length>0)}
function pt(e){const r=pad.getBoundingClientRect();return[+((e.clientX-r.left)/r.width).toFixed(4),+((e.clientY-r.top)/r.height).toFixed(4)]}
pad.addEventListener('pointerdown',e=>{e.preventDefault();try{pad.setPointerCapture(e.pointerId)}catch{}trazo=[pt(e)];firma.push(trazo);$('#padBox').classList.remove('pide');$('#msg').textContent='';pintaFirma()});
pad.addEventListener('pointermove',e=>{if(!trazo)return;const p=pt(e),q=trazo[trazo.length-1];if(Math.hypot((p[0]-q[0])*720,(p[1]-q[1])*300)>2&&trazo.length<590){trazo.push(p);pintaFirma()}});
['pointerup','pointercancel','pointerleave'].forEach(t=>pad.addEventListener(t,()=>{trazo=null}));
$('#borrarFirma').onclick=()=>{firma=[];pintaFirma()};
function pideFirma(){const b=$('#padBox');b.classList.remove('pide');void b.offsetWidth;b.classList.add('pide');b.scrollIntoView({block:'center'});$('#msg').textContent='¡Primero firma aquí, doctor!'}
const loadImg=src=>new Promise(r=>{if(!src)return r(null);const i=new Image();i.onload=()=>r(i);i.onerror=()=>r(null);i.src=src});
async function recetaPNG(s={paciente,edad,lineas,placas,fecha,firma,modo}){const {paciente,lineas,placas,fecha,firma}=s,edadS=edadTxt(s.edad),mo=s.modo==='vet'?'vet':'doctor',nomC=nombreC(mo);
  // Si un archivo de fuente falta o tarda (hosting, red), document.fonts.load RECHAZA con NetworkError: no debe tumbar la receta.
  if(document.fonts)await Promise.race([Promise.all(['60px Gochi','34px Patrick'].map(f=>document.fonts.load(f).catch(()=>{}))),new Promise(r=>setTimeout(r,3000))]);
  const logo=mo==='vet'?(cfg.logo&&await loadImg(cfg.logo))||await loadImg('oficio-veterinario.svg'):(await loadImg(logoSrc()))||(cfg.logo?null:await loadImg('logo.svg').then(i=>{if(!i)return null;const c=document.createElement('canvas');c.width=c.height=512;c.getContext('2d').drawImage(i,0,0,512,512);return c})),fotos=await Promise.all(placas.map(p=>loadImg(p.img)));
  const W=900,M=50,cv=document.createElement('canvas'),x=cv.getContext('2d');x.font='36px Patrick,sans-serif';const maxw=W-2*M-70;
  const wrap=t=>{const o=[];let cur='';for(const w of t.split(' ')){const tt=cur?cur+' '+w:w;if(x.measureText(tt).width>maxw&&cur){o.push(cur);cur=w}else cur=tt}o.push(cur);return o};
  const L=lineas.map(wrap),nl=L.reduce((a,l)=>a+l.length,0),filas=Math.ceil(placas.length/5);
  const H=Math.round(560+nl*48+L.length*12+filas*200+(filas?60:0)+260);cv.width=W;cv.height=H;
  x.fillStyle='#fffaf0';x.fillRect(0,0,W,H);x.fillStyle='rgba(59,47,42,.2)';x.beginPath();x.roundRect(30,34,W-50,H-50,28);x.fill();
  x.fillStyle='#fff';x.strokeStyle='#4aa8e0';x.lineWidth=9;x.beginPath();x.roundRect(20,20,W-40,H-40,28);x.fill();x.stroke();
  const cx=M+85,cy=M+95;[[78,'#ffc933',13],[69,'#ef5b4b',10],[61,'#4aa8e0',6]].forEach(([r,c,l])=>{x.strokeStyle=c;x.lineWidth=l;x.beginPath();x.ellipse(cx,cy,r,r*.985,.2,0,7);x.stroke()});
  x.save();x.beginPath();x.arc(cx,cy,56,0,7);x.clip();if(logo){const q=Math.min(logo.width,logo.height);x.drawImage(logo,(logo.width-q)/2,(logo.height-q)/2,q,q,cx-56,cy-56,112,112)}x.restore();
  x.textBaseline='alphabetic';x.textAlign='left';x.fillStyle='#8e5bc0';x.font='24px Patrick,sans-serif';if('letterSpacing' in x)x.letterSpacing='7px';x.fillText(mo==='vet'?'VETERINARIA':'CONSULTORIO',M+195,cy-45);if('letterSpacing' in x)x.letterSpacing='0px';
  let fs=86;const ancho=W-M-(M+195);const medir=()=>{x.font=fs+'px Gochi,cursive';return[...nomC].reduce((a,ch)=>a+x.measureText(ch).width+(ch===' '?10:0),0)};while(fs>40&&medir()>ancho)fs-=4;
  x.font=fs+'px Gochi,cursive';let tx=M+195;for(const ch of nomC){x.fillStyle='#3b2f2a';x.fillText(ch,tx,cy+25);tx+=x.measureText(ch).width+(ch===' '?10:0)}
  x.fillStyle='#6b5a50';x.font='26px Patrick,sans-serif';let sub=lemaC(mo);while(x.measureText(sub).width>ancho&&sub.length>10)sub=sub.slice(0,-2);x.fillText(sub,M+195,cy+68);
  let y=M+215;x.fillStyle='#ef5b4b';x.beginPath();x.roundRect(M,y,W-2*M,8,4);x.fill();
  y+=62;x.fillStyle='#3b2f2a';x.font='38px Patrick,sans-serif';const etq=mo==='vet'?'Mascota:':'Paciente:';x.fillText(etq,M,y);const pw=x.measureText(etq+' ').width;x.fillStyle='#3b2f2a';x.font='34px Patrick,sans-serif';const fechaW=x.measureText(fecha).width;x.fillStyle='#8e5bc0';
  const sufijo=edadS?' · '+edadS:'',libre=W-2*M-pw-fechaW-24;let nf=50;const medN=()=>{x.font=nf+'px Gochi,cursive';const a=x.measureText(paciente).width;x.font=Math.round(nf*.76)+'px Patrick,sans-serif';return a+x.measureText(sufijo).width};
  while(nf>26&&medN()>libre)nf-=2;x.font=nf+'px Gochi,cursive';x.fillText(paciente,M+pw,y+2);
  if(sufijo){const nw=x.measureText(paciente).width;x.fillStyle='#3b2f2a';x.font=Math.round(nf*.76)+'px Patrick,sans-serif';x.fillText(sufijo,M+pw+nw,y+2)}
  x.fillStyle='#3b2f2a';x.font='34px Patrick,sans-serif';x.textAlign='right';x.fillText(fecha,W-M,y);x.textAlign='left';
  y+=130;x.save();x.translate(M+10,y);x.rotate(-.07);x.fillStyle='#ef5b4b';x.font='150px Gochi,cursive';x.fillText('Rx',0,0);x.restore();
  y+=20;x.font='36px Patrick,sans-serif';L.forEach(ls=>{ls.forEach((t,i)=>{y+=48;if(i===0){x.fillStyle='#58b947';x.beginPath();x.arc(M+22,y-12,8,0,7);x.fill()}x.fillStyle='#3b2f2a';x.fillText(t,M+52,y)});y+=12});
  if(placas.length){y+=40;x.fillStyle='#8e5bc0';x.font='42px Gochi,cursive';x.fillText('Rayos X',M,y);y+=20;
    placas.forEach((p,i)=>{const px=M+(i%5)*160,py=y+Math.floor(i/5)*200;x.fillStyle='#101418';x.strokeStyle='#ffc933';x.lineWidth=6;x.beginPath();x.roundRect(px,py,140,140,16);x.fill();x.stroke();
      if(fotos[i]){x.save();x.beginPath();x.roundRect(px+6,py+6,128,128,12);x.clip();x.drawImage(fotos[i],px+6,py+6,128,128);x.restore()}
      else{x.save();x.translate(px+14,py+14);x.scale(1.12,1.12);x.strokeStyle='#fffaf0';x.lineWidth=2.2;x.lineJoin='round';p.d.forEach(d=>{const q=new Path2D(d);x.fillStyle='#101418';x.fill(q);x.stroke(q)});x.restore()}
      x.fillStyle='#3b2f2a';x.font='26px Patrick,sans-serif';x.textAlign='center';x.fillText(p.parte,px+70,py+168);x.textAlign='left'});y+=filas*200}
  y+=30;const fx=W-M-440,fw=420,fh=175;trazos(x,firma,fx,y,fw,fh,8);
  x.strokeStyle='#4aa8e0';x.lineWidth=5;x.beginPath();x.moveTo(fx-10,y+fh+8);x.lineTo(fx+fw+10,y+fh+4);x.stroke();
  x.save();x.translate(W-M-30,y+fh+66);x.rotate(-.05);x.textAlign='right';x.fillStyle='#1f77b0';x.font='64px Gochi,cursive';x.fillText(firmaNom(mo),0,0);x.restore();
  return cv.toDataURL('image/png')}
// Navegadores viejos / integrados (Facebook, etc.) no traen roundRect: sin él la receta ni se dibujaba.
if(window.CanvasRenderingContext2D&&!CanvasRenderingContext2D.prototype.roundRect)CanvasRenderingContext2D.prototype.roundRect=function(x,y,w,h,r){
  r=Math.min(Array.isArray(r)?r[0]||0:r||0,Math.abs(w)/2,Math.abs(h)/2);this.moveTo(x+r,y);this.arcTo(x+w,y,x+w,y+h,r);this.arcTo(x+w,y+h,x,y+h,r);this.arcTo(x,y+h,x,y,r);this.arcTo(x,y,x+w,y,r);this.closePath()};
if(window.CanvasRenderingContext2D&&!CanvasRenderingContext2D.prototype.ellipse)CanvasRenderingContext2D.prototype.ellipse=function(x,y,rx,ry,rot,a0,a1,ccw){
  this.save();this.translate(x,y);this.rotate(rot);this.scale(rx,ry);this.arc(0,0,1,a0,a1,ccw);this.restore()};
const enAppIntegrada=()=>/FBAN|FBAV|FB_IAB|Instagram|MicroMessenger|Snapchat|TikTok|Line\/|Twitter/i.test(navigator.userAgent);
// Última red de seguridad: mostrar el archivo en pantalla para guardarlo a mano (nunca un callejón sin salida)
function modalGuardar(url,nombre,mime,datos){document.querySelector('.modal-guardar')?.remove();
  const m=document.createElement('div');m.className='modal-guardar';const c=document.createElement('div');c.className='caja';
  const t=document.createElement('p');const esImg=mime.startsWith('image/');
  t.textContent=esImg?'Mantén presionada la imagen para guardarla o compartirla':'Copia este texto y guárdalo en un lugar seguro (por ejemplo, en una nota)';c.append(t);
  if(esImg){const i=document.createElement('img');i.src=url;i.alt=nombre;c.append(i)}else{const x=document.createElement('textarea');x.readOnly=true;x.value=datos;x.onfocus=()=>x.select();c.append(x)}
  const b=document.createElement('button');b.className='chip';b.textContent='Cerrar';b.onclick=()=>{m.remove();URL.revokeObjectURL(url)};c.append(b);m.append(c);document.body.append(m)}
// Capas: 1) hoja de compartir con archivo  2) descarga (no en apps integradas, donde falla en silencio)  3) abrir en pestaña nueva  4) modal. Nunca lanza.
async function compartirPNG(dataUrl,nombre,mime='image/png'){const b64=dataUrl.split(',')[1];
  if(window.Consultorio&&Consultorio.compartir){Consultorio.compartir(b64,nombre,mime);return 'nativo'}
  let blob=null,file=null;
  try{blob=new Blob([Uint8Array.from(atob(b64),c=>c.charCodeAt(0))],{type:mime})}catch{}
  try{file=blob&&new File([blob],nombre,{type:mime})}catch{}
  try{if(file&&navigator.share&&navigator.canShare&&navigator.canShare({files:[file]})){await navigator.share({files:[file]});return 'compartido'}}
  catch(e){if(e&&e.name==='AbortError')return 'cancelado'} // cancelar no es un error; cualquier otro fallo sigue a la siguiente capa
  const url=blob?URL.createObjectURL(blob):dataUrl;
  if(!enAppIntegrada()){try{const a=document.createElement('a');a.href=url;a.download=nombre;document.body.append(a);a.click();a.remove();return 'descargado'}catch{}}
  let w=null;try{w=window.open(url,'_blank')}catch{}
  if(w)return 'abierto';
  modalGuardar(url,nombre,mime,mime.startsWith('image/')?'':decodeURIComponent(escape(atob(b64))));return 'manual'}
const slug=t=>t.normalize('NFD').replace(/[\u0300-\u036f]/g,'').replace(/[^a-zA-Z0-9]+/g,'-').replace(/^-|-$/g,'').toLowerCase()||'x';
$('#compartir').onclick=async()=>{if(!firma.length)return pideFirma();$('#msg').textContent='Preparando la receta…';
  try{const png=await recetaPNG();window.__ultimaReceta=png;const r=await compartirPNG(png,`receta-${slug(paciente)}-${new Date().toISOString().slice(0,10)}.png`);$('#msg').textContent={compartido:'¡Receta compartida!',descargado:'Receta guardada en tus descargas.',abierto:'Receta abierta en otra pestaña.'}[r]||''}
  catch(e){console.error('recetaPNG/compartir:',e);$('#msg').textContent='Uy, se me enredaron los cables. ¡Intenta otra vez, doctor!'}};
$('#imprimir').onclick=()=>{if(window.Consultorio&&Consultorio.imprimir){$('#msg').textContent='';Consultorio.imprimir()}else window.print()};
$('#curado').onclick=()=>{if(!firma.length)return pideFirma();
  const rs=LS('consultorio.recetas')||[];rs.unshift({paciente,edad,fecha,lineas,placas,firma,modo});
  const gr=()=>localStorage.setItem('consultorio.recetas',JSON.stringify(rs.slice(0,100)));
  try{gr()}catch{rs.forEach(r=>(r.placas||[]).forEach(p=>delete p.img));try{gr()}catch{aviso('No hay espacio para guardar más recetas.')}}
  window.__curado=true;confeti();Snd.aplauso();ir('espera');$('#msg').textContent='';firma=[]};
function listarRecetas(){const c=$('#recetasLista');c.innerHTML='';const rs=LS('consultorio.recetas')||[];if(!rs.length){c.textContent='Todavía no hay recetas.';return}
  rs.forEach(r=>{const d=document.createElement('details'),s=document.createElement('summary'),u=document.createElement('ul');s.textContent=`${pacLinea(r.paciente,r.edad)} · ${r.fecha}`;
    r.lineas.forEach(l=>{const li=document.createElement('li');li.textContent=l;u.append(li)});d.append(s,u);
    if(r.placas&&r.placas.length){const p=document.createElement('div');p.className='placas';p.innerHTML=r.placas.map(figPlaca).join('');d.append(p)}
    const a=document.createElement('div');a.className='acc';const b=document.createElement('button');b.className='chip azul';b.textContent='Compartir';
    b.onclick=async()=>{try{const png=await recetaPNG(r);await compartirPNG(png,`receta-${slug(r.paciente)}.png`)}catch(e){console.error('recetaPNG/compartir:',e);aviso('Se me enredaron los cables. Intenta otra vez.')}};a.append(b);d.append(a);c.append(d)})}

// ---------- ajustes (solo con PIN) ----------
const sv=()=>{guardar()};
function campo(et,val,max,fn){const l=document.createElement('label');l.textContent=et;const i=document.createElement('input');i.type='text';i.value=val;i.maxLength=max;i.autocomplete='off';
  i.oninput=()=>fn(i.value);const w=document.createElement('div');w.append(l,i);return w}
function seccion(t,hijos,abierta){const d=document.createElement('details');if(abierta)d.open=true;const s=document.createElement('summary');s.textContent=t;d.append(s,...hijos);return d}
function chip(t,cls,fn){const b=document.createElement('button');b.className='chip '+(cls||'');b.textContent=t;b.onclick=fn;return b}
function interruptor(t,get,set){const w=document.createElement('div');w.className='sw';const s=document.createElement('span');s.textContent=t;const b=document.createElement('button');
  const p=()=>{b.textContent=get()?'Sí':'No';b.className=get()?'':'no'};b.onclick=()=>{set(!get());sv();p()};p();w.append(s,b);return w}
function pintaAjustes(){const f=$('#ajForm');f.innerHTML='';
  // consultorio
  const prev=document.createElement('img');prev.className='logoprev';prev.src=logoSrc();prev.alt='';
  const acc=document.createElement('div');acc.className='acciones';
  acc.append(chip('Elegir de la galería','azul',()=>$('#fotoIn').click()),chip('Tomar foto','verde',abrirCamLogo),chip('Usar el dibujo','',()=>{cfg.logo=null;sv();prev.src='logo.png';aviso('Logo: el dibujo del doctor')}));
  f.append(seccion('Consultorio',[campo('Nombre del doctor o doctora',cfg.nombre,24,v=>{cfg.nombre=v.trim()||'Doctor Leo';sv()}),campo('Lema',cfg.lema,48,v=>{cfg.lema=v;sv()}),
    campo('Cédula (texto)',cfg.cedula,32,v=>{cfg.cedula=v;sv()}),Object.assign(document.createElement('label'),{textContent:'Logo (se recorta en círculo)'}),prev,acc],true));
  // pacientes
  const lp=document.createElement('div');
  const rep=()=>{lp.innerHTML='';cfg.pacientes.forEach((p,i)=>{const r=document.createElement('div');r.className='fila2';
    const col=document.createElement('button');col.className='bola';col.style.background=COLORES[p.color%6].l;col.setAttribute('aria-label','Color');col.onclick=()=>{p.color=(p.color+1)%6;col.style.background=COLORES[p.color].l;sv()};
    const n=document.createElement('input');n.type='text';n.value=p.nombre;n.maxLength=16;n.oninput=()=>{p.nombre=n.value.trim()||'Paciente';if(!p.iniEditado){p.ini=ini(p.nombre);ii.value=p.ini}sv()};
    const ii=document.createElement('input');ii.type='text';ii.className='ini';ii.value=p.ini;ii.maxLength=2;ii.oninput=()=>{p.ini=ii.value.toUpperCase();p.iniEditado=true;sv()};
    let seguro=false;const q=chip('Quitar','rojo',()=>{if(cfg.pacientes.length<=1){aviso('Debe quedar al menos un paciente');return}
      if(!seguro){seguro=true;q.textContent='¿Seguro?';setTimeout(()=>{seguro=false;q.textContent='Quitar'},2500);return}cfg.pacientes.splice(i,1);sv();rep()});
    r.append(col,n,ii,q);lp.append(r)})};rep();
  f.append(seccion('Doctor: pacientes',[lp,chip('Agregar paciente','verde',()=>{if(cfg.pacientes.length>=12){aviso('Máximo 12 pacientes');return}
    cfg.pacientes.push({id:'p'+Date.now(),nombre:'Nuevo',color:cfg.pacientes.length%6,ini:'N'});sv();rep()})]));
  // síntomas
  const ls=SINT.map(([k,et])=>{const r=document.createElement('div');r.className='fila-s';const ic=document.createElement('span');ic.innerHTML=svgIcono(k);const nm=document.createElement('span');nm.className='nombre';nm.textContent=et;
    const i=document.createElement('input');i.type='text';i.maxLength=90;i.value=linea(k);i.oninput=()=>{const v=i.value.trim();if(v&&v!==SINT.find(s=>s[0]===k)[2])cfg.sintomas[k]=v;else delete cfg.sintomas[k];sv()};r.append(ic,nm,i);return r});
  f.append(seccion('Síntomas y recetas',[...ls,chip('Restaurar frases originales','rojo',()=>{cfg.sintomas={};sv();pintaAjustes();document.querySelectorAll('#ajForm details')[2].open=true})]));
  // tratamientos
  const lt=document.createElement('div');
  const rt=()=>{lt.innerHTML='';cfg.tratamientos.forEach((t,i)=>{const r=document.createElement('div');r.className='fila-t';const ic=document.createElement('span');ic.className='ic';ic.innerHTML=svgTrat(t.id);
    const n=document.createElement('input');n.type='text';n.value=t.nombre;n.maxLength=22;n.placeholder='Nombre';n.oninput=()=>{t.nombre=n.value.trim()||'Tratamiento';sv()};
    const l=document.createElement('input');l.type='text';l.value=t.linea;l.maxLength=90;l.placeholder='Línea de la receta';l.oninput=()=>{t.linea=l.value.trim();sv()};
    let seguro=false;const q=chip('Quitar','rojo',()=>{if(!seguro){seguro=true;q.textContent='¿Seguro?';setTimeout(()=>{seguro=false;q.textContent='Quitar'},2500);return}cfg.tratamientos.splice(i,1);sv();rt()});
    r.append(ic,n,l,q);lt.append(r)})};rt();
  f.append(seccion('Doctor: tratamientos',[lt,chip('Agregar tratamiento','verde',()=>{if(cfg.tratamientos.length>=20){aviso('Máximo 20 tratamientos');return}
    cfg.tratamientos.push({id:'t'+Date.now(),nombre:'Nuevo',linea:'Nuevo tratamiento: una dosis de cariño'});sv();rt()}),
    chip('Restaurar tratamientos originales','rojo',()=>{cfg.tratamientos=trDef();sv();rt()})]));
  // veterinario
  const lm=document.createElement('div');
  const rm=()=>{lm.innerHTML='';cfg.vet.mascotas.forEach((p,i)=>{const r=document.createElement('div');r.className='fila2';
    const col=document.createElement('button');col.className='bola';col.style.background=COLORES[p.color%6].l;col.setAttribute('aria-label','Color');col.onclick=()=>{p.color=(p.color+1)%6;col.style.background=COLORES[p.color].l;sv()};
    const es=document.createElement('button');es.className='bola esp';es.innerHTML=svgIcono(mascotaIcono(p.especie));es.setAttribute('aria-label','Cambiar de animal');
    es.onclick=()=>{const k=MASCOTAS.findIndex(m=>m[0]===p.especie);p.especie=MASCOTAS[(k+1)%MASCOTAS.length][0];es.innerHTML=svgIcono(mascotaIcono(p.especie));sv()};
    const n=document.createElement('input');n.type='text';n.value=p.nombre;n.maxLength=16;n.oninput=()=>{p.nombre=n.value.trim()||'Mascota';sv()};
    let seguro=false;const q=chip('Quitar','rojo',()=>{if(cfg.vet.mascotas.length<=1){aviso('Debe quedar al menos una mascota');return}
      if(!seguro){seguro=true;q.textContent='¿Seguro?';setTimeout(()=>{seguro=false;q.textContent='Quitar'},2500);return}cfg.vet.mascotas.splice(i,1);sv();rm()});
    r.append(col,es,n,q);lm.append(r)})};rm();
  f.append(seccion('Veterinario: nombre',[campo('Nombre del veterinario o veterinaria',cfg.vet.nombre,24,v=>{cfg.vet.nombre=v.trim()||'Veterinario Leo';sv()}),campo('Lema',cfg.vet.lema,48,v=>{cfg.vet.lema=v;sv()})]));
  f.append(seccion('Veterinario: mascotas',[Object.assign(document.createElement('label'),{textContent:'Toca el animal o el color para cambiarlos'}),lm,chip('Agregar mascota','verde',()=>{if(cfg.vet.mascotas.length>=12){aviso('Máximo 12 mascotas');return}
    cfg.vet.mascotas.push({id:'m'+Date.now(),nombre:'Nueva',especie:'perro',color:cfg.vet.mascotas.length%6});sv();rm()})]));
  const lvt=document.createElement('div');
  const rvt=()=>{lvt.innerHTML='';cfg.vet.tratamientos.forEach((t,i)=>{const r=document.createElement('div');r.className='fila-t';const ic=document.createElement('span');ic.className='ic';ic.innerHTML=svgTrat(t.id);
    const n=document.createElement('input');n.type='text';n.value=t.nombre;n.maxLength=22;n.placeholder='Nombre';n.oninput=()=>{t.nombre=n.value.trim()||'Tratamiento';sv()};
    const l=document.createElement('input');l.type='text';l.value=t.linea;l.maxLength=90;l.placeholder='Línea de la receta';l.oninput=()=>{t.linea=l.value.trim();sv()};
    let seguro=false;const q=chip('Quitar','rojo',()=>{if(!seguro){seguro=true;q.textContent='¿Seguro?';setTimeout(()=>{seguro=false;q.textContent='Quitar'},2500);return}cfg.vet.tratamientos.splice(i,1);sv();rvt()});
    r.append(ic,n,l,q);lvt.append(r)})};rvt();
  f.append(seccion('Veterinario: tratamientos',[lvt,chip('Agregar tratamiento','verde',()=>{if(cfg.vet.tratamientos.length>=20){aviso('Máximo 20 tratamientos');return}
    cfg.vet.tratamientos.push({id:'t'+Date.now(),nombre:'Nuevo',linea:'Nuevo tratamiento: una dosis de cariño'});sv();rvt()}),
    chip('Restaurar tratamientos originales','rojo',()=>{cfg.vet.tratamientos=vetTratDef();sv();rvt()})]));
  // sonido
  f.append(seccion('Sonido',[interruptor('Sonidos',()=>cfg.sonido!==false,v=>{cfg.sonido=v}),
    chip('Probar sonido','azul',()=>Snd.ding())]));
  // datos
  let sb=false;const borrar=chip('Borrar todo y empezar de nuevo','rojo',()=>{if(!sb){sb=true;borrar.textContent='¿Seguro? Se borra TODO';setTimeout(()=>{sb=false;borrar.textContent='Borrar todo y empezar de nuevo'},3000);return}
    Object.keys(localStorage).filter(k=>k.startsWith('consultorio.')).forEach(k=>localStorage.removeItem(k));cfg=defaults();$('#sNombre').value=cfg.nombre;$('#sLema').value=cfg.lema;ir('setup')});
  f.append(seccion('Acerca de',[Object.assign(document.createElement('label'),{textContent:'Quién hizo esto, privacidad y un cafecito opcional'}),chip('Abrir Acerca de','azul',()=>ir('acerca'))]));
  f.append(seccion('Datos',[Object.assign(document.createElement('label'),{textContent:'Guarda tu configuración en un archivo o cámbiala de aparato'}),
    (()=>{const a=document.createElement('div');a.className='acciones';a.append(chip('Exportar configuración','azul',exportar),chip('Importar configuración','verde',()=>$('#cfgIn').click()),
      chip('Cambiar PIN','',()=>pedirPin('crear','Crea el PIN nuevo',()=>{aviso('PIN cambiado');ir('ajustes')},()=>ir('ajustes'))),borrar);return a})()]))}
function exportar(){const o={app:'consultorio',v:1,nombre:cfg.nombre,lema:cfg.lema,cedula:cfg.cedula,logo:cfg.logo,pacientes:cfg.pacientes,sintomas:cfg.sintomas,tratamientos:cfg.tratamientos,sonido:cfg.sonido,vet:cfg.vet};
  const d='data:application/json;base64,'+btoa(unescape(encodeURIComponent(JSON.stringify(o))));compartirPNG(d,'consultorio-config.json','application/json')}
const txt=(v,m,d)=>typeof v==='string'?v.slice(0,m):d;
function importar(o){if(!o||o.app!=='consultorio'||o.v!==1)throw 0;
  const pacs=(Array.isArray(o.pacientes)?o.pacientes:[]).slice(0,12).filter(p=>p&&typeof p.nombre==='string'&&p.nombre.trim()).map((p,i)=>({id:'p'+i+Date.now(),nombre:p.nombre.slice(0,16),color:(p.color|0)%6,ini:txt(p.ini,2,ini(p.nombre))}));
  if(!pacs.length)throw 0;
  const sint={};if(o.sintomas&&typeof o.sintomas==='object')SINT.forEach(([k])=>{if(typeof o.sintomas[k]==='string'&&o.sintomas[k].trim())sint[k]=o.sintomas[k].slice(0,90)});
  const trat=Array.isArray(o.tratamientos)?o.tratamientos.slice(0,20).filter(t=>t&&typeof t.nombre==='string'&&t.nombre.trim()).map((t,i)=>({id:typeof t.id==='string'&&/^[a-z0-9]{1,20}$/.test(t.id)?t.id:'t'+Date.now()+i,nombre:t.nombre.slice(0,22),linea:txt(t.linea,90,'')})):trDef();
  const logo=typeof o.logo==='string'&&/^data:image\/(jpeg|png);base64,/.test(o.logo)&&o.logo.length<400000?o.logo:null;
  cfg={...cfg,nombre:txt(o.nombre,24,cfg.nombre)||cfg.nombre,lema:txt(o.lema,48,cfg.lema),cedula:txt(o.cedula,32,cfg.cedula),logo,pacientes:pacs,sintomas:sint,tratamientos:trat,sonido:o.sonido!==false,vet:o.vet?normVet(o.vet,cfg.vet):cfg.vet};guardar()}
$('#cfgIn').onchange=async e=>{const f=e.target.files[0];e.target.value='';if(!f)return;try{importar(JSON.parse(await f.text()));aviso('¡Configuración importada!');pintaAjustes()}catch{aviso('Ese archivo no es una configuración de Consultorio')}};

const abreKofi=()=>{const u='https://ko-fi.com/andrwv';if(window.Consultorio&&Consultorio.abrir)Consultorio.abrir(u);else window.open(u,'_blank','noopener')};
$('#kofi').onclick=abreKofi;
// ---------- logo: galería o cámara + recorte en círculo ----------
let recImg=null,rec={x:0,y:0,s:1,base:1};const rcv=$('#recCv'),rcx=rcv.getContext('2d');
function pintaRec(){rcx.fillStyle='#fff';rcx.fillRect(0,0,320,320);if(!recImg)return;const s=rec.base*rec.s;rcx.drawImage(recImg,rec.x-recImg.width*s/2+160,rec.y-recImg.height*s/2+160,recImg.width*s,recImg.height*s)}
function abrirRecorte(img){recImg=img;rec={x:0,y:0,s:1,base:Math.max(320/img.width,320/img.height)};$('#recZoom').value=1;pintaRec();ir('recorte')}
$('#recZoom').oninput=e=>{rec.s=+e.target.value;pintaRec()};
let arr=null;rcv.addEventListener('pointerdown',e=>{arr={x:e.clientX,y:e.clientY,ox:rec.x,oy:rec.y};try{rcv.setPointerCapture(e.pointerId)}catch{}});
rcv.addEventListener('pointermove',e=>{if(!arr)return;const k=320/rcv.getBoundingClientRect().width;rec.x=arr.ox+(e.clientX-arr.x)*k;rec.y=arr.oy+(e.clientY-arr.y)*k;pintaRec()});
['pointerup','pointercancel'].forEach(t=>rcv.addEventListener(t,()=>{arr=null}));
$('#recOk').onclick=()=>{const c=document.createElement('canvas');c.width=c.height=400;const x=c.getContext('2d'),k=400/320,s=rec.base*rec.s*k;x.fillStyle='#fff';x.fillRect(0,0,400,400);
  x.drawImage(recImg,rec.x*k-recImg.width*s/2+200,rec.y*k-recImg.height*s/2+200,recImg.width*s,recImg.height*s);cfg.logo=c.toDataURL('image/jpeg',.85);
  if(guardar())aviso('¡Logo guardado!');ir('ajustes')};
$('#recCancel').onclick=()=>ir('ajustes');
$('#fotoIn').onchange=e=>{const f=e.target.files[0];e.target.value='';if(!f)return;const u=URL.createObjectURL(f),i=new Image();i.onload=()=>{abrirRecorte(i)};i.onerror=()=>aviso('No pude abrir esa foto');i.src=u};
async function abrirCamLogo(){ir('logocam');$('#lcNota').textContent='Abriendo la cámara…';const e=await cam.iniciar($('#lcCam'));
  if(!$('#logocam').classList.contains('activa')){cam.detener();return}
  if(e==='ok')$('#lcNota').textContent='Apunta a la foto o al dibujo del logo';else{$('#lcNota').textContent=e==='denegado'?'No hay permiso para la cámara. Puedes elegir una foto de la galería.':'No pude abrir la cámara. Puedes elegir una foto de la galería.'}}
$('#lcTomar').onclick=()=>{if(!cam.modo){aviso('La cámara no está lista');return}const c=document.createElement('canvas');c.width=c.height=480;c.getContext('2d').drawImage($('#lcCam'),0,0);const i=new Image();i.onload=()=>{cam.detener();abrirRecorte(i)};i.src=c.toDataURL('image/jpeg',.9)};
$('#lcCancel').onclick=()=>{cam.detener();ir('ajustes')};

// ---------- aviso de versión nueva (la consulta a la red la hace Java; la web nunca sale a internet) ----------
const vnum=t=>String(t||'').replace(/^[^0-9]*/,'').split(/[.\-+]/).map(x=>parseInt(x,10)).filter(x=>!isNaN(x));
function esNueva(tag,actual){const a=vnum(tag),b=vnum(actual);if(!a.length||!b.length)return false;
  for(let i=0;i<Math.max(a.length,b.length);i++){const x=a[i]||0,y=b[i]||0;if(x!==y)return x>y}return false}
let novedad=null;
function pintaAviso(){const v=window.Consultorio&&Consultorio.version?Consultorio.version():'';
  $('#avisoVer').hidden=!(novedad&&esNueva(novedad.tag,v)&&localStorage.getItem('consultorio.vdescartada')!==novedad.tag)}
window.hayVersion=(tag,url)=>{novedad={tag,url};pintaAviso()};
$('#verCerrar').onclick=()=>{if(novedad)localStorage.setItem('consultorio.vdescartada',novedad.tag);pintaAviso()};
$('#verAbrir').onclick=()=>{if(novedad&&window.Consultorio&&Consultorio.abrir)Consultorio.abrir(novedad.url)};
try{if(window.Consultorio&&Consultorio.novedad){const n=Consultorio.novedad();if(n){const [t,u]=JSON.parse(n);novedad={tag:t,url:u}}}}catch{}
// ---------- arranque ----------
// Bienvenida: una sola vez por instalación (también para quien ya había configurado). La marca vive fuera de las claves 'consultorio.*' para que "borrar todo" no la repita.
const sigPaso=()=>ir(cfg.listo?'home':'setup');
// ---------- selector de oficio en el inicio ----------
function aplicaModo(){const v=V();$('#esperaTit').textContent=v?'¿Quién viene a la veterinaria?':'¿Quién es el paciente?';$('#sintQ').textContent=v?'Qué le pasa':'Qué le duele';
  $('#corazon').hidden=v;$('#irRevision').hidden=!v;pintaSint();pintaPartes()}
function entrar(m){modo=m;aplicaModo();ir('espera')}
$('#oDoctor').onclick=()=>entrar('doctor');$('#oVet').onclick=()=>entrar('vet');aplicaModo();
// ---------- sorpresa de Año Nuevo: 3 toques al corazón de la bienvenida, una sola vez por apertura ----------
const ESTRELLA='<svg viewBox="0 0 24 24" style="filter:url(#crayon)"><path d="M12 2.5L14.8 8.8L21.5 9.5L16.5 14L18 20.7L12 17.2L6 20.7L7.5 14L2.5 9.5L9.2 8.8Z" fill="#ffc933" stroke="#3b2f2a" stroke-width="1.8" stroke-linejoin="round"/></svg>';
let anoVisto=false,anoToques=0,anoT=0;
function feliz(){const o=$('#ano'),st=$('#anoEstrellas');st.innerHTML='';
  for(let i=0;i<14;i++){const e=document.createElement('span');e.innerHTML=ESTRELLA;e.style.cssText=`left:${4+Math.random()*90}%;top:${i%2?6+Math.random()*28:66+Math.random()*26}%;width:${30+(Math.random()*30|0)}px;animation-delay:${(Math.random()*1.2).toFixed(2)}s`;st.append(e)}
  o.hidden=false;Snd.campana();const cierra=()=>{o.hidden=true};o.onclick=cierra;setTimeout(cierra,5000)}
$('#bienCorazon').addEventListener('click',()=>{if(anoVisto)return;const n=Date.now();anoToques=n-anoT<1500?anoToques+1:1;anoT=n;if(anoToques>=3){anoVisto=true;anoToques=0;feliz()}});
$('#bienOk').onclick=()=>{try{localStorage.setItem('visto.bienvenida','1')}catch{}sigPaso()};
if(localStorage.getItem('visto.bienvenida'))sigPaso();else ir('bienvenida');
