const reveal=new IntersectionObserver(es=>es.forEach(e=>{if(!e.isIntersecting)return;e.target.classList.add('in');reveal.unobserve(e.target)}),{threshold:.08});
$$('.r').forEach((el,i)=>{el.style.transitionDelay=(i%4)*80+'ms';reveal.observe(el);el.addEventListener('transitionend',()=>el.style.transitionDelay='',{once:true})});
const count=new IntersectionObserver(es=>es.forEach(e=>{if(!e.isIntersecting)return;count.unobserve(e.target);const el=e.target,end=+el.dataset.n,t0=performance.now();
const step=t=>{const k=Math.max(0,Math.min(1,(t-t0)/1600));el.textContent=Math.round(end*k);if(k<1)requestAnimationFrame(step)};if(!calm)requestAnimationFrame(step)}));
$$('[data-n]').forEach(el=>count.observe(el));
const spy=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting)$$('header nav a').forEach(a=>a.classList.toggle('on',a.hash==='#'+e.target.id))}),{rootMargin:'-40% 0px -55%'});
$$('main section').forEach(s=>spy.observe(s));
const hero=$('#home'),bg=$('#home>img'),cv=$('canvas'),c=cv.getContext('2d');
if(!calm){let seen=true;new IntersectionObserver(e=>seen=e[0].isIntersecting).observe(hero);
const size=()=>{cv.width=hero.clientWidth;cv.height=hero.clientHeight};size();addEventListener('resize',size);
const dots=Array.from({length:innerWidth<700?35:80},()=>({x:Math.random(),y:Math.random(),v:Math.random()*.00025+.00005}));
let mx=-999,my=-999;hero.addEventListener('pointermove',e=>{const r=hero.getBoundingClientRect();mx=e.clientX-r.left;my=e.clientY-r.top});
const link=(x,y,X,Y,max)=>{const d=Math.hypot(x-X,y-Y);if(d<max){c.globalAlpha=1-d/max;c.beginPath();c.moveTo(x,y);c.lineTo(X,Y);c.stroke()}};
const draw=t=>{if(seen){c.clearRect(0,0,cv.width,cv.height);c.strokeStyle=c.fillStyle='#3fd8ff';
const q=dots.map(d=>{d.y=(d.y-d.v+1)%1;return[d.x*cv.width,d.y*cv.height]});
q.forEach(([x,y],i)=>{for(let j=i+1;j<q.length;j++)link(x,y,...q[j],110);link(x,y,mx,my,180);c.globalAlpha=.8;c.fillRect(x,y,2,2)});
c.globalAlpha=.25;for(let i=0;i<3;i++){c.beginPath();c.arc(cv.width*.74,cv.height*.3,((t||0)/12+i*110)%330,0,7);c.stroke()}c.globalAlpha=1;
bg.style.translate=`0 ${scrollY*.15}px`;bg.style.scale=1.1+Math.sin((t||0)/6000)*.04}requestAnimationFrame(draw)};draw()}

// v2: scroll storytelling
$$('main h2').forEach(h=>{h.setAttribute('aria-label',h.textContent);h.innerHTML=h.textContent.split(' ').map((w,i)=>`<span class="w" aria-hidden="true"><span style="transition-delay:${i*90}ms">${w}</span></span>`).join(' ')});
const seenIO=new IntersectionObserver(es=>es.forEach(e=>e.isIntersecting&&e.target.classList.add('seen')),{rootMargin:'0px 0px -20%'});$$('main section').forEach(s=>seenIO.observe(s));
const ms=$('#milestones'),rail=$('.rail',ms),years=$$('.card',rail);
let pinned=false,travel=0;
const layout=()=>{pinned=!calm&&innerWidth>1000&&innerHeight>600;ms.classList.toggle('pin',pinned);
if(pinned){if(!$('.track',ms)){const t=document.createElement('div');t.className='track';t.append(...ms.childNodes);ms.append(t);$('p',ms).textContent='Keep scrolling to travel the timeline.'}travel=Math.max(0,rail.scrollWidth-rail.parentElement.clientWidth+innerWidth*.12);ms.style.height=innerHeight+travel+'px'}else{ms.style.height='';rail.style.translate=''}onScroll()};
function onScroll(){const max=document.documentElement.scrollHeight-innerHeight;$('#progress').style.transform=`scaleX(${scrollY/max})`;
if(pinned){const k=Math.max(0,Math.min(1,-ms.getBoundingClientRect().top/travel||0));rail.style.translate=`${-k*travel}px 0`;years.forEach((y,i)=>y.classList.toggle('lit',i<=Math.round(k*(years.length-1))))}
if(!calm&&scrollY<innerHeight){const k=scrollY/innerHeight,t=$('#home>div');t.style.opacity=1-k*1.2;t.style.translate=`0 ${-k*80}px`}}
addEventListener('scroll',onScroll,{passive:true});addEventListener('resize',layout);layout();
