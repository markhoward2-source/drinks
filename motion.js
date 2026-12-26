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

/* pour: the glass fills, then the drink is revealed */
const LIQUID={Whisky:'#c9822f',Rum:'#8a3f1d',Gin:'#bfe3df',Vodka:'#d7e6ee',Tequila:'#e6cf7a',Brandy:'#a4521f',Liqueur:'#7b3b52','Red wine':'#7c1f35','White wine':'#e3d58b',Wine:'#7c1f35',Sparkling:'#eddc9a',Beer:'#e3a12c','Cider & ginger beer':'#d9a441',Cocktail:'#d6604d'};
function fillGlass(category){
  let g=$('glass');
  if(!g){$('pname').insertAdjacentHTML('beforebegin','<svg id="glass" viewBox="0 0 120 136" aria-hidden="true"><defs><clipPath id="bowl"><path d="M18 30H102C102 58 84 76 60 76S18 58 18 30Z"/></clipPath></defs><rect id="stream" x="58.500" y="-6" width="3" height="80" rx="1.500"/><g clip-path="url(#bowl)"><g id="liquid"><path id="wave" d="M-60 40q15-6 30 0t30 0t30 0t30 0t30 0t30 0t30 0t30 0V90H-60Z"/></g><g id="fizz" fill="#fff"><circle cx="42" cy="70" r="2"/><circle cx="62" cy="72" r="1.500"/><circle cx="76" cy="68" r="2.500"/><circle cx="54" cy="66" r="1.200"/></g></g><path d="M18 30H102C102 58 84 76 60 76S18 58 18 30ZM60 76V124M36 126H84" fill="none" stroke="var(--gold)" stroke-width="2" stroke-linecap="round"/></svg>');g=$('glass')}
  const colour=LIQUID[category]||'#d9a441';
  $('wave').setAttribute('fill',colour);$('stream').setAttribute('fill',colour);
  for(const a of g.getAnimations({subtree:true}))a.cancel();
  const still=calm();
  $('stream').style.opacity=0;$('fizz').style.opacity=0;
  if(still)return;
  $('liquid').animate([{transform:'translateY(42px)'},{transform:'translateY(0)'}],{duration:1150,delay:220,easing:'cubic-bezier(.4,0,.25,1)',fill:'backwards'});
  $('wave').animate([{transform:'translateX(0)'},{transform:'translateX(60px)'}],{duration:900,iterations:3,easing:'linear'});
  $('stream').animate([{opacity:1,transform:'translateY(-40px) scaleY(.4)'},{opacity:1,transform:'none',offset:.2},{opacity:1,transform:'none',offset:.85},{opacity:0,transform:'translateY(50px) scaleY(.2)'}],{duration:1300});
  [...$('fizz').children].forEach((b,i)=>b.animate([{transform:'translateY(0)',opacity:0},{opacity:.8,offset:.2},{transform:'translateY(-28px)',opacity:0}],{duration:1100,delay:1000+i*230,iterations:2,fill:'backwards'}));
  $('fizz').style.opacity=1;
  ['pname','pmeta','phouse','precipe'].forEach((id,i)=>$(id)?.animate([{opacity:0,transform:'translateY(10px)'},{opacity:1,transform:'none'}],{duration:480,delay:1150+i*90,easing:EASE,fill:'backwards'}));
}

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
    :look==='austen'?[[8,0],[22,4.5],[74,2],[88,7],[62,9]].map(([x,d])=>`<i class="petal" style="left:${x}%;animation-delay:${d}s"></i>`).join(''):'';
  showQuote();
}
new MutationObserver(dress).observe(document.documentElement,{attributeFilter:['data-look']});
dress();
