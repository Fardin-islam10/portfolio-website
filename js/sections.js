// Builds the six sections from the content, and lists the six letters.

const LOGO={WhatsApp:'....########..../..############../.##############./.###..#########./###...##########/###...##########/###..###########/####..##########/####...####.####/#####....#...###/######......####/.######....####./.##############./..############../.###..#####...../.##.............',Email:'................/................/################/#..##########..#/###..######..###/#####..##..#####/#######..#######/################/################/################/################/################/################/################/................/................',Phone:'....########..../...##########.../...####..####.../...#........#.../...#........#.../...#..#..#..#.../...#........#.../...#..#..#..#.../...#........#.../...#..#..#..#.../...#........#.../...#........#.../...##########.../...####..####.../...##########.../....########....',GitHub:'....########..../..############../.##############./.##..######..##./###...####...###/###..........###/###..........###/###..........###/###..........###/####........####/#####......#####/###..#....######/.###......#####./.####.....#####./..####....####../....##....##....',LinkedIn:'.##############./################/################/###..###########/###..###########/################/###..##.....####/###..##......###/###..##..##..###/###..##..##..###/###..##..##..###/###..##..##..###/###..##..##..###/################/################/.##############.'};
const logo=n=>LOGO[n]?`<svg class="logo" viewBox="0 0 16 16" aria-hidden="true">${LOGO[n].split('/').map((q,y)=>[...q].map((v,x)=>v=='#'?`<path d="M${x+.04} ${y+.04}h.92v.92h-.92z"/>`:'').join('')).join('')}</svg>`:'';
const contact=()=>`<div class="reach"><form class="ask" id="ask" novalidate><div class="askh">${logo('WhatsApp')}<div><h3>Ask me</h3><p class="soft small">This opens WhatsApp with your message ready to send.</p></div></div>
 <fieldset><legend class="px">It’s about</legend>${['A project','A job','A question'].map((t,i)=>`<label><input type="radio" name="topic" value="${t}" ${i?'':'checked'}><span>${t}</span></label>`).join('')}</fieldset>
 <div class="fld"><label class="px" for="askname">Your name</label><input id="askname" name="name" autocomplete="name" maxlength="60" required aria-describedby="noname"><p class="err" id="noname"></p></div>
 <div class="fld grow"><label class="px" for="askmsg">Your message</label><textarea id="askmsg" name="msg" rows="4" maxlength="800" required aria-describedby="nomsg"></textarea><p class="err" id="nomsg"></p></div>
 <button class="btn">Open WhatsApp</button><p class="small" id="sent" role="status"></p></form>
 <ul class="rows">${CONTACT.map(([n,t,u])=>{const web=u.startsWith('http');return `<li><a href="${u}" ${web?'target="_blank" rel="noopener"':''}>${logo(n)}<span><b>${n}</b>${t}</span></a>${web?'':`<button class="copy" data-copy="${t}" aria-label="Copy ${n.toLowerCase()}">Copy</button>`}</li>`}).join('')}</ul></div>`;

const out=u=>u.startsWith('http')?' target="_blank" rel="noopener"':'';
const pic=p=>`<img class="shotp" src="images/${p.image}.webp" alt="${p.name}, first screen" width="1360" height="850">`;
const go2=p=>`<div class="btns"><a class="btn" href="work/${p.page}.html">See how it works</a>${p.link?`<a class="btn line" href="${p.link}"${out(p.link)}>Try it</a>`:''}${p.code?`<a class="btn line" href="${p.code}"${out(p.code)}>See the code</a>`:''}</div>`;
const chips=p=>`<ul class="chips" aria-label="Made with">${p.stack.map(x=>`<li>${x}</li>`).join('')}</ul>`;
const stage=i=>{const p=PROJECTS[i];return pic(p)+`<div class="say"><h3>${p.name}</h3>${go2(p)}<div class="txt"><p>${p.text}</p>${chips(p)}</div>${p.by||p.note?`<p class="soft small txt">${[p.by,p.note].filter(Boolean).join(' ')}</p>`:''}</div>`};
const projects=()=>`<div class="pick"><div class="list" role="tablist" aria-label="Projects">${PROJECTS.map((p,i)=>`<button role="tab" id="pt${i}" aria-controls="stage" aria-selected="${!i}" tabindex="${i?-1:0}">${p.name}<small>${p.kind}</small></button>`).join('')}</div><div class="stage" id="stage" role="tabpanel" aria-labelledby="pt0">${stage(0)}</div></div>`;
const file=f=>`images/${f}.webp`;
const documents=()=>`<div class="docs">${DOCS.map(d=>`<article><div class="show"><div class="pics">${d.pics.map(([f,t],i)=>`<a href="${d.pdf||file(f)}" target="_blank" rel="noopener" class="${i?'':'on'}"${i?' inert':''}><img src="${file(f)}" width="1404" height="1015" alt="${t}"></a>`).join('')}</div>${d.pics.length>1?`<div class="dots">${d.pics.map(([,t],i)=>`<button data-pic="${i}" aria-label="Show picture ${i+1}: ${t}" aria-current="${!i}"></button>`).join('')}</div>`:'<div class="dots"></div>'}</div><div><h3>${d.name}</h3><p class="kind">${d.kind}</p><p>${d.text}</p><p class="soft small">${d.by}${d.when?', '+d.when:''}</p><div class="btns">${d.pdf?`<a class="btn" href="${d.pdf}" download>Download CV</a>`:`<a class="btn" href="${file(d.pics[0][0])}" target="_blank" rel="noopener">Open certificate</a>`}</div></div></article>`).join('')}</div>`;
// below the certificates: work done in teams, and what I am looking for
const teams=()=>`<div class="after"><section><h3>Team projects</h3><ul class="links">${[['pothik','University project, team of four'],['moshamukto','Hackathon project, Team CODEVANCE']].map(([id,t])=>`<li><a href="work/${id}.html"><b>${PROJECTS.find(p=>p.page==id).name}</b>${t}</a></li>`).join('')}</ul></section><section><h3>What I’m looking for</h3><p>${LOOKING}</p><div class="btns"><a class="btn" href="#N">Send me a message</a><a class="btn line" href="${DOCS[0].pdf}" download>Download CV</a></div></section></div>`;
const interests=()=>`<div class="into"><h3>What I’m into</h3><ul class="chips">${INTERESTS.map(x=>`<li>${x}</li>`).join('')}</ul></div>`;

