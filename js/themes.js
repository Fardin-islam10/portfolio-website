// The five colour themes. Every page loads this file first, so the colours are right before anything is drawn.
// name, pixels, header, header text, then one colour for each letter
const THEMES=[['Planner','#151316','#151316','#f3efe9','#ff5d6c #ffb938 #35c795 #73b7ff #ab93ff #f3e9dc'],['Sunset','#26101c','#26101c','#ffe9d6','#ffd668 #ffb45e #ff936c #ff8296 #ec92c8 #c7a5f2'],['Sea','#0c1d2b','#0c1d2b','#dcf3ef','#dcf3ef #ace5dd #79d1d2 #68bbdf #8badef #bab4f6'],['Paper','#1a1816','#1a1816','#f5f2ec','#f5f2ec #e7e2d9 #d8d1c5 #c9c0b1 #bab09e #ff5d6c'],['Night','#f5e9da','#0d0c10','#f5e9da','#4a1c2c #4a3314 #14403a #1b3357 #35245c #232228']];
// new visitors see Sea first; after that, the one they chose
let th=THEMES.findIndex(t=>t[0]=='Sea');
try{const saved=localStorage.getItem('fardin-colours');if(saved!==null&&THEMES[+saved])th=+saved}catch(e){}
// sets the colours: --c1 to --c6 are the letters F, A, R, D, I and N
function paint(i,keep){th=(i+THEMES.length)%THEMES.length;const [name,ink,hb,ht,c]=THEMES[th],cs=c.split(' '),root=document.documentElement;root.toggleAttribute('data-night',name=='Night');
 root.style.setProperty('--ink',ink);root.style.setProperty('--hb',hb);root.style.setProperty('--ht',ht);cs.forEach((x,k)=>root.style.setProperty('--c'+(k+1),x));
 const meta=document.querySelector('meta[name=theme-color]'),b=document.querySelector('#pal');if(meta)meta.content=hb;
 if(b){b.querySelector('span').innerHTML=cs.map(x=>`<i style="background:${x}"></i>`).join('');b.querySelector('b').textContent=name}
 if(keep)try{localStorage.setItem('fardin-colours',th)}catch(e){}}
paint(th);
