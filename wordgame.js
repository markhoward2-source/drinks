/* The etymology game. One engine; each theme brings its own words (words.js). Collected words stay in the Word Cabinet. */
const WKEY='drinks-words';
const collected=()=>{try{return JSON.parse(localStorage.getItem(WKEY))||[]}catch(e){return[]}};
const collect=id=>{const a=collected();if(!a.includes(id)){a.push(id);try{localStorage.setItem(WKEY,JSON.stringify(a))}catch(e){}}};
const SURE={s:['Well recorded','s'],d:['Debated','d'],u:['Origin unknown','u']};
const bare=f=>f.replace(/\s*\([^)]*\)/g,'').replace(/[^\p{Script=Latin}\p{M}’' -]/gu,'').trim();

function timeline(e){
  const ol=el('ol','journey');
  for(const[lang,form]of e.path){const li=el('li');li.append(el('small','',lang),el('strong','',form));ol.append(li)}
  return ol;
}
function storyCard(e){
  const c=el('div','story'),head=el('div','storyhead');
  head.append(el('strong','',e.w),el('span','sureness '+SURE[e.sure][1],SURE[e.sure][0]));
  c.append(head,el('p','what',e.what),el('p','literal','At root: '+e.m),timeline(e),el('p','tale',e.story));
  return c;
}

/* puzzle 1: what did the root mean? */
function rootPuzzle(e,then){
  const list=el('div','choices');
  for(const c of shuffle([e.m,...e.x])){
    const b=btn(c,()=>{
      if(list.dataset.done)return;list.dataset.done=1;mark(c===e.m,b);
      for(const o of list.children){o.disabled=true;if(o.textContent===e.m)o.classList.add('yes')}
      next(c===e.m?'Follow the trail':'See where it came from',then);
    },'choice');list.append(b);
  }
  show(el('p','kicker','What did this name first mean?'),el('p','gbig',e.w),list);
}
/* puzzle 2a: put the journey in order, oldest first */
function orderPuzzle(e,then){
  const slots=el('ol','journey blank'),tray=el('div','choices');let at=0,clean=true;
  e.path.forEach(()=>{const li=el('li');li.append(el('small','',' '),el('strong','','?'));slots.append(li)});
  let mixed;do mixed=shuffle(e.path);while(mixed.every((p,i)=>p===e.path[i]));
  for(const p of mixed){
    const b=btn(null,()=>{
      if(p!==e.path[at]){clean=false;buzz([30,40,30]);move(b,[0,-9,8,-5,0].map(x=>({transform:`translateX(${x}px)`})),{duration:320});return}
      const li=slots.children[at++];li.replaceChildren(el('small','',p[0]),el('strong','',p[1]));li.classList.add('in');move(li,[{opacity:0,transform:'translateX(-30px)'},{opacity:1,transform:'none'}],{duration:380,easing:EASE});b.remove();
      if(at===e.path.length){mark(clean,slots);next('Read the story',then)}
    },'choice step');
    b.append(el('small','',p[0]),el('strong','',p[1]));tray.append(b);
  }
  show(el('p','kicker','Tap the oldest first'),el('p','gbig',e.w),slots,tray);
}
/* puzzle 2b: rebuild an ancestor of the word from its letters */
function letterPuzzle(e,then,lang,form){
  const word=form,letters=[...word].filter(c=>/\p{L}/u.test(c)),row=el('div','spell'),tiles=el('div','letters');
  const slots=[];
  for(const part of word.split(' ')){const g=el('span','grp');for(const c of part){const b=el('b','',/\p{L}/u.test(c)?'':c);if(/\p{L}/u.test(c))slots.push(b);g.append(b)}row.append(g)}
  let at=0,slips=0;
  const put=t=>{const s=slots[at++];s.textContent=t.textContent;s.classList.add('in');t.disabled=true;t.classList.add('used');move(s,[{transform:'translateY(-16px) scale(1.35)',opacity:0},{transform:'none',opacity:1}],{duration:280,easing:EASE});
    if(at===letters.length){help.disabled=true;mark(slips<2,row);next('Read the story',then)}};
  let mixed;do mixed=shuffle(letters);while(letters.length>2&&mixed.join('')===letters.join(''));
  for(const c of mixed){const t=btn(c,()=>{if(c.toLowerCase()===letters[at].toLowerCase()){t.textContent=letters[at];put(t)}else{slips++;buzz([30,40,30]);move(t,[0,-7,7,-4,0].map(x=>({transform:`translateX(${x}px)`})),{duration:280})}},'tilel');tiles.append(t)}
  const help=btn('Reveal the next letter',()=>{slips+=2;const want=letters[at].toLowerCase();put([...tiles.children].find(t=>!t.disabled&&t.textContent.toLowerCase()===want))});help.classList.add('hint');
  show(el('p','kicker','Spell its ancestor'),el('p','gbig',e.w),el('p','fact',lang+' form, meaning at root: '+e.m),row,tiles,help);
}
function secondPuzzle(e,i,then){
  const spellable=e.path.slice(0,-1).map(([l,f])=>[l,bare(f)]).find(([,f])=>f&&f.toLowerCase()!==e.w.toLowerCase()&&[...f].filter(c=>/\p{L}/u.test(c)).length>=3&&f.length<=13&&f.split(' ').every(p=>p.length<=10));
  const orderable=e.path.length>=3&&new Set(e.path.map(p=>p.join())).size===e.path.length;
  if(orderable&&(i%2===0||!spellable))return orderPuzzle(e,then);
  if(spellable)return letterPuzzle(e,then,...spellable);
  /* short, unspellable journeys: which tongue did it start in? */
  const first=e.path[0][0],all=[...new Set(Object.values(LEXICON).flat().map(x=>x.path[0][0]))].filter(x=>x!==first),list=el('div','choices');
  for(const c of shuffle([first,...some(all,3)])){const b=btn(c,()=>{if(list.dataset.done)return;list.dataset.done=1;mark(c===first,b);for(const o of list.children){o.disabled=true;if(o.textContent===first)o.classList.add('yes')}next('Read the story',then)},'choice');list.append(b)}
  show(el('p','kicker','Where does the trail begin?'),el('p','gbig',e.w),list);
}
/* last round: pair each word with its root meaning */
function pairRound(set){
  const words=el('div','pairs');let held=null,left=set.length;
  const a=el('div','col'),b=el('div','col');words.append(a,b);
  const clear=()=>a.querySelectorAll('[aria-pressed=true]').forEach(x=>x.setAttribute('aria-pressed',false));
  const fluffed=new Set;
  for(const e of shuffle(set)){const t=btn(e.w,()=>{clear();held={e,t};t.setAttribute('aria-pressed',true)},'choice');a.append(t)}
  for(const e of shuffle(set)){const t=btn(e.m,()=>{
    if(!held)return;
    if(held.e===e){const w=held.t;w.disabled=t.disabled=true;w.setAttribute('aria-pressed',false);mark(!fluffed.has(e),t);w.classList.add(fluffed.has(e)?'no':'yes');t.classList.remove('no');t.classList.add('yes');held=null;
      if(!--left)next('See how you did',finish)}
    else{fluffed.add(held.e);buzz([30,40,30]);move(t,[0,-8,8,-5,0].map(x=>({transform:`translateX(${x}px)`})),{duration:300})}
  },'choice small');b.append(t)}
  progress(set.length+1,set.length);
  show(el('p','kicker','One last round'),el('p','gbig','Match word to root'),words);
}

function wordRun(look){
  const have=collected(),all=LEXICON[look];
  const fresh=shuffle(all.filter(e=>!have.includes(look+'|'+e.w))),old=shuffle(all.filter(e=>have.includes(look+'|'+e.w)));
  const set=[...fresh,...old].slice(0,5);
  const meet=i=>{
    const e=set[i];progress(set.length+1,i);
    const card=el('div','meet');card.append(el('p','kicker','Word '+(i+1)+' of '+set.length),el('p','huge',e.w),el('p','what',e.what));
    show(card);
    next('Dig up its root',()=>rootPuzzle(e,()=>secondPuzzle(e,i,()=>reveal(i))));
  };
  const reveal=i=>{
    const e=set[i];collect(look+'|'+e.w);
    show(el('p','kicker','Added to your Word Cabinet'),storyCard(e));
    next(i+1<set.length?'Next word':'Final round',()=>i+1<set.length?meet(i+1):pairRound(set));
  };
  meet(0);
}

/* every collected word, by theme */
function cabinet(){
  stopGame();libraryOpen=true;$('gtitle').textContent='Word Cabinet';
  const have=collected(),total=Object.values(LEXICON).flat().length,box=el('div','liblist');
  box.append(el('p','fact',have.length+' of '+total+' words collected. Each theme has its own shelf.'));
  const look=document.documentElement.dataset.look||'noir';
  for(const k of[look,...Object.keys(LEXICON).filter(k=>k!==look)]){
    const mine=LEXICON[k].filter(e=>have.includes(k+'|'+e.w));
    box.append(el('p','lorehead',WORD_TITLES[k]+' · '+mine.length+' of '+LEXICON[k].length));
    for(const e of mine){const d=el('details','lore');d.append(el('summary','',e.w),storyCard(e));box.append(d)}
  }
  gbody().replaceChildren(box);parlour.scrollTop=0;
}

for(const look in LEXICON){
  const id='words-'+look;
  GAMES.push({id,words:look,name:WORD_TITLES[look],line:'Where drink words come from'});
  PLAY[id]=()=>wordRun(look);
  INTRO[id]=['Drink words travel. Meet five, work out what each first meant, then trace or spell its ancestors. Some origins are certain and some are argued over, and each card says which.',[]];
}
