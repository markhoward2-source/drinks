/* Movement. Nothing here changes data: take this file away and the app still works. */
const EASE='cubic-bezier(.22,1,.36,1)';
const calm=()=>matchMedia('(prefers-reduced-motion: reduce)').matches;
function cascade(){
  if(calm())return;
  [...$('list').children].slice(0,12).forEach((c,i)=>c.animate([{opacity:0,transform:'translateY(16px)'},{opacity:1,transform:'none'}],{duration:520,delay:i*55,easing:EASE,fill:'backwards'}));
}
document.body.classList.add('boot');
setTimeout(()=>document.body.classList.remove('boot'),1800);
new MutationObserver((_,o)=>{o.disconnect();setTimeout(cascade,0)}).observe($('list'),{childList:true});
for(const id of['shelf','layouts','looks'])$(id).addEventListener('click',e=>{if(e.target.closest('button'))cascade()});

$('add').addEventListener('click',()=>{if(!calm())$('add').querySelector('svg').animate([{transform:'scale(1)'},{transform:'scale(.86)'},{transform:'scale(1.07)'},{transform:'scale(1)'}],{duration:380,easing:'ease-out'})});

/* rating: every tap pops; the top level sends out the green light */
$('rate').addEventListener('click',()=>{
  const c=$('rate').querySelector('.cell[aria-pressed=true]');
  if(!c||calm())return;
  c.animate([{transform:'scale(.82)'},{transform:'scale(1.09)'},{transform:'scale(1)'}],{duration:380,easing:'ease-out'});
  if(rating!==5)return;
  const r=c.getBoundingClientRect();
  [0,170,340].forEach(delay=>{
    const o=el('i','ripple');o.style.left=r.left+r.width/2+'px';o.style.top=r.top+r.height/2+'px';$('dlg').append(o);
    o.animate([{opacity:.95,transform:'scale(.5)'},{opacity:0,transform:'scale(5.5)'}],{duration:1100,delay,easing:'cubic-bezier(.16,.8,.3,1)'}).onfinish=()=>o.remove();
  });
});

/* quotes fade in; in Hemingway they are typed */
function showQuote(){
  const q=$('quote');if(q.firstElementChild||calm())return;
  const text=q.textContent,s=el('span');
  if(document.documentElement.dataset.look==='hemingway'){
    let i=0;
    for(const word of text.split(/(\s+)/)){
      if(/^\s+$/.test(word)){s.append(word);i++;continue}
      const w=el('span');w.style.whiteSpace='nowrap';
      for(const ch of word){const c=el('span','ch',ch);c.style.animationDelay=i++*32+'ms';w.append(c)}
      s.append(w);
    }
    q.replaceChildren(s);
  }else{s.textContent=text;q.replaceChildren(s);s.animate([{opacity:0,transform:'translateY(6px)'},{opacity:1,transform:'none'}],{duration:900,easing:EASE})}
}
new MutationObserver(showQuote).observe($('quote'),{childList:true});

/* each literary look has its own small movement in the header */
const fx=el('div');fx.id='fx';fx.setAttribute('aria-hidden','true');document.querySelector('header').append(fx);
function dress(){
  const look=document.documentElement.dataset.look;
  fx.innerHTML=look==='dracula'?'<i class="drop"></i>'
    :look==='moby'?'<i class="swell"><svg viewBox="0 0 480 10" preserveAspectRatio="none" fill="none" stroke="currentColor" stroke-width="1.5"><path d="M0 5q15-6 30 0t30 0'+'t30 0'.repeat(14)+'"/></svg></i>'
    :look==='austen'?[[8,0],[22,4.5],[74,2],[88,7],[62,9]].map(([x,d])=>`<i class="petal" style="left:${x}%;animation-delay:${d}s"></i>`).join(''):(typeof ART==='object'&&ART[look]?.fx)||'';
  showQuote();
}
new MutationObserver(dress).observe(document.documentElement,{attributeFilter:['data-look']});
dress();
