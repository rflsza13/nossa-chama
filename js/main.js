// Datas (o mês começa em 0: março = 2, janeiro = 0)
const START=new Date(2026,2,9),NEWYEAR=new Date(2027,0,1);

const main=document.getElementById('main'),cv=document.getElementById('c'),ctx=cv.getContext('2d'),rs=document.documentElement.style;
let W,H,u;
function resize(){const d=Math.min(devicePixelRatio||1,2);W=innerWidth;H=innerHeight;cv.width=W*d;cv.height=H*d;ctx.setTransform(d,0,0,d,0,0);u=Math.min(W/700,H/820)}
addEventListener('resize',resize);resize();
const hx=h=>[1,3,5].map(i=>parseInt(h.slice(i,i+2),16)),N=13;
// por tela: [tamanho, vento, chuva, brasas]
const S=[[0,0,0,0],[0,0,0,0],[.16,0,0,0],[.16,0,0,0],[.58,.05,0,0],[.38,.8,.55,0],[.30,1.2,1,0],[.20,1.2,1,0],[.10,1.2,1,0],[.98,.15,.1,.3],[.98,.15,.1,.3],[1.15,.1,0,1],[0,0,0,0],[0,0,0,0]];
// por tela: [fundo, texto]
const C=[['#f4c430','#3a2208'],['#f2b92c','#3a2208'],['#eeaa28','#3a2208'],['#e99a2a','#3a1c06'],['#ec8a2c','#331505'],['#4a6fb0','#f4f1ff'],['#1a2c52','#eef0ff'],['#0f1a31','#eef0ff'],['#070c17','#eef0ff'],['#8a6fa5','#fff4e6'],['#8a6fa5','#fff4e6'],['#e8651c','#fff6e8'],['#f0721a','#fff6e8'],['#f0721a','#fff6e8']].map(([a,b])=>[hx(a),hx(b)]);
// quanto de vento/folhas em cada tela (1 = ligado). A tela 6 é "A cada vento e a cada chuva..."
const LV=[0,1,0,0,0,0,1,1,1,0,0,0,0,0],leafs=[],streaks=[];let lv=0,lacc=0;
const cur=[0,0,0,0],cb=C[0][0].slice(),ct=C[0][1].slice(),E=[],R=[];
for(let i=0;i<260;i++)R.push({x:Math.random(),y:Math.random(),s:.6+Math.random()*.8});
let last=performance.now(),t=0,eacc=0;
const rgb=a=>`rgb(${a.map(Math.round)})`,g=()=>(Math.random()+Math.random()+Math.random()-1.5)/1.5;
function layer(w,h,tx){ctx.beginPath();ctx.moveTo(0,0);
 ctx.bezierCurveTo(-w*.75,0,-w*.7,-h*.42,-w*.28,-h*.62);
 ctx.bezierCurveTo(-w*.1,-h*.78,tx*.5-w*.02,-h*.88,tx,-h);
 ctx.bezierCurveTo(tx*.5+w*.18,-h*.8,w*.25,-h*.68,w*.34,-h*.58);
 ctx.bezierCurveTo(w*.8,-h*.4,w*.75,0,0,0);ctx.closePath()}
function flame(cx,by,s,wind){
 if(s<.02)return;
 const h=s*340*u*(1+Math.sin(t*7)*.03),w=h*.6*(1+Math.sin(t*6+1)*.03),lean=wind*(Math.sin(t*2.1)*.5+.6)*.55;
 ctx.save();ctx.translate(cx,by);ctx.lineJoin='round';
 ctx.fillStyle='rgba(40,15,5,.2)';ctx.beginPath();ctx.ellipse(0,0,w*.6,h*.06+2,0,0,6.3);ctx.fill();
 for(const [col,k,ph,out] of [['#ff4d1c',1,0,1],['#ff9322',.72,.7,0],['#ffd83d',.46,1.4,0],['#fff4b0',.22,2.1,0]]){
  const hh=h*k,ww=w*k,tx=lean*hh*.6+Math.sin(t*5+ph)*ww*.12*(1+wind);
  layer(ww,hh,tx);ctx.fillStyle=col;ctx.fill();
  if(out){ctx.lineWidth=Math.max(2.5,5*u*(.4+s));ctx.strokeStyle='#3a1305';ctx.stroke()}}
 ctx.restore()}
