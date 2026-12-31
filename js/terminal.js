// The optional terminal. It reads the same content as the rest of the site, so there is nothing extra to update.
{
const box=document.createElement('dialog');box.className='term';box.setAttribute('aria-labelledby','termname');
box.innerHTML=`<div class="termh"><h2 id="termname">Terminal</h2><button type="button" id="termclose">Close</button></div><div class="termb"><div class="log" role="log" aria-label="Terminal output" tabindex="0"></div><div class="sug" role="group" aria-label="Commands to try"></div><form class="cmd"><label for="cmd" aria-hidden="true">&gt;</label><input id="cmd" aria-label="Type a command" autocomplete="off" autocapitalize="none" spellcheck="false" enterkeyhint="go" maxlength="80"><button>Run</button></form></div>`;
document.body.append(box);
const log=box.querySelector('.log'),input=box.querySelector('#cmd'),sug=box.querySelector('.sug'),opener=document.querySelector('#openterm');
let past=[],at=0,run=0;
// a line is text, or [text, address] for a link. Text typed by a visitor is never read as HTML.
const line=(l,c)=>{const p=document.createElement('p');if(c)p.className=c;if(Array.isArray(l)){const a=document.createElement('a');a.textContent=l[0];a.href=l[1];if(l[1].startsWith('http')){a.target='_blank';a.rel='noopener'}p.append(a)}else p.textContent=l;log.append(p);log.scrollTop=log.scrollHeight};
// answers appear line by line, or all at once for people who turn animations off
const say=lines=>{const me=++run;lines.forEach((l,i)=>calm?line(l):setTimeout(()=>{if(me==run)line(l)},i*35))};
const enter=id=>{box.close();go(id)};
const contactOf=n=>CONTACT.find(c=>c[0]==n);
const COMMANDS={
 help:['List the commands',()=>['Available commands:',...Object.entries(COMMANDS).map(([n,[t]])=>'  '+n.padEnd(12)+t)]],
 about:['Who I am',()=>[DESK[0][3],'Interested in: '+INTERESTS.join(', ')+'.']],
 projects:['My projects',()=>[...PROJECTS.map((p,i)=>`${i+1}. ${p.name} (${p.kind})`),'Type open and a number, such as: open 1']],
 open:['Open a project, such as open 1',n=>{const p=PROJECTS[+n-1]||PROJECTS.find(x=>n&&x.name.toLowerCase().includes(n));if(!p)return [`Type open and a number from 1 to ${PROJECTS.length}.`];location.href=`work/${p.page}.html`;return [`Opening ${p.name}...`]}],
 skills:['What I build with',()=>STACK.map(([g,l])=>g+': '+l.map(x=>x[0]).join(', '))],
 experience:['Hackathon, certificates and CV',()=>[...DOCS.slice(1).map(d=>`${d.name}: ${d.kind}, ${d.by}${d.when?', '+d.when:''}`),['Open my CV',DOCS[0].pdf]]],
 education:['Where I study',()=>EDUCATION.map(e=>`${e.when}: ${e.what}, ${e.where}`)],
 journal:['My articles',()=>JOURNAL.map(a=>[a[1],`journal/${a[0]}.html`])],
 contact:['How to reach me',()=>CONTACT.map(([n,t,u])=>[`${n}: ${t}`,u])],
 github:['My GitHub page',()=>[[contactOf('GitHub')[2],contactOf('GitHub')[2]]]],
 clear:['Empty the screen',()=>{log.textContent='';return []}],
 restart:['Start again',()=>{log.textContent='';past=[];return hello}],
 exit:['Close the terminal',()=>{box.close();return []}],
};
const hello=['Build With Fardin. Engineering ideas into useful software.','Type help and press Enter, or pick a command below.'];
// F, A, R, D, I and N work here too
const close=w=>Object.keys(COMMANDS).find(n=>n.startsWith(w)||w.startsWith(n.slice(0,4)));
const answer=text=>{const [w,...rest]=text.trim().toLowerCase().split(/\s+/);if(!w)return;past.push(text.trim());at=past.length;run++;line('> '+text.trim(),'you');
 if(/^[fardin]$/.test(w))return enter(w.toUpperCase());
 if(Object.hasOwn(COMMANDS,w))return say(COMMANDS[w][1](rest.join(' ')));
 const near=close(w);say([`I don’t know “${w}”.`,near?`Did you mean ${near}?`:'Type help to see the commands.'])};
const suggest=()=>{const w=input.value.trim().toLowerCase(),names=Object.keys(COMMANDS).filter(n=>n!='open'&&n.startsWith(w));sug.replaceChildren(...(names.length?names:['help']).map(n=>{const b=document.createElement('button');b.type='button';b.textContent=n;b.onclick=()=>{answer(n);input.value='';suggest();if(!phone.matches&&box.open)input.focus()};return b}))};
box.querySelector('form').onsubmit=e=>{e.preventDefault();const t=input.value;input.value='';answer(t);suggest()};
input.oninput=suggest;
input.onkeydown=e=>{if(e.key=='ArrowUp'||e.key=='ArrowDown'){if(!past.length)return;e.preventDefault();at=Math.max(0,Math.min(past.length,at+(e.key=='ArrowUp'?-1:1)));input.value=past[at]||'';suggest()}
 // Tab finishes a word that has been started. On an empty line it moves on as usual.
 else if(e.key=='Tab'&&!e.shiftKey&&input.value.trim()){const n=Object.keys(COMMANDS).find(n=>n.startsWith(input.value.trim().toLowerCase()));if(n&&n!=input.value){e.preventDefault();input.value=n;suggest()}}};
box.querySelector('#termclose').onclick=()=>box.close();
box.onclick=e=>{if(e.target==box&&(r=>e.clientX<r.left||e.clientX>r.right||e.clientY<r.top||e.clientY>r.bottom)(box.getBoundingClientRect()))box.close()};
opener.onclick=()=>{box.showModal();if(!log.children.length)say(hello);suggest();input.focus()};
}
