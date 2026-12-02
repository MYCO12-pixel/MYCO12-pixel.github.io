(()=>{const c=document.getElementById('sparkle');if(!c)return;const x=c.getContext('2d');let w,h,p=[];
function r(){w=c.width=innerWidth;h=c.height=innerHeight}addEventListener('resize',r);r();
const cols=['#ffffff','#d4af37','#ffd1d8','#f5ecd7','#e8475f'];
for(let i=0;i<70;i++)p.push({x:Math.random()*w,y:Math.random()*h,s:Math.random()*2.4+.6,v:Math.random()*.4+.1,c:cols[i%5],t:Math.random()*6});
(function f(){x.clearRect(0,0,w,h);for(const q of p){q.y-=q.v;q.t+=.05;if(q.y<-5){q.y=h+5;q.x=Math.random()*w}
x.globalAlpha=.4+.6*Math.abs(Math.sin(q.t));x.fillStyle=q.c;x.beginPath();x.moveTo(q.x,q.y-q.s*2);x.lineTo(q.x+q.s*.6,q.y);x.lineTo(q.x,q.y+q.s*2);x.lineTo(q.x-q.s*.6,q.y);x.fill();x.beginPath();x.moveTo(q.x-q.s*2,q.y);x.lineTo(q.x,q.y+q.s*.6);x.lineTo(q.x+q.s*2,q.y);x.lineTo(q.x,q.y-q.s*.6);x.fill()}requestAnimationFrame(f)})()})();
const mb=document.querySelector('.menu-btn'),mn=document.getElementById('menu');
if(mb){mb.onclick=()=>{mb.classList.toggle('open');mn.classList.toggle('open')};mn.querySelectorAll('a').forEach(a=>a.onclick=()=>{mb.classList.remove('open');mn.classList.remove('open')})}
