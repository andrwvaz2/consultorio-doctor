// Sonidos generados con Web Audio (sin archivos) + voz con speechSynthesis. Respeta cfg.sonido / cfg.voz.
const Snd=(()=>{
  let ctx;const on=()=>cfg.sonido!==false,von=()=>cfg.sonido!==false&&cfg.voz!==false;
  const ac=()=>{ctx=ctx||new(window.AudioContext||window.webkitAudioContext)();if(ctx.state==='suspended')ctx.resume();return ctx};
  function tono(f,t0,dur,{tipo='sine',vol:v=.4,ataque=.01,f2}={}){const c=ac(),o=c.createOscillator(),g=c.createGain();
    o.type=tipo;o.frequency.setValueAtTime(f,t0);if(f2)o.frequency.exponentialRampToValueAtTime(f2,t0+dur);
    g.gain.setValueAtTime(0,t0);g.gain.linearRampToValueAtTime(v,t0+ataque);g.gain.exponentialRampToValueAtTime(.001,t0+dur);
    o.connect(g).connect(c.destination);o.start(t0);o.stop(t0+dur+.05)}
  function ruido(t0,dur,v){const c=ac(),n=Math.ceil(c.sampleRate*dur),b=c.createBuffer(1,n,c.sampleRate),d=b.getChannelData(0);
    for(let i=0;i<n;i++)d[i]=Math.random()*2-1;const s=c.createBufferSource(),f=c.createBiquadFilter(),g=c.createGain();
    s.buffer=b;f.type='bandpass';f.frequency.value=1800;g.gain.setValueAtTime(v,t0);g.gain.exponentialRampToValueAtTime(.001,t0+dur);
    s.connect(f).connect(g).connect(c.destination);s.start(t0)}
  const rep=(fn,ms,seg)=>{let vivo=true;const iv=setInterval(()=>vivo&&fn(),ms);fn();const to=setTimeout(stop,seg*1000);function stop(){vivo=false;clearInterval(iv);clearTimeout(to)}return stop};
  return{
    on, von,
    ding(){if(!on())return;const t=ac().currentTime;tono(880,t,1.2,{vol:.35});tono(659.25,t+.45,1.6,{vol:.35})},
    voz(txt){if(!von()||!window.speechSynthesis)return;try{speechSynthesis.cancel();const u=new SpeechSynthesisUtterance(txt);u.lang='es-MX';
      const vs=speechSynthesis.getVoices(),v=vs.find(v=>/^es[-_]MX/i.test(v.lang))||vs.find(v=>/^es/i.test(v.lang));if(v)u.voice=v;speechSynthesis.speak(u)}catch{}},
    latido(seg=5,cb){return rep(()=>{if(on()){const t=ac().currentTime;tono(58,t,.18,{vol:.9,ataque:.005});tono(46,t+.28,.14,{vol:.7,ataque:.005})}cb&&cb()},900,seg)}, // lub-dub
    monitor(seg=4){return rep(()=>{if(on()){const t=ac().currentTime;tono(1000,t,.18,{tipo:'sine',vol:.25})}},1300,seg)},          // pitido de monitor
    barrido(seg=3){if(!on())return;tono(260,ac().currentTime,seg,{vol:.12,f2:1500,tipo:'triangle'})},                              // sonido del escáner
    pip(f=2200){if(!on())return;tono(f,ac().currentTime,.12,{tipo:'square',vol:.12})},
    aplauso(){if(!on())return;const t=ac().currentTime;for(let i=0;i<60;i++)ruido(t+Math.random()*2.2,.06,.25+Math.random()*.3);
      [523.25,659.25,783.99,1046.5].forEach((f,i)=>tono(f,t+i*.12,.5,{vol:.2}))},
    parar(){try{window.speechSynthesis&&speechSynthesis.cancel()}catch{}}
  }})();
if(window.speechSynthesis)speechSynthesis.getVoices();
