const $=(s,p=document)=>p.querySelector(s),$$=(s,p=document)=>[...p.querySelectorAll(s)];
const calm=matchMedia('(prefers-reduced-motion: reduce)').matches;
const loader=$('#loader'),pct=$('b',loader);let n=0;
const timer=setInterval(()=>{n=Math.min(100,n+4);pct.textContent=n+'%';if(n===100){clearInterval(timer);loader.classList.add('done')}},calm?0:35);
const menu=$('#menu'),nav=$('header nav');
const setMenu=o=>{nav.classList.toggle('open',o);menu.setAttribute('aria-expanded',o)};
menu.onclick=()=>setMenu(!nav.classList.contains('open'));nav.onclick=()=>setMenu(false);
