// ---- pixel scenes. k(x,y,w,h,a) paints in the letter's own dark tone, l(...) in light. Everything sits on a coarse grid.
// g has: W,H the grid size, c the middle column, T and V the part you see while the letter is closed, s the scale, t the clock
const rnd=n=>{const v=Math.sin(n*127.1+311.7)*43758.5453;return v-Math.floor(v)};
const disc=(f,x,y,r,a)=>{for(let j=-r;j<=r;j++){const w=Math.floor(Math.sqrt(r*r-j*j+r*.8));f(x-w,y+j,w*2+1,1,a)}};
// words in the artwork use the planner's own pixel letters: [rows down from the top, pixels]
const ABC={"A":[0,"00100/01010/10001/10001/11111/10001/10001"],"I":[0,"111/010/010/010/010/010/111"],"H":[0,"1001/1001/1001/1111/1001/1001/1001"],"i":[0,"1/0/1/1/1/1/1"],"!":[0,"1/1/1/1/1/0/1"]};
const wide=t=>[...t].reduce((n,c)=>n+ABC[c][1].split('/')[0].length+1,-1);
const word=(f,x,y,t,z=1)=>{for(const c of t){const [d,g]=ABC[c],R=g.split('/');R.forEach((row,j)=>[...row].forEach((v,i)=>{if(v=='1')f(x+i*z,y+(d+j)*z,z,z,1)}));x+=(R[0].length+1)*z}};
const line=(f,x0,y0,x1,y1,a,step=1)=>{const n=Math.max(Math.abs(x1-x0),Math.abs(y1-y0),1);for(let i=0;i<=n;i+=step)f(Math.round(x0+(x1-x0)*i/n),Math.round(y0+(y1-y0)*i/n),1,1,a)};
// One quiet picture for each letter: a soft shape with dark details, and one small movement. x,y is its middle.
const SCENES={
 // a laptop writing code
 F({x,y,t,k}){k(x-14,y-10,28,17,.17);k(x-17,y+8,34,2,.5);[[0,8],[3,12],[3,9],[0,5]].forEach(([d,n],r)=>{const show=Math.max(0,Math.min(n,t%64-r*12));k(x-11+d,y-7+r*3,show,1,.75)})},
 // a chatbot that blinks
 A({x,y,t,k}){k(x-1,y-11,2,4,.5);k(x-2,y-13,4,3,.75);k(x-12,y-7,24,16,.17);k(x-15,y-2,3,6,.5);k(x+12,y-2,3,6,.5);const e=t%30>28?1:5;k(x-7,y-3+(5-e),4,e,.8);k(x+3,y-3+(5-e),4,e,.8);k(x-4,y+5,8,1,.8)},
 // an AI chip
 R({x,y,t,k}){k(x-11,y-11,22,22,.17);for(const d of [-7,-1,5]){k(x+d,y-14,2,3,.5);k(x+d,y+11,2,3,.5);k(x-14,y+d,3,2,.5);k(x+11,y+d,3,2,.5)}word((a,b,w,h)=>k(a,b,w,h,.8),x-9,y-7,'AI',2)},
 // a paper being searched
 D({x,y,t,k,p}){k(x-13,y-12,19,24,.17);for(let r=0;r<5;r++)k(x-10,y-8+r*4,r%2?9:13,1,.6);const a=x+5+Math.round(Math.sin(t*.09)*3),b=y+4+Math.round(Math.cos(t*.09)*3);disc((m,n,w,h)=>p(m,n,w,h,1),a,b,6);for(let i=0;i<48;i++){const u=i/48*Math.PI*2;k(Math.round(a+Math.cos(u)*6),Math.round(b+Math.sin(u)*6),1,1,.8)}for(let i=0;i<5;i++)k(a+5+i,b+5+i,2,2,.8)},
 // a small neural network, one signal at a time
 I({x,y,t,k,p}){const L=[[[-13,-7],[-13,7]],[[0,-12],[0,0],[0,12]],[[13,-7],[13,7]]],s=Math.floor(t/7)%4;for(let j=0;j<2;j++)for(const a of L[j])for(const b of L[j+1])line(k,x+a[0],y+a[1],x+b[0],y+b[1],.3);L.forEach((r,j)=>r.forEach(([a,b])=>{disc((m,n,w,h)=>p(m,n,w,h,1),x+a,y+b,3);disc(k,x+a,y+b,3,j==s?.8:.3)}))},
 // a message being typed
 N({x,y,t,k}){k(x-15,y-10,30,17,.17);k(x-11,y+7,5,2,.17);k(x-11,y+9,2,2,.17);const n=Math.min(3,Math.floor(t/5)%9);word((a,b,w,h)=>k(a,b,w,h,.8),x-6,y-5,'Hi!'.slice(0,n),1);if(t%6<3)k(x-6+(n?wide('Hi!'.slice(0,n))+1:0),y-5,1,7,.8)}
};
