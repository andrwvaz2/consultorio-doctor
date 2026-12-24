// Sonidos generados con Web Audio (sin archivos). Respeta cfg.sonido.
const Snd=(()=>{
  let ctx;const on=()=>cfg.sonido!==false;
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
    on,
    ding(){if(!on())return;const t=ac().currentTime;tono(880,t,1.2,{vol:.35});tono(659.25,t+.45,1.6,{vol:.35})},
    // un solo sonidito suave por mascota (sintetizado; nada de voz ni archivos)
    animal(esp){if(!on())return;const t=ac().currentTime;
      if(esp==='gato'){tono(520,t,.3,{vol:.12,ataque:.07,f2:820});tono(820,t+.28,.34,{vol:.1,ataque:.02,f2:470})}
      else if(esp==='conejo'){tono(260,t,.1,{vol:.14,ataque:.01,f2:170});tono(260,t+.16,.1,{vol:.1,ataque:.01,f2:170})}
      else if(esp==='tortuga'){tono(190,t,.5,{vol:.14,ataque:.09,f2:140})}
      else if(esp==='pajaro'){tono(1500,t,.13,{vol:.09,ataque:.02,f2:2000});tono(1850,t+.17,.13,{vol:.07,ataque:.02,f2:1450})}
      else{tono(320,t,.17,{tipo:'triangle',vol:.16,ataque:.02,f2:190})}},
    campana(){if(!on())return;const t=ac().currentTime;tono(659.25,t,1.1,{vol:.2});tono(987.77,t+.28,1.3,{vol:.14})}, // campanita de turno
    latido(seg=5,cb){return rep(()=>{if(on()){const t=ac().currentTime;tono(100,t,.2,{vol:.5,ataque:.012});tono(200,t,.16,{vol:.3,ataque:.012});tono(84,t+.28,.17,{vol:.4,ataque:.012});tono(168,t+.28,.13,{vol:.24,ataque:.012})}cb&&cb()},900,seg)}, // lub-dub: 100/200 Hz y 84/168 Hz; por debajo de ~120 Hz las bocinas de tablet casi no suenan, por eso el segundo armónico
    monitor(seg=4){return rep(()=>{if(on()){const t=ac().currentTime;tono(1000,t,.18,{tipo:'sine',vol:.25})}},1300,seg)},          // pitido de monitor
    barrido(seg=3){if(!on())return;tono(260,ac().currentTime,seg,{vol:.12,f2:1500,tipo:'triangle'})},                              // sonido del escáner
    pip(f=880){if(!on())return;tono(f,ac().currentTime,.22,{tipo:'sine',vol:.16,ataque:.03})}, // nota suave (antes cuadrada a 2200 Hz)
    aplauso(){if(!on())return;const t=ac().currentTime;for(let i=0;i<36;i++)ruido(t+Math.random()*1.8,.06,.15+Math.random()*.2);
      [523.25,659.25,783.99,1046.5].forEach((f,i)=>tono(f,t+i*.12,.5,{vol:.2}))}
  }})();
