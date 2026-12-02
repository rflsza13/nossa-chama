// Datas (o mês começa em 0: março = 2, janeiro = 0)
const START=new Date(2026,2,9),NEWYEAR=new Date(2027,0,1);

const main=document.getElementById('main'),cv=document.getElementById('c'),ctx=cv.getContext('2d'),rs=document.documentElement.style;
let W,H,u;
function resize(){const d=Math.min(devicePixelRatio||1,2);W=innerWidth;H=innerHeight;cv.width=W*d;cv.height=H*d;ctx.setTransform(d,0,0,d,0,0);u=Math.min(W/700,H/820)}
addEventListener('resize',resize);resize();
const hx=h=>[1,3,5].map(i=>parseInt(h.slice(i,i+2),16)),N=11;
// por tela: [tamanho, vento, chuva, brasas]
const S=[[0,0,0,0],[0,0,0,0],[.16,0,0,0],[.13,0,0,0],[.58,.05,0,0],[.45,.8,.55,0],[.45,1.2,1,0],[.45,1.2,1,0],[.98,.15,.1,.3],[.98,.15,.1,.3],[1.15,.1,0,1],[0,0,0,0]];
// por tela: [fundo, texto]
const C=[['#f4c430','#3a2208'],['#f2b92c','#3a2208'],['#eeaa28','#3a2208'],['#e99a2a','#3a1c06'],['#ec8a2c','#331505'],['#4a6fb0','#f4f1ff'],['#26417d','#eef0ff'],['#26417d','#eef0ff'],['#8a6fa5','#fff4e6'],['#8a6fa5','#fff4e6'],['#e8651c','#fff6e8'],['#f0721a','#fff6e8']].map(([a,b])=>[hx(a),hx(b)]);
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
 ctx.fillStyle=rgb(cb);ctx.fillRect(0,0,W,H);
 const cx=W/2,by=H*.82,gust=.5+.5*Math.sin(t*3.1+Math.sin(t*1.3)*2),size=Math.max(0,sz*(1-.16*Math.min(wind,1.2)*gust));
 if(sz>.01){const y0=by-size*140*u,r=size*460*u+30,gr=ctx.createRadialGradient(cx,y0,0,cx,y0,r);
  gr.addColorStop(0,`rgba(255,210,90,${.34*Math.min(sz,1.1)})`);gr.addColorStop(1,'rgba(255,210,90,0)');ctx.fillStyle=gr;ctx.fillRect(0,0,W,H)}
 const n=Math.round(rain*260);
 if(n>0){ctx.strokeStyle=`rgba(225,238,255,${.4+.35*rain})`;ctx.lineWidth=2.4*u+1;ctx.lineCap='round';ctx.beginPath();
  for(let q=0;q<n;q++){const r=R[q];r.y+=(1.1+r.s)*dt*1.5;if(r.y>1.05){r.y=-.05;r.x=Math.random()}
   const x=r.x*(W+200)-100+wind*40*Math.sin(t*1.7),y=r.y*H,l=16*r.s*u+8;ctx.moveTo(x,y);ctx.lineTo(x-wind*.4*l-3,y-l)}
  ctx.stroke()}
 flame(cx,by,size,wind);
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
 if(d<=0){cd.textContent='Feliz 2027! 🔥';return}
 const s=Math.floor(d/1000),pl=(n,a,b)=>n+' '+(n===1?a:b);cd.textContent=pl(Math.floor(s/86400),'dia','dias')+', '+pl(Math.floor(s%86400/3600),'hora','horas')+', '+pl(Math.floor(s%3600/60),'minuto','minutos')+' e '+pl(s%60,'segundo','segundos')}
tick();setInterval(tick,1000);
