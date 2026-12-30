// Opens and closes the letters, changes colours, and runs the buttons and the form.

// colour themes: name, pixels, header, header text, then one colour for each letter
const THEMES=[['Planner','#151316','#151316','#f3efe9','#ff5d6c #ffb938 #35c795 #73b7ff #ab93ff #f3e9dc'],['Sunset','#26101c','#26101c','#ffe9d6','#ffd668 #ffb45e #ff936c #ff8296 #ec92c8 #c7a5f2'],['Sea','#0c1d2b','#0c1d2b','#dcf3ef','#dcf3ef #ace5dd #79d1d2 #68bbdf #8badef #bab4f6'],['Paper','#1a1816','#1a1816','#f5f2ec','#f5f2ec #e7e2d9 #d8d1c5 #c9c0b1 #bab09e #ff5d6c'],['Night','#f5e9da','#0d0c10','#f5e9da','#4a1c2c #4a3314 #14403a #1b3357 #35245c #232228']];
let th=0;function paint(i,keep){th=(i+THEMES.length)%THEMES.length;document.documentElement.toggleAttribute('data-night',THEMES[th][0]=='Night');const [n,ink,hb,ht,c]=THEMES[th],cs=c.split(' '),st=document.documentElement.style;st.setProperty('--ink',ink);st.setProperty('--hb',hb);st.setProperty('--ht',ht);
 document.querySelectorAll('.door').forEach((d,k)=>d.style.setProperty('--c',cs[k]));$('#pal span').innerHTML=cs.map(x=>`<i style="background:${x}"></i>`).join('');$('#pal b').textContent=n;if(keep)try{localStorage.setItem('fardin-colours',th)}catch(e){}}
const $=s=>document.querySelector(s),box=$('#doors'),calm=matchMedia('(prefers-reduced-motion:reduce)').matches,phone=matchMedia('(max-width:820px)');
// a small letter is five by seven; each of its squares becomes four pixels on a 14 by 14 grid
const letter=g=>g.split('/').flatMap((r,y)=>[...r].flatMap((c,x)=>c=='#'?[[x*2+2,y*2],[x*2+3,y*2],[x*2+2,y*2+1],[x*2+3,y*2+1]]:[])),picture=g=>g.split('/').flatMap((r,y)=>[...r].flatMap((c,x)=>c=='#'?[[x,y]]:[]));
box.innerHTML=DOORS.map(([l,c,s,t,a,b],i)=>`<section class="door" id="${l}" style="--c:${c}"><button class="knob" aria-expanded="false" aria-label="${l}, ${s}"></button><canvas class="scene" aria-hidden="true"></canvas><div class="art" aria-hidden="true"></div><p class="name" aria-hidden="true"><span>${s}</span></p><button class="close" aria-label="Close and show all letters">Close</button><div class="room"><div><div class="top"><h2 tabindex="-1">${t}</h2><div>${a}</div></div>${b}</div></div></section>`).join('');
const doors=[...document.querySelectorAll('.door')].map((el,i)=>{const L=letter(DOORS[i][6]),P=picture(DOORS[i][7]),n=Math.max(L.length,P.length),art=el.querySelector('.art');
 art.innerHTML=Array.from({length:n},(_,k)=>`<i style="--n:${k}"></i>`).join('');const px=[...art.children],at=(S,k)=>S[Math.floor(k*S.length/n)];
 return {el,draw(kind){px.forEach((p,k)=>{const [x,y]=kind=='mix'?[Math.random()*30-8,Math.random()*30-8]:at(kind=='picture'?P:L,k);p.style.setProperty('--x',x);p.style.setProperty('--y',y)})}}});

// new visitors see this theme first; after that, the one they chose
const FIRST=THEMES.findIndex(t=>t[0]=='Sea');
try{paint(+(localStorage.getItem('fardin-colours')??FIRST))}catch(e){paint(FIRST)}
$('#hello').onclick=()=>go('N');
$('#pal').onclick=()=>{paint(th+1,true);inkOf();scene()};