function frame(now){
 const dt=Math.min(.05,(now-last)/1000);last=now;t+=dt;
 const p=Math.max(0,Math.min(N,main.scrollTop/main.clientHeight)),i=Math.floor(p),f=p-i,k=f*f*(3-2*f),j2=Math.min(N,i+1);
 const a=S[i],b=S[j2],e=Math.min(1,dt*4);
 for(let j=0;j<4;j++)cur[j]+=(a[j]+(b[j]-a[j])*k-cur[j])*e;
 for(let c=0;c<3;c++){cb[c]+=(C[i][0][c]+(C[j2][0][c]-C[i][0][c])*k-cb[c])*e;ct[c]+=(C[i][1][c]+(C[j2][1][c]-C[i][1][c])*k-ct[c])*e}
 rs.setProperty('--bgc',rgb(cb));rs.setProperty('--fg',rgb(ct));
 const [sz,wind,rain,ember]=cur;
 lv+=(LV[i]+(LV[j2]-LV[i])*k-lv)*e;
 ctx.fillStyle=rgb(cb);ctx.fillRect(0,0,W,H);
 const cx=W/2,by=H*.82,gust=.5+.5*Math.sin(t*3.1+Math.sin(t*1.3)*2),size=Math.max(0,sz*(1-.16*Math.min(wind,1.2)*gust));
 if(sz>.01){const y0=by-size*140*u,r=size*460*u+30,gr=ctx.createRadialGradient(cx,y0,0,cx,y0,r);
  gr.addColorStop(0,`rgba(255,210,90,${.34*Math.min(sz,1.1)})`);gr.addColorStop(1,'rgba(255,210,90,0)');ctx.fillStyle=gr;ctx.fillRect(0,0,W,H)}
 const n=Math.round(rain*260);
 if(n>0){ctx.strokeStyle=`rgba(225,238,255,${.4+.35*rain})`;ctx.lineWidth=2.4*u+1;ctx.lineCap='round';ctx.beginPath();
  for(let q=0;q<n;q++){const r=R[q];r.y+=(1.1+r.s)*dt*1.5;if(r.y>1.05){r.y=-.05;r.x=Math.random()}
   const x=r.x*(W+200)-100+wind*40*Math.sin(t*1.7),y=r.y*H,l=16*r.s*u+8;ctx.moveTo(x,y);ctx.lineTo(x-wind*.4*l-3,y-l)}
  ctx.stroke()}
 if(lv>.02){ctx.strokeStyle=`rgba(235,245,255,${.38*lv})`;ctx.lineWidth=1.6*(.6+u);ctx.lineCap='round';
  for(let q=0;q<10;q++){const s=streaks[q]||(streaks[q]={x:-Math.random()*W,y:H*(.1+Math.random()*.8),len:W*(.18+Math.random()*.2),sp:W*(.9+Math.random()*.6)});
   s.x+=s.sp*dt;if(s.x>W){s.x=-s.len-Math.random()*W*.6;s.y=H*(.1+Math.random()*.8)}
   ctx.beginPath();ctx.moveTo(s.x,s.y);ctx.quadraticCurveTo(s.x+s.len*.5,s.y+Math.sin(t*3+q)*14*u,s.x+s.len,s.y);ctx.stroke()}}
 flame(cx,by,size,wind);
 lacc+=lv*3*dt;
 while(lacc>=1){lacc--;if(leafs.length<26)leafs.push({x:-30,y:H*(.1+Math.random()*.8),vx:W*(.18+Math.random()*.2),ph:Math.random()*6.3,rot:Math.random()*6.3,vr:(Math.random()<.5?-1:1)*(2+Math.random()*3),s:(.8+Math.random()*.7)*(.6+u*.5),c:['#f2b84b','#e8843a','#9bbf5f','#d9d36b'][Math.floor(Math.random()*4)],age:0})}
 for(let q=leafs.length-1;q>=0;q--){const o=leafs[q];o.age+=dt;o.x+=o.vx*dt;o.y+=(Math.sin(t*2.2+o.ph)*45+14)*dt;o.rot+=o.vr*dt;
  if(o.x>W+40){leafs.splice(q,1);continue}
  ctx.save();ctx.translate(o.x,o.y);ctx.rotate(o.rot);ctx.scale(o.s,o.s);ctx.globalAlpha=Math.min(1,o.age*3);
  ctx.fillStyle=o.c;ctx.beginPath();ctx.moveTo(-11,0);ctx.quadraticCurveTo(-2,-9,11,0);ctx.quadraticCurveTo(-2,9,-11,0);ctx.fill();
  ctx.strokeStyle='rgba(58,19,5,.55)';ctx.lineWidth=1;ctx.beginPath();ctx.moveTo(-11,0);ctx.lineTo(8,0);ctx.stroke();ctx.restore()}
 eacc+=ember*18*dt;
 while(eacc>=1){eacc--;E.push({x:cx+g()*50*u,y:by-sz*200*u,vx:(Math.random()-.5)*50*u+wind*40,vy:60*u+Math.random()*110*u,age:0,life:1.6+Math.random()*1.8,r:(2+Math.random()*2.4)*u+.8,ph:Math.random()*6})}
 for(let q=E.length-1;q>=0;q--){const o=E[q];o.age+=dt;if(o.age>o.life){E.splice(q,1);continue}
  o.x+=(o.vx+Math.sin(t*2+o.ph)*20)*dt;o.y-=o.vy*dt;
  ctx.globalAlpha=(1-o.age/o.life)*(.7+.3*Math.sin(t*14+o.ph));ctx.fillStyle=Math.sin(o.ph*7)>0?'#ffd83d':'#fff4b0';
  ctx.beginPath();ctx.arc(o.x,o.y,o.r,0,6.3);ctx.fill();ctx.globalAlpha=1}
 requestAnimationFrame(frame)}
