/* New Era core: layered technology ecosystem (PDF pages 15-17).
   DATA: [category, scope, icon, "logo:Vendor:Country,..."]. LAYERS: [division, colour, category indexes], top first. */
(()=>{
const DATA=[
['Networking','Switches, routers, SD-WAN, network infrastructure','M12 4v6M5 20v-5h14v5M12 10v5','huawei:Huawei:China,ruijie:Ruijie:China,hpearuba:HPE Aruba:USA,cisco:Cisco:USA'],
['Wireless & WLAN','Access points, controllers, Wi-Fi solutions','M3 9a13 13 0 0118 0M6 13a9 9 0 0112 0M9 16a5 5 0 016 0M12 20h.01','huaweiw:Huawei:China,ruijiew:Ruijie:China,aruba:Aruba:USA'],
['Servers & Data Center','Servers, storage, virtualization, HCI','M4 4h16v6H4zM4 14h16v6H4zM8 7h.01M8 17h.01','hpe:HPE:USA,dell:Dell:USA,lenovo:Lenovo:China'],
['Cyber Security','Next-gen firewall, endpoint, UTM, secure access','M12 3l8 3v6c0 5-4 8-8 9-4-1-8-4-8-9V6z','fortinet:Fortinet:USA,paloalto:Palo Alto:USA,sophos:Sophos:UK'],
['CCTV & Surveillance','IP cameras, NVR/DVR, video analytics','M3 7l14 4-2 6-12-4zM17 12l4 1-1 4-4-1M6 15v5H3','hikvision:Hikvision:China,dahua:Dahua:China,bosch:Bosch:Germany,axis:Axis:Sweden'],
['Access Control & Intercom','Biometric, card readers, intercom, door entry','M6 21V3h12v18M14 12h.01M3 21h18','suprema:Suprema:South Korea,hid:HID:USA,rbh:RBH Access:Canada,intercall:Intercall:UK'],
['Public Address','PA systems, speakers, amplifiers','M4 9h4l6-5v16l-6-5H4zM18 8a6 6 0 010 8','toa:TOA:Japan,fbt:FBT:Italy,avaya:Avaya:USA,grandstream:Grandstream:USA'],
['Passive Infrastructure','Cabling, racks, patch panels, accessories','M4 7l8-4 8 4-8 4zM4 12l8 4 8-4M4 17l8 4 8-4','legrand:Legrand:France,panduit:Panduit:USA,datwyler:Dätwyler:Switzerland,prolink:Prolink:Singapore'],
['Fire Alarm','Detection, alarm, life safety','M12 3c1 5 6 6 6 12a6 6 0 01-12 0c0-3 2-5 3-6 0 3 1 4 2 4 2-2 0-6 1-10z','apollo:Apollo:UK,cooper:Cooper:UK,simplex:Simplex:USA'],
['Other Solutions','Network infrastructure, power, physical security and more','M12 8a4 4 0 100 8 4 4 0 000-8M12 2v4M12 18v4M2 12h4M18 12h4M5 5l3 3M16 16l3 3M19 5l-3 3M8 16l-3 3','tera:TERA (Server):South Korea,cooper:Cooper:UK,apollo:Apollo:UK,simplex:Simplex:USA']];
const LAYERS=[['Communication and specialist','#c9e8ff',[6,9]],['Security and life safety','#7aa8ff',[4,5,8]],['Compute and cyber defence','#3fd8ff',[2,3]],['Connectivity','#1f8bff',[0,1,7]]];
const root=$('#ecosystem'),rail=$('.eco-rail',root),world=$('.eco-world',root),stack=$('.eco-stack',root),deck=$('.eco-deck',root),crumb=$('.eco-crumb',root),scene=$('.eco-scene',root);
const list=c=>DATA[c][3].split(',').map(v=>v.split(':'));
const chip=([f,n,cn],i,full)=>`<button class="v" data-v="${n}" style="--i:${i}" ${full?'':'tabindex="-1"'}><img src="assets/images/v-${f}.webp" alt="${full?'':n}">${full?`<b>${n}</b><small>${cn}</small>`:''}</button>`;
let layer=-1,cat=-1,brand='';
rail.innerHTML=`<button data-l="-1">Whole ecosystem<span>All four layers</span></button>`+LAYERS.map(([n,col,cs],l)=>`<button data-l="${l}" style="--c:${col}">${n}<span>${cs.map(c=>DATA[c][0]).join(', ')}</span></button>`).join('');
stack.innerHTML=LAYERS.map(([n,col,cs],l)=>`<div class="slab s${l}" data-l="${l}" style="--c:${col};--l:${l}">${cs.map(c=>`<div><h4>${DATA[c][0]}</h4><p>${list(c).map((v,i)=>chip(v,i)).join('')}</p></div>`).join('')}</div>`).join('');
// Illustrative motion scenes, one per category (same order as DATA). viewBox 400x110
const W=d=>`<path class="w" pathLength="100" d="${d}"/><path class="f" pathLength="100" d="${d}"/>`;
const C=(x,y,r=4,k='n',i=0)=>`<circle class="${k}" cx="${x}" cy="${y}" r="${r}" style="--i:${i}"/>`;
const R=(x,y,w,h,k='b',i=0)=>`<rect class="${k}" x="${x}" y="${y}" width="${w}" height="${h}" rx="3" style="--i:${i}"/>`;
const many=(n,f)=>Array.from({length:n},(_,i)=>f(i)).join('');
const SCENE=[
 ()=>W('M30 80L110 25L200 60L290 20L370 75')+W('M30 80L200 60L370 75')+W('M110 25L290 20')+[[30,80],[110,25],[200,60],[290,20],[370,75]].map(([x,y],i)=>C(x,y,6,'n',i)).join(''),
 ()=>[100,300].map(x=>C(x,78,6)+many(3,i=>`<path class="wave" style="--i:${i}" d="M${x-20-i*16} ${68-i*9}Q${x} ${40-i*18} ${x+20+i*16} ${68-i*9}"/>`)).join('')+W('M106 80Q200 110 294 80'),
 ()=>many(3,r=>R(70+r*105,10,50,92)+many(5,i=>R(78+r*105,18+i*16,34,8,'led',i+r)))+W('M0 40H70M120 40H175M225 40H280M330 40H400')+W('M400 80H330M280 80H225M175 80H120M70 80H0'),
 ()=>`<path class="b" d="M200 12l36 13v27c0 24-17 38-36 46-19-8-36-22-36-46V25z"/>`+many(3,i=>C(200,54,50+i*14,'wave',i))+W('M0 54H164M236 54H400')+`<path class="scan sweep" d="M150 14H250"/>`,
 ()=>[[60,0],[340,1]].map(([x,i])=>`<path class="cone" style="--i:${i};transform-origin:${x}px 18px" d="M${x} 18L${x-55} 100H${x+55}Z"/>`+R(x-13,8,26,15)).join('')+W('M73 15H200V70M327 15H200')+R(180,70,40,28),
 ()=>many(3,i=>R(80+i*110,22,36,66)+R(84+i*110,26,28,58,'door',i)+C(98+i*110,100,3,'led',i))+W('M0 55H80M116 55H190M226 55H300M336 55H400'),
 ()=>`<path class="b" d="M180 46h12l16-14v46l-16-14h-12z"/>`+many(4,i=>C(198,55,18+i*15,'wave',i))+[30,340].map(x=>R(x,15,32,24)+R(x,72,32,24)).join('')+W('M180 55C120 55 120 27 62 27M180 55C120 55 120 84 62 84M212 55C270 55 270 27 340 27M212 55C270 55 270 84 340 84'),
 ()=>R(10,25,36,62)+many(4,i=>R(16,32+i*13,24,6,'led',i))+[20,48,76].map((y,i)=>W(`M46 ${40+i*16}H${110+i*18}V${y}H360`)+R(360,y-7,20,14)).join(''),
 ()=>many(5,i=>C(50+i*75,26,7,'n warm',i)+C(50+i*75,26,22,'wave warm',i))+W('M50 33V70H350V33M125 33V70M200 33V94M275 33V70')+R(175,88,50,20,'b warm'),
 ()=>C(200,55,44,'orbit')+C(200,55,14,'b')+[[60,25],[60,85],[340,25],[340,85]].map(([x,y],i)=>W(`M200 55L${x} ${y}`)+R(x-9,y-9,18,18,'b',i)).join('')];
const layerOf=c=>LAYERS.findIndex(l=>l[2].includes(c));
const wires=c=>{const v=list(c),n=v.length;return`<svg class="wires" viewBox="0 0 400 46" preserveAspectRatio="none" aria-hidden="true">${v.map((x,k)=>`<g data-w="${x[1]}">${W(`M200 0C200 26 ${(k+.5)*400/n} 18 ${(k+.5)*400/n} 46`)}</g>`).join('')}</svg>`};
const panel=document.createElement('aside');panel.className='eco-panel';panel.hidden=true;panel.setAttribute('aria-live','polite');root.append(panel);
const watch=new IntersectionObserver(es=>es.forEach(e=>{e.target.classList.toggle('seen',e.isIntersecting);if(e.isIntersecting)e.target.classList.add('live')}),{threshold:.2});
const render=()=>{
 $$('button',rail).forEach(b=>b.setAttribute('aria-pressed',+b.dataset.l===layer));
 $$('.slab',stack).forEach((s,l)=>{s.classList.toggle('on',l===layer);s.classList.toggle('off',layer>=0&&l!==layer)});
 world.classList.toggle('open',layer>=0);
 crumb.textContent=['New Era',layer>=0&&LAYERS[layer][0],cat>=0&&DATA[cat][0]].filter(Boolean).join(' / ');
 const groups=layer<0?LAYERS:[LAYERS[layer]];
 watch.disconnect();
 deck.innerHTML=groups.map(([n,col,cs])=>`<h3 style="--c:${col}">${n}</h3>`+cs.filter(c=>cat<0||c===cat).map(c=>`<article class="blade${cat===c?' focus':''}" style="--c:${col}"><button class="cat" data-c="${c}" aria-expanded="${cat===c}">${DATA[c][0]}<span>${DATA[c][1]}</span></button><svg class="viz" viewBox="0 0 400 110" aria-hidden="true">${SCENE[c]()}</svg>${wires(c)}<div class="vendors" style="--n:${list(c).length}">${list(c).map((v,i)=>chip(v,i,true)).join('')}</div></article>`).join('')).join('')+(layer<0?'':`<button class="btn back">${cat<0?'Back to the whole ecosystem':'Back to the layer'}</button>`);
 $$('.blade',deck).forEach(el=>watch.observe(el));
 mark()};
const hot=name=>{root.classList.toggle('trace',!!name);$$('.v',root).forEach(v=>v.classList.toggle('hit',v.dataset.v===name));$$('[data-w]',deck).forEach(g=>g.classList.toggle('hit',g.dataset.w===name));$$('.slab',stack).forEach(s=>s.classList.toggle('linked',!!$('.v.hit',s)))};
const mark=()=>{hot(brand);panel.hidden=!brand;if(!brand)return;
 const at=DATA.map((d,c)=>c).filter(c=>list(c).some(v=>v[1]===brand)),[f,n,country]=list(at[0]).find(v=>v[1]===brand),h=at.length*48;
 panel.innerHTML=`<button class="close" aria-label="Close vendor details">✕</button><img src="assets/images/v-${f}.webp" alt=""><h3>${n}</h3><p>${country}. Listed under:</p><div class="links"><svg viewBox="0 0 50 ${h}" width="50" height="${h}" aria-hidden="true" class="${at.length>1?'shared':''}">${at.map((c,i)=>W(`M0 ${h/2}C25 ${h/2} 25 ${i*48+24} 50 ${i*48+24}`)).join('')}</svg><div>${at.map(c=>`<button data-j="${c}">${DATA[c][0]}</button>`).join('')}</div></div>`};
const go=(l,c=-1)=>{layer=l;cat=c;brand='';render()};
const up=()=>cat>=0?go(layer):go(-1);
root.addEventListener('click',e=>{const t=e.target,v=t.closest('.v'),c=t.closest('.cat'),j=t.closest('[data-j]'),l=t.closest('[data-l]');
 if(t.closest('.close')){brand='';mark()}
 else if(j){const i=+j.dataset.j;go(layerOf(i),i);$('.blade',deck).scrollIntoView({block:'center'})}
 else if(v){brand=brand===v.dataset.v?'':v.dataset.v;const slab=v.closest('.slab');if(slab&&+slab.dataset.l!==layer){layer=+slab.dataset.l;cat=-1;render()}else mark()}
 else if(c){const i=+c.dataset.c;go(layerOf(i),cat===i?-1:i);$(`.cat[data-c="${i}"]`,deck).focus({preventScroll:true});$(`.cat[data-c="${i}"]`,deck).scrollIntoView({block:'nearest'})}
 else if(t.closest('.back'))up();else if(l)go(+l.dataset.l)});
root.addEventListener('keydown',e=>{if(e.key!=='Escape')return;if(brand){brand='';mark()}else if(layer>=0){up();$('[aria-pressed=true]',rail)?.focus()}});
const hover=e=>{const v=e.target.closest('.v');hot(v?v.dataset.v:brand)};deck.addEventListener('pointerover',hover);deck.addEventListener('focusin',hover);deck.addEventListener('pointerleave',()=>hot(brand));
rail.addEventListener('pointerover',e=>{const b=e.target.closest('[data-l]');$$('.slab',stack).forEach((s,l)=>s.classList.toggle('peek',!!b&&+b.dataset.l===l))});
rail.addEventListener('pointerleave',()=>$$('.slab',stack).forEach(s=>s.classList.remove('peek')));
// camera: scroll turns the stack, pointer tilts it
let px=0,py=0;const camera=()=>{if(calm)return;const r=scene.getBoundingClientRect(),k=Math.max(-1,Math.min(1,r.top/innerHeight));stack.style.setProperty('--rz',-14+k*12+px*10+'deg');stack.style.setProperty('--rx',58-py*6+'deg');root.style.setProperty('--sy',r.top*.15+'px')};
addEventListener('scroll',camera,{passive:true});
scene.addEventListener('pointermove',e=>{const r=scene.getBoundingClientRect();px=(e.clientX-r.left)/r.width-.5;py=(e.clientY-r.top)/r.height-.5;camera()});
new IntersectionObserver(([e])=>{if(e.isIntersecting){root.classList.add('built');setTimeout(()=>root.classList.add('ready'),2600)}root.classList.toggle('paused',!e.isIntersecting)},{rootMargin:'0px 0px -20%'}).observe(world);
render();camera();dispatchEvent(new Event('resize'));
})();