let now=null;
const cans=[...document.querySelectorAll('.scene')];let clock=0,inkRGB='21,19,22',lightA=1,tone=1;
function size(){const small=phone.matches,H=small?560:box.clientHeight,
  // the biggest square size at which every word still fits its door
  cell=small?3:Math.max(3,Math.min(9,Math.floor(innerWidth/6/37.9),Math.floor(H/112))),Wd=small?innerWidth:Math.max(innerWidth-84*5,innerWidth/6),band=Math.max(92,(innerHeight-56)/6),art=Math.min(innerWidth*.134,innerHeight*.44)/cell;
 cans.forEach(c=>{const W=Math.ceil(Wd/cell),h=Math.ceil(H/cell),V=small?Math.floor(band/cell):h,T=h-V;c.width=W;c.height=h;c.style.width=W*cell+'px';c.style.height=h*cell+'px';
  // on phones the picture sits between the letter and its label
  c.g={W,H:h,V,T,small,c:small?Math.round((band-10+innerWidth-150)/2/cell):W>>1,a0:Math.round(h/2-art/2),b0:Math.round(h/2+art/2),b1:h-Math.ceil(74/cell)-1}});scene()}
function scene(){cans.forEach((c,i)=>{const x=c.getContext('2d'),put=(rgb,m)=>(a,b,w,h,al)=>{x.fillStyle=`rgba(${rgb},${Math.min(1,al*m)})`;x.fillRect(a,b,w,h)};x.clearRect(0,0,c.width,c.height);const own=getColor(i),open=box.classList.contains('open'),is=doors[i].el==(now&&now.el);
 if(c.g.small?is:open)return;SCENES[DOORS[i][0]]({x:c.g.c,y:c.g.small?c.g.T+Math.round(c.g.V/2):Math.round((c.g.T+c.g.a0)/2)+1,t:clock,k:put(inkRGB,tone),l:put('255,255,255',lightA),p:put(own,1)})})}
const getColor=i=>{const h=THEMES[th][4].split(' ')[i];return [1,3,5].map(n=>parseInt(h.slice(n,n+2),16)).join()};
function inkOf(){const h=THEMES[th][1],night=THEMES[th][0]=='Night';inkRGB=[1,3,5].map(i=>parseInt(h.slice(i,i+2),16)).join();lightA=night?.3:1;tone=1}


function show(id){now=doors.find(d=>d.el.id==id)||null;box.classList.toggle('open',!!now);doors.forEach(d=>{const is=d==now;d.el.classList.toggle('is',is);d.el.querySelector('.knob').setAttribute('aria-expanded',is);d.draw(is?'picture':'letter');d.el.querySelector('.art').style.marginTop='';if(is)d.el.querySelector('.room').scrollTop=0});
 $('#tip').textContent=now?'Pick another letter':'Open a letter';scene();if(now&&now.el.id=='A')setTimeout(reveal,calm?0:560);if(now){now.el.querySelector('h2').focus({preventScroll:true});if(phone.matches)now.el.scrollIntoView({behavior:calm?'auto':'smooth',block:'start'})}}
const go=id=>{if(id)location.hash=id;else{const l=now&&now.el;history.pushState(null,'',location.pathname+location.search);show();if(l)l.querySelector('.knob').focus({preventScroll:true,focusVisible:false})}};
doors.forEach(d=>{const k=d.el.querySelector('.knob');k.onclick=()=>go(d.el.id);d.el.querySelector('.close').onclick=()=>go();
 // the picture scrolls away with the page inside the door
 const rm=d.el.querySelector('.room'),ar=d.el.querySelector('.art');rm.onscroll=()=>{ar.style.marginTop=d==now?-rm.scrollTop+'px':''};
 // pointing at a letter turns it into its picture
 k.onpointerenter=e=>{if(e.pointerType=='mouse')d.draw('picture')};k.onpointerleave=()=>{if(d!=now)d.draw('letter')};k.onfocus=()=>{if(k.matches(':focus-visible'))d.draw('picture')};k.onblur=()=>{if(d!=now)d.draw('letter')}});
