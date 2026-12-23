if(!calm&&matchMedia('(pointer:fine)').matches){
const cur=$('#cursor');
addEventListener('pointermove',e=>{cur.style.transform=`translate(${e.clientX}px,${e.clientY}px)`;const h=$('#home'),r=h.getBoundingClientRect();h.style.setProperty('--x',e.clientX-r.left+'px');h.style.setProperty('--y',e.clientY-r.top+'px')});
const follow=(sel,fn)=>$$(sel).forEach(el=>{el.addEventListener('pointermove',e=>{const r=el.getBoundingClientRect();el.style.transform=fn((e.clientX-r.left)/r.width-.5,(e.clientY-r.top)/r.height-.5)});el.addEventListener('pointerleave',()=>el.style.transform='')});
follow('.btn',(x,y)=>`translate(${x*14}px,${y*10}px)`);
follow('.svc,.proj',(x,y)=>`perspective(800px) rotateX(${-y*7}deg) rotateY(${x*7}deg)`);
}
const modal=$('#modal'),body=$('div',modal);
$$('.proj').forEach(p=>p.onclick=()=>{const d=p.dataset;body.innerHTML=`<figure>${$('figure',p).innerHTML}</figure><h3>${$('h3',p).textContent}</h3><p>${d.d}</p><p><strong>Owner:</strong> ${d.own}<br><strong>Project period:</strong> ${d.per}</p>`;modal.showModal()});
modal.onclick=e=>{if(e.target===modal||e.target.closest('button'))modal.close()};

const find=$('#find');
find.oninput=()=>{const q=find.value.trim().toLowerCase();let any=false;
$$('#details details').forEach(d=>{const head=$('summary',d).textContent.toLowerCase().includes(q);let hit=false;$$('li',d).forEach(li=>{li.hidden=!(head||li.textContent.toLowerCase().includes(q));if(!li.hidden)hit=true});d.hidden=!hit;d.open=!!q&&hit;any=any||hit});
$('#none').hidden=any};
