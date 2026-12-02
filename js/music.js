// Música de fundo: toca assets/audio/musica.mp3 (definido no <audio id="bgm"> do index.html).
// Se o arquivo não existir, toca uma melodia ambiente gerada pelo navegador.
(function(){
const mb=document.getElementById('mus'),au=document.getElementById('bgm'),VOL=.7;
let playing=false,touched=false,fadeT,synth=null,usingSynth=false;

function fade(to,ms,done){clearInterval(fadeT);const from=au.volume,st=performance.now();
 fadeT=setInterval(()=>{const q=Math.min(1,(performance.now()-st)/ms);au.volume=from+(to-from)*q;if(q>=1){clearInterval(fadeT);done&&done()}},40)}
const fileOk=()=>!au.error&&au.networkState!==3;

function createSynth(){
 const AC=window.AudioContext||window.webkitAudioContext,ac=new AC(),bus=ac.createGain(),master=ac.createGain();
 master.gain.value=0;
 const lp=ac.createBiquadFilter(),dl=ac.createDelay(),fb=ac.createGain(),wet=ac.createGain();
 lp.type='lowpass';lp.frequency.value=1800;dl.delayTime.value=.45;fb.gain.value=.4;wet.gain.value=.35;
 bus.connect(lp);lp.connect(master);lp.connect(dl);dl.connect(fb);fb.connect(dl);dl.connect(wet);wet.connect(master);master.connect(ac.destination);
 const CH=[[57,60,64],[53,57,60],[48,52,55],[55,59,62]],mf=m=>440*Math.pow(2,(m-69)/12);
 let nextT=0,step=0,timer,on=false;
 function tone(m,t0,dur,type,vol,att){const o=ac.createOscillator(),gn=ac.createGain();o.type=type;o.frequency.value=mf(m);
  gn.gain.setValueAtTime(.0001,t0);gn.gain.linearRampToValueAtTime(vol,t0+att);gn.gain.exponentialRampToValueAtTime(.0001,t0+dur);
  o.connect(gn);gn.connect(bus);o.start(t0);o.stop(t0+dur+.1)}
 function sched(){while(nextT<ac.currentTime+1.2){const ch=CH[Math.floor(step/8)%4];
  if(step%8===0){ch.forEach(m=>tone(m,nextT,6.5,'triangle',.07,1.8));tone(ch[0]-12,nextT,6.5,'sine',.1,1.2)}
  if(step%2===0||Math.random()<.3)tone(ch[Math.floor(Math.random()*3)]+12+(Math.random()<.3?12:0),nextT,1.8,'sine',.09,.01);
  nextT+=.75;step++}}
 return{
  start(){on=true;ac.resume();nextT=ac.currentTime+.1;clearInterval(timer);timer=setInterval(sched,250);
   const n=ac.currentTime;master.gain.cancelScheduledValues(n);master.gain.setValueAtTime(master.gain.value,n);master.gain.linearRampToValueAtTime(.6,n+3)},
  stop(){on=false;const n=ac.currentTime;master.gain.cancelScheduledValues(n);master.gain.setValueAtTime(master.gain.value,n);master.gain.linearRampToValueAtTime(0,n+.6);
   setTimeout(()=>{if(!on){clearInterval(timer);ac.suspend()}},700)},
  suspend(){ac.suspend()},resume(){ac.resume()}}}

function useSynth(){usingSynth=true;synth=synth||createSynth();synth.start()}
function start(){playing=true;mb.classList.add('on');
 if(fileOk()){usingSynth=false;au.volume=0;au.play().then(()=>fade(VOL,2500)).catch(()=>{if(playing)useSynth()})}
 else useSynth()}
function stop(){playing=false;mb.classList.remove('on');
 if(usingSynth)synth.stop();else fade(0,600,()=>{if(!playing)au.pause()})}

mb.addEventListener('click',()=>{touched=true;playing?stop():start()});
// primeiro toque em qualquer lugar liga a música (celulares só liberam áudio após um toque)
const first=e=>{if(e.target.closest('#mus'))return;removeEventListener('pointerup',first);if(!touched)start()};
addEventListener('pointerup',first);
document.addEventListener('visibilitychange',()=>{if(!playing)return;
 if(document.hidden){usingSynth?synth.suspend():au.pause()}else{usingSynth?synth.resume():au.play().catch(()=>{})}});
})();
