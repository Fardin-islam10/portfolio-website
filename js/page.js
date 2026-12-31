// Runs the project and journal pages: the colour button and the letter keys.
paint(th);
document.querySelector('#pal').onclick=()=>paint(th+1,true);
// a letter opens its section on the home page, and Esc goes back to the section this page belongs to
addEventListener('keydown',e=>{if(e.ctrlKey||e.metaKey||e.altKey)return;const k=e.key=='Escape'?document.querySelector('main').dataset.letter:/^[fardin]$/i.test(e.key)?e.key.toUpperCase():'';if(k)location.href='../index.html#'+k});