requestAnimationFrame(frame);
// contador de dias (anima quando a tela final aparece)
const days=Math.max(0,Math.round((new Date().setHours(0,0,0,0)-START)/864e5)),el=document.getElementById('num');let counted=false;
function count(){if(counted)return;counted=true;const st=performance.now();(function c(n){const q=Math.min(1,(n-st)/2200);el.textContent=Math.round(days*(1-Math.pow(1-q,3)));if(q<1)requestAnimationFrame(c)})(st)}
const io=new IntersectionObserver(es=>es.forEach(e=>{e.target.classList.toggle('in',e.isIntersecting);if(e.isIntersecting&&e.target.id==='fim')count()}),{root:main,threshold:.55});
document.querySelectorAll('section').forEach(s=>io.observe(s));
// contagem regressiva para 2027
const cd=document.getElementById('cd'),p2=n=>String(n).padStart(2,'0');
function tick(){const d=NEWYEAR-new Date();
 if(d<=0){const p=cd.parentElement;if(p)p.textContent='Feliz 2027! 🔥';return}
 const s=Math.floor(d/1000),pl=(n,a,b)=>n+' '+(n===1?a:b);cd.textContent=pl(Math.floor(s/86400),'dia','dias')+', '+pl(Math.floor(s%86400/3600),'hora','horas')+', '+pl(Math.floor(s%3600/60),'minuto','minutos')+' e '+pl(s%60,'segundo','segundos')}
tick();setInterval(tick,1000);
