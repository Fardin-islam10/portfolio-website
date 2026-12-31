// Opens and closes the letters, changes colours, and runs the buttons and the form.

const $=s=>document.querySelector(s),box=$('#doors'),calm=matchMedia('(prefers-reduced-motion:reduce)').matches,phone=matchMedia('(max-width:820px)');
// a small letter is five by seven; each of its squares becomes four pixels on a 14 by 14 grid
const letter=g=>g.split('/').flatMap((r,y)=>[...r].flatMap((c,x)=>c=='#'?[[x*2+2,y*2],[x*2+3,y*2],[x*2+2,y*2+1],[x*2+3,y*2+1]]:[])),picture=g=>g.split('/').flatMap((r,y)=>[...r].flatMap((c,x)=>c=='#'?[[x,y]]:[]));
// pictures wait until their letter opens, so the first page stays light
const wait=h=>h.replace(/(<img[^>]*?) src=/g,'$1 data-src='),wake=el=>el.querySelectorAll('img[data-src]').forEach(m=>{m.src=m.dataset.src;m.removeAttribute('data-src')});
box.innerHTML=DOORS.map(([l,s,t,a,b,,,hint],i)=>`<section class="door" id="${l}" style="--c:var(--c${i+1})"><button class="knob" aria-expanded="false" aria-label="${l}, ${s}"></button><canvas class="scene" aria-hidden="true"></canvas><div class="art" aria-hidden="true"></div><p class="name" aria-hidden="true"><span>${s}</span><small>${hint}</small></p><button class="close" aria-label="Close and show all letters">Close</button><div class="room"><div><div class="top"><h2 tabindex="-1">${t}</h2><div>${a}</div></div>${wait(b)}</div></div></section>`).join('');
const doors=[...document.querySelectorAll('.door')].map((el,i)=>{const L=letter(DOORS[i][5]),P=picture(DOORS[i][6]),n=Math.max(L.length,P.length),art=el.querySelector('.art');
 art.innerHTML=Array.from({length:n},(_,k)=>`<i style="--n:${k}"></i>`).join('');const px=[...art.children],at=(S,k)=>S[Math.floor(k*S.length/n)];
 return {el,draw(kind){px.forEach((p,k)=>{const [x,y]=kind=='mix'?[Math.random()*30-8,Math.random()*30-8]:at(kind=='picture'?P:L,k);p.style.setProperty('--x',x);p.style.setProperty('--y',y)})}}});

paint(th);
$('#hello').onclick=()=>go('N');
$('#pal').onclick=()=>{paint(th+1,true);inkOf();scene()};

let now=null;
const cans=[...document.querySelectorAll('.scene')];let clock=0,inkRGB='21,19,22',lightA=1,tone=1;
function size(){const small=phone.matches,H=small?560:box.clientHeight,
  // the biggest square size at which every word still fits its door
  cell=small?3:Math.max(3,Math.min(9,Math.floor(innerWidth/6/37.9),Math.floor(H/112))),Wd=small?innerWidth:Math.max(innerWidth-84*5,innerWidth/6),band=doors.find(d=>!d.el.classList.contains('is')).el.clientHeight,art=Math.min(innerWidth*.134,innerHeight*.44)/cell;
 cans.forEach(c=>{const W=Math.ceil(Wd/cell),h=Math.ceil(H/cell),V=small?Math.floor(band/cell):h,T=h-V;c.width=W;c.height=h;c.style.width=W*cell+'px';c.style.height=h*cell+'px';
  // on phones the picture sits between the letter and its label
  c.g={W,H:h,V,T,small,c:small?Math.round((band-10+innerWidth-172)/2/cell):W>>1,a0:Math.round(h/2-art/2),b0:Math.round(h/2+art/2),b1:h-Math.ceil(74/cell)-1}});scene()}
function scene(){cans.forEach((c,i)=>{const x=c.getContext('2d'),put=(rgb,m)=>(a,b,w,h,al)=>{x.fillStyle=`rgba(${rgb},${Math.min(1,al*m)})`;x.fillRect(a,b,w,h)};x.clearRect(0,0,c.width,c.height);const own=getColor(i),open=box.classList.contains('open'),is=doors[i].el==(now&&now.el);
 if(c.g.small?is:open)return;SCENES[DOORS[i][0]]({x:c.g.c,y:c.g.small?c.g.T+Math.round(c.g.V/2):Math.round((c.g.T+c.g.a0)/2)+1,t:clock,k:put(inkRGB,tone),l:put('255,255,255',lightA),p:put(own,1)})})}
