(function(){var cv=document.getElementById('sky');if(!cv)return;var cx=cv.getContext('2d'),W,H,P=[];
function size(){W=cv.width=innerWidth;H=cv.height=innerHeight}size();addEventListener('resize',size);
var cols=['rgba(224,69,95,','rgba(250,243,227,','rgba(220,192,122,'];
for(var i=0;i<100;i++)P.push({x:Math.random(),y:Math.random(),r:Math.random()*2.2+.6,s:Math.random()*.00025+.00008,o:Math.random()*.55+.25,c:cols[i%3],ph:Math.random()*6.28,star:i%6==0});
(function tick(t){cx.clearRect(0,0,W,H);for(var i=0;i<P.length;i++){var p=P[i];p.y-=p.s;if(p.y<-.02)p.y=1.02;
var a=p.o*(.55+.45*Math.sin(t*.0015+p.ph)),X=p.x*W,Y=p.y*H;cx.fillStyle=p.c+a+')';
if(p.star){var r=p.r*2.2;cx.beginPath();cx.moveTo(X,Y-r);cx.lineTo(X+r*.25,Y);cx.lineTo(X,Y+r);cx.lineTo(X-r*.25,Y);cx.fill();cx.beginPath();cx.moveTo(X-r,Y);cx.lineTo(X,Y+r*.25);cx.lineTo(X+r,Y);cx.lineTo(X,Y-r*.25);cx.fill()}
else{cx.beginPath();cx.arc(X,Y,p.r,0,6.28);cx.fill()}}requestAnimationFrame(tick)})(0)})();
(function(){var n=document.querySelector('.topbar');addEventListener('scroll',function(){n.classList.toggle('scrolled',scrollY>40)},{passive:true})})();
(function(){var b=document.querySelector('.menu-btn'),m=document.getElementById('menu');if(!b)return;b.onclick=function(){b.classList.toggle('open');m.classList.toggle('open')};m.querySelectorAll('a').forEach(function(a){a.addEventListener('click',function(){b.classList.remove('open');m.classList.remove('open')})})})();
(function(){var m=document.getElementById('marq');if(m)m.innerHTML+=m.innerHTML})();
(function(){var io=new IntersectionObserver(function(es){es.forEach(function(e){if(e.isIntersecting){e.target.classList.add('in');io.unobserve(e.target)}})},{threshold:.12});
document.querySelectorAll('.reveal:not(.in)').forEach(function(el){io.observe(el)});
var cio=new IntersectionObserver(function(es){es.forEach(function(e){if(!e.isIntersecting)return;cio.unobserve(e.target);var el=e.target,end=+el.dataset.count,t0=null;
function step(ts){if(!t0)t0=ts;var p=Math.min((ts-t0)/1600,1);el.textContent=Math.round(end*(1-Math.pow(1-p,3))).toLocaleString();if(p<1)requestAnimationFrame(step)}requestAnimationFrame(step)})},{threshold:.6});
document.querySelectorAll('.count').forEach(function(el){cio.observe(el)})})();
