// Playlist de fundo. Coloque os mp3 em assets/audio/ e ajuste nomes de arquivo e títulos aqui.
// Pode ter quantas músicas quiser. Ao terminar a última, volta para a primeira.
// Arquivo que não existir é pulado; se nenhum existir, toca uma melodia ambiente gerada pelo navegador.
(function(){
const PLAYLIST=[
 {src:'assets/audio/musica1.mp3',title:'Nome da música 1'},
 {src:'assets/audio/musica2.mp3',title:'Nome da música 2'},
 {src:'assets/audio/musica3.mp3',title:'Nome da música 3'}
],VOL=.7;

const mb=document.getElementById('mus'),old=document.getElementById('bgm');if(old)old.remove();
const au=new Audio();au.preload='auto';
let idx=Math.floor(Math.random()*PLAYLIST.length),loaded=false,playing=false,touched=false,fadeT,lblT,synth=null,usingSynth=false,fails=0;

// etiqueta com o nome da música (aparece ao lado do botão só quando ele é apertado)
const sty=document.createElement('style');
sty.textContent=`#muslabel{position:fixed;top:calc(env(safe-area-inset-top,0px) + 14px);right:70px;z-index:3;display:block;height:44px;max-width:calc(100vw - 96px);box-sizing:border-box;padding:0 16px;line-height:41px;border-radius:22px;border:1.5px solid color-mix(in srgb,var(--fg) 55%,transparent);background:var(--lblbg,color-mix(in srgb,var(--bgc) 70%,transparent));color:var(--fg);font:500 1.05rem/41px 'Cormorant Garamond',Georgia,serif;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;opacity:0;transform:translateX(8px);transition:opacity .35s ease,transform .35s ease;pointer-events:none}#muslabel.show{opacity:1;transform:none}`;
document.head.appendChild(sty);
const lb=document.createElement('span');lb.id='muslabel';document.body.appendChild(lb);
function showTitle(){lb.textContent=usingSynth?'Melodia ambiente':PLAYLIST[idx].title;lb.classList.add('show');clearTimeout(lblT);lblT=setTimeout(()=>lb.classList.remove('show'),4000)}

function fade(to,ms,done){clearInterval(fadeT);const from=au.volume,st=performance.now();
 fadeT=setInterval(()=>{const q=Math.min(1,(performance.now()-st)/ms);au.volume=from+(to-from)*q;if(q>=1){clearInterval(fadeT);done&&done()}},40)}

function load(i){idx=(i+PLAYLIST.length)%PLAYLIST.length;au.src=PLAYLIST[idx].src;au.load();loaded=true}
function next(){
 if(fails>=PLAYLIST.length){useSynth();return}
 load(idx+1);
 if(playing){showTitle();const p=au.play();if(p&&p.catch)p.catch(()=>{})}}
au.addEventListener('ended',()=>{if(playing)next()});
au.addEventListener('error',()=>{if(!playing)return;fails++;next()});
au.addEventListener('playing',()=>{fails=0});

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

function useSynth(){usingSynth=true;au.pause();synth=synth||createSynth();synth.start()}
function start(){playing=true;mb.classList.add('on');
 if(usingSynth||fails>=PLAYLIST.length){useSynth();return}
 if(!loaded)load(idx);
 if(au.error){fails++;next();return}
 au.volume=0;const p=au.play();if(p&&p.then)p.then(()=>fade(VOL,2500)).catch(()=>{})}
function stop(){playing=false;mb.classList.remove('on');
 if(usingSynth)synth.stop();else fade(0,600,()=>{if(!playing)au.pause()})}

mb.addEventListener('click',()=>{touched=true;playing?stop():start();showTitle()});
// primeiro toque em qualquer lugar liga a música (celulares só liberam áudio após um toque)
const first=e=>{if(e.target.closest('#mus'))return;removeEventListener('pointerup',first);if(!touched)start()};
addEventListener('pointerup',first);
document.addEventListener('visibilitychange',()=>{if(!playing)return;
 if(document.hidden){usingSynth?synth.suspend():au.pause()}else{usingSynth?synth.resume():au.play().catch(()=>{})}});
})();