const getColor=i=>{const h=THEMES[th][4].split(' ')[i];return [1,3,5].map(n=>parseInt(h.slice(n,n+2),16)).join()};
function inkOf(){const h=THEMES[th][1],night=THEMES[th][0]=='Night';inkRGB=[1,3,5].map(i=>parseInt(h.slice(i,i+2),16)).join();lightA=night?.3:1;tone=1}


function show(id){now=doors.find(d=>d.el.id==id)||null;if(now)wake(now.el);box.classList.toggle('open',!!now);document.body.classList.toggle('inside',!!now);size();doors.forEach(d=>{const is=d==now;d.el.classList.toggle('is',is);d.el.querySelector('.knob').setAttribute('aria-expanded',is);d.draw(is?'picture':'letter');d.el.querySelector('.art').style.marginTop='';if(is)d.el.querySelector('.room').scrollTop=0});
 $('#tip').textContent=now?'Pick another letter':'Open a letter';scene();if(now&&now.el.id=='A')setTimeout(reveal,calm?0:560);if(now){now.el.querySelector('h2').focus({preventScroll:true});if(phone.matches)now.el.scrollIntoView({behavior:calm?'auto':'smooth',block:'start'})}}
const go=id=>{if(id)location.hash=id;else{const l=now&&now.el;history.pushState(null,'',location.pathname+location.search);show();if(l)l.querySelector('.knob').focus({preventScroll:true,focusVisible:false})}};
doors.forEach(d=>{const k=d.el.querySelector('.knob');k.onclick=()=>go(d.el.id);d.el.querySelector('.close').onclick=()=>go();
 // the picture scrolls away with the page inside the door
 const rm=d.el.querySelector('.room'),ar=d.el.querySelector('.art');rm.onscroll=()=>{ar.style.marginTop=d==now?-rm.scrollTop+'px':''};
 // pointing at a letter turns it into its picture
 k.onpointerenter=e=>{if(e.pointerType=='mouse'){d.draw('picture');wake(d.el)}};k.onpointerleave=()=>{if(d!=now)d.draw('letter')};k.onfocus=()=>{if(k.matches(':focus-visible'))d.draw('picture')};k.onblur=()=>{if(d!=now)d.draw('letter')}});
const tabs=[...document.querySelectorAll('.list [role=tab]')],choose=(i,f)=>{tabs.forEach((t,k)=>{t.setAttribute('aria-selected',k==i);t.tabIndex=k==i?0:-1});$('#stage').innerHTML=stage(i);$('#stage').setAttribute('aria-labelledby','pt'+i);if(f)tabs[i].focus()};
tabs.forEach((t,i)=>{t.onclick=()=>choose(i);t.onkeydown=e=>{const d={ArrowDown:1,ArrowRight:1,ArrowUp:-1,ArrowLeft:-1}[e.key];if(d){e.preventDefault();choose((i+d+tabs.length)%tabs.length,true)}}});
document.querySelectorAll('[data-obj]').forEach((b,i,all)=>b.onclick=()=>{all.forEach(x=>{x.classList.toggle('on',x==b);x.setAttribute('aria-pressed',x==b)});$('.bub').innerHTML=answer(DESK[i])});
// My books goes down to the education below the desk
$('.bub').addEventListener('click',e=>{if(!e.target.closest('a[href="#school"]'))return;e.preventDefault();const h=$('#school');h.scrollIntoView({behavior:calm?'auto':'smooth',block:'start'});h.focus({preventScroll:true})});
// the photo arrives as big pixels and sharpens, each time About me opens
const reveal=()=>{const im=$('.photo img'),c=$('.photo canvas'),x=c.getContext('2d');if(calm||!im.complete||!im.naturalWidth)return;const b=im.getBoundingClientRect(),q=Math.max(b.width/720,b.height/900),sw=b.width/q,sh=b.height/q;let i=0;const go=()=>{const n=[9,14,22,36,60][i++];if(!n||!now||now.el.id!='A'){c.style.opacity=0;return}c.width=n;c.height=Math.max(1,Math.round(n*b.height/b.width));x.drawImage(im,(720-sw)/2,(900-sh)*.22,sw,sh,0,0,c.width,c.height);c.style.opacity=1;setTimeout(go,170)};go()};
// Developer stack: pick a tool to see the projects that use it
const tools=[...document.querySelectorAll('[data-tool]')];tools.forEach(b=>b.onclick=()=>{tools.forEach(x=>x.setAttribute('aria-pressed',x==b));$('#used').innerHTML=used(b.dataset.tool);if(phone.matches)$('#used').scrollIntoView({behavior:calm?'auto':'smooth',block:'center'})});
// Journal: the buttons show one kind of article
const kinds=[...document.querySelectorAll('[data-kind]')];kinds.forEach(b=>b.onclick=()=>{kinds.forEach(x=>x.setAttribute('aria-pressed',x==b));document.querySelectorAll('.posts li').forEach(l=>l.hidden=b.dataset.kind!='All'&&l.dataset.cat!=b.dataset.kind)});
// pictures of certificates change every 4 seconds; a square jumps to its picture, then they carry on
document.querySelectorAll('.show').forEach(b=>{const a=[...b.querySelectorAll('.pics a')],d=[...b.querySelectorAll('[data-pic]')];if(a.length<2)return;let at=0,timer;
 const go=n=>{at=n%a.length;a.forEach((x,i)=>{x.classList.toggle('on',i==at);x.inert=i!=at});d.forEach((x,i)=>x.setAttribute('aria-current',i==at))},play=()=>{clearInterval(timer);if(!calm)timer=setInterval(()=>{if(!document.hidden&&now&&now.el.contains(b))go(at+1)},4000)};
 d.forEach((x,i)=>x.onclick=()=>{go(i);play()});play()});