const education=()=>`<h3 class="school" id="school" tabindex="-1">My education</h3><div class="path">${[...EDUCATION].reverse().map((e,i,a)=>`<article class="${i==a.length-1?'now':''}"><b>${e.when}</b><h3>${e.what}</h3><p>${e.where}</p>${e.text?`<p class="soft small">${e.text}</p>`:''}</article>`).join('')}</div>`;

const learning=()=>`<div class="learn"><h3>Learning plan <span class="soft">January to June 2027</span></h3><ol><li class="lab b" aria-hidden="true">Backend</li><li class="lab i" aria-hidden="true">AI</li>${LEARNING.map(([a,t,x,st],i)=>`<li class="${t=='AI'?'i':'b'} ${{'Learning now':'on',Completed:'done'}[st]||''}" style="--k:${i+2}"><b>${a}</b>${x}<span class="state">${st}</span></li>`).join('')}</ol></div>`;
// Developer stack: every tool is a button. The number is how many projects on this site use it.
const plural=n=>n==1?'1 project':n+' projects';
const used=t=>{const [,ids,what]=STACK.flatMap(g=>g[1]).find(x=>x[0]==t),list=ids.map(id=>PROJECTS.find(p=>p.page==id));return `<h3>${t}</h3><p>${what}</p>${list.length?`<p class="soft">Used in ${plural(list.length)}:</p><ul>${list.map(p=>`<li><a href="work/${p.page}.html"><img src="images/${p.image}.webp" width="1360" height="850" alt=""><span>${p.name}</span></a></li>`).join('')}</ul>`:'<p class="soft">On my skills list. No project on this site uses it yet.</p>'}`};
const stack=()=>`<div class="bench"><div class="rack">${STACK.map(([g,l])=>`<section><h3>${g}</h3><ul>${l.map(([t,u])=>`<li><button data-tool="${t}" aria-pressed="${t=='Python'}">${t}${u.length?`<i aria-label="${plural(u.length)}">${u.length}</i>`:''}</button></li>`).join('')}</ul></section>`).join('')}</div><aside class="used" id="used" aria-live="polite">${used('Python')}</aside></div>`;
const nice=d=>new Date(d+'T12:00').toLocaleDateString('en-GB',{day:'numeric',month:'long',year:'numeric'});
const journal=()=>`<div class="journal"><div class="kinds" role="group" aria-label="Kind of article">${['All',...new Set(JOURNAL.map(a=>a[2]))].map((k,i)=>`<button data-kind="${k}" aria-pressed="${!i}">${k}</button>`).join('')}</div><ul class="posts">${JOURNAL.map(([f,t,k,d,x,m])=>`<li data-cat="${k}"><a href="journal/${f}.html"><h3>${t}</h3><p>${x}</p><p class="meta"><span>${k}</span><time datetime="${d}">${nice(d)}</time><span>${m} minute read</span></p></a></li>`).join('')}</ul></div>`;
// the objects are blocks on a 24 by 22 grid: x, y, width, height, colour (h light, m middle, a accent, b dark) and * for the part that blinks
const daytime=()=>{const h=(new Date().getUTCHours()+6)%24;return h>=6&&h<18};
const ART={
 window:day=>`1 0 22 20 h,2 1 20 18 ${day?'m':'b'},${day?'15 3 4 6 a,14 4 6 4 a':'16 3 3 5 h,15 4 1 3 h,17 3 2 3 b,4 4 1 1 h*,8 2 1 1 h,19 9 1 1 h,13 5 1 1 h*'},${day?'2 11 4 8 b,6 8 5 11 b,13 12 3 7 b,16 10 4 9 b,20 13 2 6 b,3 13 1 1 m,7 10 1 1 m,9 13 1 1 m,17 12 1 1 m':'2 11 4 8 m,6 8 5 11 m,13 12 3 7 m,16 10 4 9 m,20 13 2 6 m,3 13 1 1 a,7 10 1 1 a,9 10 1 1 a*,7 13 1 1 a,9 16 1 1 a,14 14 1 1 a,17 12 1 1 a*,18 15 1 1 a'},11 1 2 18 h,0 20 24 2 h`,
 laptop:()=>'3 3 18 14 h,4 4 16 12 b,6 6 5 1 a,12 6 4 1 h,6 8 8 1 h,8 10 6 1 a,8 12 4 1 h,6 14 3 1 a,10 14 1 1 h*,1 17 22 3 h,10 17 4 1 m,0 20 24 2 m',
 books:()=>'8 4 7 3 b,9 0 5 1 h,6 1 11 1 h,3 2 17 1 h,6 3 11 1 h,9 4 5 1 h,19 3 1 3 a*,3 7 18 5 m,18 8 3 3 h,6 7 2 5 a,2 12 19 5 h,2 13 3 3 m,15 12 2 5 b,1 17 22 5 a,20 18 3 3 h,4 17 2 5 b',
 phone:()=>'6 0 12 19 h,7 2 10 14 b,8 4 6 3 a,10 8 6 3 h,8 12 5 3 a*,11 17 2 1 b,3 19 18 3 m,3 19 18 1 h',
};
const art=n=>`<svg viewBox="0 0 24 22" aria-hidden="true">${ART[n](daytime()).split(',').map(b=>{const [x,y,w,h,c]=b.split(' ');return `<rect x="${x}" y="${y}" width="${w}" height="${h}" style="fill:var(--${c[0]=='b'?'hb':c[0]})"${c[1]?' class="blink"':''}/>`}).join('')}</svg>`;
const answer=([,,t,a,l,to])=>`<div><b>${t}</b>${a}${l?` <a href="#${to}">${l}</a>`:''}</div>`;
const face=()=>`<aside class="face"><div class="photo"><img src="images/fardin.webp" width="720" height="900" alt="S M Fardin Islam, wearing glasses and a dark blue jacket"><canvas aria-hidden="true"></canvas></div><ul><li><b>Lives in</b>Dhaka, Bangladesh</li><li><b>Works as</b>Full-stack developer</li><li><b>Moving into</b>AI engineering</li></ul></aside>`;
const desk=()=>`<div class="me"><div class="talk"><div class="bub" aria-live="polite">${answer(DESK[0])}</div><div class="desk"><div class="objs" role="group" aria-label="Things on my desk">${DESK.map((d,i)=>`<button data-obj="${i}" aria-pressed="${!i}" class="${i?'':'on'}">${art(d[0])}<span>${d[1]}</span></button>`).join('')}</div></div></div>${face()}</div>`;


