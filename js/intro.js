// Carta de abertura: toque (ou role/deslize) para abrir o envelope e entrar na história.
// O toque também liga a música (js/music.js escuta o primeiro toque na tela).
(function(){
const el=document.getElementById('carta');if(!el)return;
let opened=false;
function open(){
 if(opened)return;opened=true;
 el.classList.add('open');                                   // aba abre e a carta sobe
 setTimeout(()=>el.classList.add('grow'),1700);              // a câmera entra na carta
 setTimeout(()=>el.classList.add('done'),2700);              // some, revelando a primeira tela
 setTimeout(()=>el.remove(),3800)}
el.addEventListener('click',open);
el.addEventListener('keydown',e=>{if(e.key==='Enter'||e.key===' '){e.preventDefault();open()}});
el.addEventListener('wheel',open,{passive:true});
el.addEventListener('touchmove',open,{passive:true});
})();