let step=0;const light=()=>{document.querySelectorAll('.flow,.steps').forEach(f=>[...f.children].forEach((l,i,a)=>l.classList.toggle('on',i==step%a.length)));step++};light();if(!calm)setInterval(()=>{if(!document.hidden&&now)light()},1100);
// the form says what is missing beside the box, and clears it as soon as something is typed
const need=[['name','noname','Please write your name.'],['msg','nomsg','Please write a message.']],mark=(x,id,t)=>{$('#'+id).textContent=t;t?x.setAttribute('aria-invalid','true'):x.removeAttribute('aria-invalid')};
need.forEach(([n,id])=>{const x=$('#ask').elements[n];x.addEventListener('input',()=>{if(x.value.trim())mark(x,id,'')})});
$('#ask').addEventListener('submit',e=>{e.preventDefault();const f=e.target.elements,name=f.name.value.trim(),msg=f.msg.value.trim(),bad=need.filter(([n,id,t])=>{const no=!f[n].value.trim();mark(f[n],id,no?t:'');return no});$('#sent').textContent='';if(bad.length){f[bad[0][0]].focus();return}
 const text=`Hi Fardin, I’m ${name}. It’s about ${f.topic.value.toLowerCase()}.\n\n${msg}`,mail=CONTACT[0][2]+'?subject='+encodeURIComponent('Message from '+name)+'&body='+encodeURIComponent(text);
 window.open(`https://wa.me/${WHATSAPP}?text=${encodeURIComponent(text)}`,'_blank','noopener');$('#sent').innerHTML='WhatsApp should open in a new tab. Your message isn’t sent until you press send there. <a>No WhatsApp? Email it</a>';$('#sent a').href=mail});
document.addEventListener('click',async e=>{const b=e.target.closest('.copy');if(!b)return;let ok=true;try{await navigator.clipboard.writeText(b.dataset.copy)}catch(x){const t=document.createElement('textarea');t.value=b.dataset.copy;b.after(t);t.select();ok=document.execCommand('copy');t.remove()}b.textContent=ok?'Copied':'Select it';setTimeout(()=>b.textContent='Copy',1600)});
addEventListener('hashchange',()=>show(location.hash.slice(1)));addEventListener('popstate',()=>show(location.hash.slice(1)));
addEventListener('keydown',e=>{if(document.querySelector('dialog[open]'))return;if(e.key=='Escape'&&now)go();else if(!e.ctrlKey&&!e.metaKey&&!e.altKey&&!e.target.closest('input,textarea')&&/^[fardin]$/i.test(e.key))go(e.key.toUpperCase())});
inkOf();size();addEventListener('resize',size);phone.addEventListener('change',size);
// the scenes move a few steps a second, like an old game, and rest when the page is hidden
if(!calm)setInterval(()=>{if(!document.hidden){clock++;scene()}},140);

// the pixels fly together into the name when the page opens
if(calm)show(location.hash.slice(1));else{doors.forEach(d=>d.draw('mix'));setTimeout(()=>show(location.hash.slice(1)),120)}