// letter, name on the door, title, words beside the title, the rest, letter pixels, picture pixels, small words under the name
const DOORS=[
['F','Featured work','Featured work','<p>Pick a project to see what it does.</p>',
projects(),
 '#####/#..../#..../####./#..../#..../#....','............../...#......#.../.############./.############./.#..........#./.#.##.##.##.#./.#.##.##.##.#./.#..........#./.#.##.##.##.#./.#.##.##.##.#./.#..........#./.############./............../..............','Seven projects'],
['A','About me','About me','<p>Pick something on my desk.</p>',
desk()+interests()+education(),
 '.###./#...#/#...#/#####/#...#/#...#/#...#','....######..../..##......##../.#..........#./.#..........#./#...##..##...#/#...##..##...#/#............#/#............#/#..#......#..#/#...######...#/.#..........#./.#..........#./..##......##../....######....','Who I am'],
['R','Real experience','Real experience','<p>A hackathon final, certificates and my CV.</p>',
documents()+teams(),
 '####./#...#/#...#/####./#.#../#..#./#...#','............../....######..../....#....#..../....#....#..../##############/#............#/#............#/#.....##.....#/##############/#.....##.....#/#............#/#............#/##############/..............','Hackathon and CV'],
['D','Developer stack','Developer stack','<p>Pick a tool. The number shows how many projects here use it.</p>',
stack(),
 '####./#...#/#...#/#...#/#...#/#...#/####.','.############./.#..........#./.#.##....##.#./.#..........#./.############./.#..........#./.#.##....##.#./.#..........#./.############./.#..........#./.#.##....##.#./.#..........#./.############./..............','What I build with'],
['I','Ideas & learning','Ideas & learning','<p>My engineering journal, and what I’m learning.</p>',
journal()+learning(),
 '#####/..#../..#../..#../..#../..#../#####','............../......##....../....######..../..##########../##############/..##########../..#.######.##./..#...##..#.#./..#.......#.#./..##.....##.#./...#######..#./....#####..###/...........###/..............','Journal and plans'],
['N','Need me?','Need me?','<p>Send me a message, or pick another way.</p>',
contact(),
 '#...#/##..#/##..#/#.#.#/#..##/#..##/#...#','............../............../##############/##..........##/#.#........#.#/#..#......#..#/#...#....#...#/#....#..#....#/#...#.##.#...#/#..#......#..#/#.#........#.#/##############/............../..............','Send a message']
];
