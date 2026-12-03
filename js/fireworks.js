// Fogos da virada: aparecem nas duas últimas telas depois que o ano virar (e em toda visita seguinte).
// Para ver agora, abra o site com ?fogos no endereço (ex.: index.html?fogos).
(function(){
const main=document.getElementById('main');if(!main)return;
const n=main.querySelectorAll('section').length;
const target=typeof NEWYEAR!=='undefined'?NEWYEAR:new Date(2027,0,1);
const force=new URLSearchParams(location.search).has('fogos');
const isAfter=()=>force||Date.now()>=target;

const rs=document.documentElement.style;
const sky=document.createElement('div');
sky.style.cssText='position:fixed;inset:0;z-index:0;pointer-events:none;opacity:0;background:linear-gradient(#120a2b,#2b1247 55%,#6a2c4d)';
const cv=document.createElement('canvas');
cv.style.cssText='position:fixed;inset:0;width:100%;height:100%;z-index:0;pointer-events:none';
document.body.append(sky,cv);
const ctx=cv.getContext('2d');let W,H;
function resize(){const d=Math.min(devicePixelRatio||1,2);W=innerWidth;H=innerHeight;cv.width=W*d;cv.height=H*d;ctx.setTransform(d,0,0,d,0,0)}
addEventListener('resize',resize);resize();

const PAL=[45,25,345,190,285,60,320],TAU=6.2832;
let after=isAfter(),mix=after?1:0,vis=false,big=false,cleared=true,acc=0,last=performance.now();
const rockets=[],parts=[];

function launch(wait){rockets.push({x:W*(.12+Math.random()*.76),y:H+10,ty:H*(.14+Math.random()*.32),vy:H*(.9+Math.random()*.4),wait:wait||0,hue:PAL[Math.floor(Math.random()*PAL.length)]})}
function salvo(m){for(let i=0;i<m;i++)launch(i*.18)}
function explode(r){
 const heart=Math.random()<.3,N=heart?72:80+Math.floor(Math.random()*40),sc=Math.max(.55,Math.min(W,H)/600);
 for(let i=0;i<N;i++){let vx,vy;
  if(heart){const t=i/N*TAU,m=9.5*sc;vx=16*Math.pow(Math.sin(t),3)*m;vy=-(13*Math.cos(t)-5*Math.cos(2*t)-2*Math.cos(3*t)-Math.cos(4*t))*m}
  else{const a=Math.random()*TAU,v=(60+Math.random()*190)*sc;vx=Math.cos(a)*v;vy=Math.sin(a)*v}
  parts.push({x:r.x,y:r.y,vx,vy,g:(heart?25:70)*sc,age:0,life:1.1+Math.random()*.8,hue:heart?350+Math.random()*16-8:r.hue+Math.random()*30-15,l:heart?66:62,sz:(1.6+Math.random()*1.6)*sc})}}

function frame(now){
 const dt=Math.min(.05,(now-last)/1000);last=now;
 const a=isAfter();if(a&&!after){after=true;big=true}   // virada com a página aberta
 mix+=((a?1:0)-mix)*Math.min(1,dt*1.2);
 const f=Math.max(0,Math.min(1,main.scrollTop/main.clientHeight-(n-3))),k=f*mix;
 sky.style.opacity=k.toFixed(3);
 // a etiqueta da música acompanha o fundo: mistura a cor da tela com o céu dos fogos
 const bg=(rs.getPropertyValue('--bgc').match(/\d+/g)||[244,196,48]).map(Number),sk=[43,18,71];
 rs.setProperty('--lblbg','rgba('+bg.map((v,i)=>Math.round(v+(sk[i]-v)*k)).join(',')+',.78)');
 if(k<=.02){if(!cleared){ctx.clearRect(0,0,W,H);rockets.length=0;parts.length=0;cleared=true}vis=false;requestAnimationFrame(frame);return}
 cleared=false;
 if(k>.35&&!vis){vis=true;salvo(big?10:3);big=false}else if(k<.1)vis=false;
 if(vis){acc+=dt*(.9+Math.random()*.6);if(acc>=1){acc=0;launch(0);if(Math.random()<.35)launch(.25)}}
 ctx.globalCompositeOperation='destination-out';ctx.globalAlpha=1;ctx.fillStyle='rgba(0,0,0,.22)';ctx.fillRect(0,0,W,H);
 ctx.globalCompositeOperation='lighter';
 const sc=Math.max(.55,Math.min(W,H)/600);
 for(let i=rockets.length-1;i>=0;i--){const r=rockets[i];
  if(r.wait>0){r.wait-=dt;continue}
  r.y-=r.vy*dt;if(r.y<=r.ty){explode(r);rockets.splice(i,1);continue}
  ctx.globalAlpha=1;ctx.fillStyle=`hsl(${r.hue} 100% 80%)`;ctx.beginPath();ctx.arc(r.x,r.y,2.2*sc,0,TAU);ctx.fill()}
 for(let i=parts.length-1;i>=0;i--){const q=parts[i];q.age+=dt;if(q.age>=q.life){parts.splice(i,1);continue}
  const d=Math.max(0,1-1.5*dt);q.vx*=d;q.vy=q.vy*d+q.g*dt;q.x+=q.vx*dt;q.y+=q.vy*dt;
  ctx.globalAlpha=Math.pow(1-q.age/q.life,1.3);ctx.fillStyle=`hsl(${q.hue} 100% ${q.l}%)`;ctx.beginPath();ctx.arc(q.x,q.y,q.sz,0,TAU);ctx.fill()}
 ctx.globalAlpha=1;ctx.globalCompositeOperation='source-over';
 requestAnimationFrame(frame)}
requestAnimationFrame(frame);
})();