const tabs=[...document.querySelectorAll('.list [role=tab]')],choose=(i,f)=>{tabs.forEach((t,k)=>{t.setAttribute('aria-selected',k==i);t.tabIndex=k==i?0:-1});$('#stage').innerHTML=stage(i);$('#stage').setAttribute('aria-labelledby','pt'+i);if(f)tabs[i].focus()};
tabs.forEach((t,i)=>{t.onclick=()=>choose(i);t.onkeydown=e=>{const d={ArrowDown:1,ArrowRight:1,ArrowUp:-1,ArrowLeft:-1}[e.key];if(d){e.preventDefault();choose((i+d+tabs.length)%tabs.length,true)}}});
document.querySelectorAll('[data-obj]').forEach((b,i,all)=>b.onclick=()=>{all.forEach(x=>{x.classList.toggle('on',x==b);x.setAttribute('aria-pressed',x==b)});$('.bub').innerHTML=answer(DESK[i])});
// the photo arrives as big pixels and sharpens, each time About me opens
const reveal=()=>{const im=$('.photo img'),c=$('.photo canvas'),x=c.getContext('2d');if(calm||!im.complete||!im.naturalWidth)return;const b=im.getBoundingClientRect(),q=Math.max(b.width/720,b.height/900),sw=b.width/q,sh=b.height/q;let i=0;const go=()=>{const n=[9,14,22,36,60][i++];if(!n||!now||now.el.id!='A'){c.style.opacity=0;return}c.width=n;c.height=Math.max(1,Math.round(n*b.height/b.width));x.drawImage(im,(720-sw)/2,(900-sh)*.22,sw,sh,0,0,c.width,c.height);c.style.opacity=1;setTimeout(go,170)};go()};
// pictures in Documents change every 4 seconds; a square jumps to its picture, then they carry on
document.querySelectorAll('.show').forEach(b=>{const a=[...b.querySelectorAll('.pics a')],d=[...b.querySelectorAll('[data-pic]')];if(a.length<2)return;let at=0,timer;
 const go=n=>{at=n%a.length;a.forEach((x,i)=>{x.classList.toggle('on',i==at);x.inert=i!=at});d.forEach((x,i)=>x.setAttribute('aria-current',i==at))},play=()=>{clearInterval(timer);if(!calm)timer=setInterval(()=>{if(!document.hidden&&now&&now.el.contains(b))go(at+1)},4000)};
 d.forEach((x,i)=>x.onclick=()=>{go(i);play()});play()});
let step=0;const light=()=>{document.querySelectorAll('.flow,.steps').forEach(f=>[...f.children].forEach((l,i,a)=>l.classList.toggle('on',i==step%a.length)));step++};light();if(!calm)setInterval(()=>{if(!document.hidden&&now)light()},1100);
$('#ask').addEventListener('submit',e=>{e.preventDefault();const f=e.target.elements,name=f.name.value.trim(),msg=f.msg.value.trim();for(const x of [f.name,f.msg])if(!x.value.trim()){x.value='';x.reportValidity();return}
 const text=`Hi Fardin, I’m ${name}. It’s about ${f.topic.value.toLowerCase()}.\n\n${msg}`,mail=CONTACT[0][2]+'?subject='+encodeURIComponent('Message from '+name)+'&body='+encodeURIComponent(text);
 window.open(`https://wa.me/${WHATSAPP}?text=${encodeURIComponent(text)}`,'_blank','noopener');$('#sent').innerHTML='WhatsApp is opening with your message. Press send there. <a>No WhatsApp? Email it</a>';$('#sent a').href=mail});
document.addEventListener('click',async e=>{const b=e.target.closest('.copy');if(!b)return;let ok=true;try{await navigator.clipboard.writeText(b.dataset.copy)}catch(x){const t=document.createElement('textarea');t.value=b.dataset.copy;b.after(t);t.select();ok=document.execCommand('copy');t.remove()}b.textContent=ok?'Copied':'Select it';setTimeout(()=>b.textContent='Copy',1600)});
addEventListener('hashchange',()=>show(location.hash.slice(1)));addEventListener('popstate',()=>show(location.hash.slice(1)));
addEventListener('keydown',e=>{if(e.key=='Escape'&&now)go();else if(!e.ctrlKey&&!e.metaKey&&!e.altKey&&!e.target.closest('input,textarea')&&/^[fardin]$/i.test(e.key))go(e.key.toUpperCase())});
inkOf();size();addEventListener('resize',size);phone.addEventListener('change',size);
// the scenes move a few steps a second, like an old game, and rest when the page is hidden
if(!calm)setInterval(()=>{if(!document.hidden){clock++;scene()}},140);

// the pixels fly together into the name when the page opens
if(calm)show(location.hash.slice(1));else{doors.forEach(d=>d.draw('mix'));setTimeout(()=>show(location.hash.slice(1)),120)}
