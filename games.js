/* The Study: six small games that teach how drinks taste, are made, and where they come from.
   Uses $, el, btn, calm and the typical profiles. Nothing here touches saved drinks. */
const shuffle=a=>{a=[...a];for(let i=a.length-1;i>0;i--){const j=Math.random()*(i+1)|0;[a[i],a[j]]=[a[j],a[i]]}return a};
const some=(a,n)=>shuffle(a).slice(0,n);
const buzz=p=>{try{navigator.vibrate?.(p)}catch(e){}};

/* ---------- data ---------- */
const S=s=>s.split(';').map(x=>x.split('|'));
const MAKING={
'Rum':['Sugar cane',S('Cut and crush the cane|Juice is pressed out of fresh stalks.;Boil down to molasses|Sugar crystallises out, leaving dark syrup behind.;Ferment with yeast|The yeast turns sugar into a low-strength wash.;Distil|Heating the wash concentrates the alcohol and flavour.;Age in oak|Casks add colour, vanilla and spice.;Blend and bottle|Casks are mixed for a consistent house style.')],
'Single malt Scotch':['Malted barley',S('Malt the barley|Soaking starts germination, which readies enzymes to make sugar.;Dry in the kiln|Stops the sprouting. Peat smoke here gives smoky whisky.;Mill and mash|Hot water draws sugars out of the ground malt.;Ferment|Yeast turns the sweet wort into a beer-like wash.;Distil in pot stills|Usually twice, keeping only the heart of the run.;Mature at least three years|Scotch law requires oak casks in Scotland.;Bottle|At 40% or more.')],
'Bourbon':['Mostly corn',S('Mill the grains|At least 51% corn, often with rye or wheat and malt.;Cook the mash|Heat releases starch so it can become sugar.;Sour mash and ferment|A splash of the last batch keeps flavour and acidity steady.;Distil|Usually a column still, then a doubler.;Fill new charred oak|The char gives caramel, vanilla and colour.;Age in the warehouse|Hot summers push spirit into the wood.;Bottle|At 40% or more, with no added colour or flavour.')],
'Beer':['Malted barley',S('Malt the barley|Sprouting then drying prepares the sugars.;Mash|Crushed malt steeps in hot water.;Lauter|The sweet wort is drained off the grain.;Boil with hops|Hops add bitterness and aroma.;Cool|The wort must be cool enough for yeast.;Ferment|Yeast makes alcohol and fizz.;Condition and package|Time smooths the flavour before canning or kegging.')],
'Red wine':['Red grapes',S('Harvest|Picked when sugar and acid are in balance.;Destem and crush|Berries split and release juice.;Ferment on the skins|Skins give red wine its colour and tannin.;Press|The wine is separated from the skins.;Mature|Oak or steel softens and shapes it.;Fine, filter and bottle|Tidies the wine before it is sealed.')],
'White wine':['White grapes',S('Harvest|Often picked cool to keep freshness.;Crush and press|Juice leaves the skins straight away.;Settle the juice|Solids sink so the juice ferments cleanly.;Ferment cool|Low temperatures hold on to fruit aromas.;Rest on the lees|Spent yeast adds texture.;Stabilise and bottle|Stops haze and crystals forming.')],
'Champagne':['Grapes',S('Press gently|Keeps colour out, even from dark grapes.;Make a still base wine|The first fermentation, usually dry and sharp.;Blend the cuvée|Wines and years are combined.;Bottle with sugar and yeast|This starts a second fermentation inside the bottle.;Age on the lees|At least 15 months for non-vintage.;Riddle|Bottles are turned until sediment reaches the neck.;Disgorge, top up and cork|The plug is removed and a dosage sets sweetness.')],
'Gin':['Neutral spirit',S('Make a neutral spirit|Usually distilled from grain to a very high strength.;Gather botanicals|Juniper must lead.;Steep or hang botanicals|In the spirit, or in a basket in the vapour.;Redistil|Carries the botanical oils over.;Cut heads and tails|Only the clean middle of the run is kept.;Dilute and bottle|Water brings it to bottling strength.')],
'Vodka':['Grain or potato',S('Cook the grain or potato|Frees the starch.;Convert starch to sugar|Enzymes do the work.;Ferment|Yeast makes a rough wash.;Distil to high strength|Strips out most flavour.;Filter|Often through charcoal for a cleaner spirit.;Dilute and bottle|Usually to around 37 to 40%.')],
'Tequila':['Blue agave',S('Grow the agave|The plants take around five to seven years or more.;Harvest the piña|Leaves are cut away, leaving the heart.;Cook the hearts|Ovens turn starches into fermentable sugar.;Crush for juice|A mill or stone wheel presses out the sweet liquid.;Ferment|Yeast makes a mild agave wash.;Distil twice|Concentrates and cleans the spirit.;Rest or bottle|Blanco goes straight out; reposado and añejo age in oak.')],
'Mezcal':['Agave',S('Harvest the agave|Many agave species can be used.;Roast in an earth pit|Hot stones and wood give the smoke.;Crush|Traditionally with a stone wheel or by mallet.;Ferment with wild yeast|Fibres and juice sit in open vats.;Distil twice|Often in small copper or clay stills.;Bottle|Commonly unaged.')],
'Cognac':['White grapes',S('Harvest white grapes|Mostly Ugni Blanc.;Ferment into a sharp wine|Low alcohol and high acid suit distilling.;Distil twice in copper pots|The result is called eau-de-vie.;Age in French oak|At least two years.;Blend|Many ages and vineyards are married.;Bottle|VS, VSOP and XO show the youngest age in the blend.')],
'Cider':['Apples',S('Pick ripe apples|A mix of sweet, sharp and tannic fruit helps.;Mill to a pulp|Breaks the fruit open.;Press|Squeezes out the juice.;Ferment|Slow, cool fermentation keeps aroma.;Mature|Flavours round out.;Blend and package|Sweetness and fizz are adjusted.')],
'Sake':['Rice',S('Polish the rice|Removing the outer grain gives a cleaner flavour.;Wash, soak and steam|Prepares the starch.;Grow koji|A mould that turns starch into sugar.;Make the yeast starter|Builds a strong, healthy culture.;Main fermentation|Sugar is made and fermented in the same tank.;Press|Separates sake from the solids.;Pasteurise and mature|Keeps it stable before bottling.')],
'Port':['Douro grapes',S('Harvest in the Douro|Steep, hot river valley vineyards.;Tread or crush|Draws colour and tannin quickly.;Begin fermenting|Sugar starts turning to alcohol.;Add grape spirit|Stops fermentation and keeps sweetness.;Age in wood|Longer in casks gives nutty tawny styles.;Blend and bottle|Balances age and character.')]};

/* [drink, source, why] */
const SOURCES=['Grain','Grapes','Sugar cane','Agave','Apples & pears'];
const FROM=S('Bourbon|0|Mostly corn.;Single malt Scotch|0|Malted barley only.;Rye whiskey|0|Led by rye grain.;Lager|0|Malted barley, sometimes with other grains.;Stout|0|Barley, with roasted grain for colour.;Wheat beer|0|Wheat and barley.;Cognac|1|Distilled white wine.;Armagnac|1|Grape brandy from Gascony.;Champagne|1|Grapes, fermented twice.;Pisco|1|Grape brandy of Peru and Chile.;Grappa|1|Distilled from grape pomace.;Sherry|1|Fortified white wine.;Port|1|Fortified Douro wine.;Prosecco|1|Mainly the Glera grape.;White rum|2|Molasses or cane juice.;Spiced rum|2|Rum with added spices.;Cachaça|2|Fresh cane juice.;Rhum agricole|2|Fresh cane juice, famous in Martinique.;Tequila|3|Blue agave only counts.;Mezcal|3|Roasted agave of many kinds.;Reposado|3|Agave spirit rested in oak.;Calvados|4|Apple brandy from Normandy.;Dry cider|4|Fermented apple juice.;Perry|4|Fermented pear juice.');

/* [cocktail, what goes in, note, colour] */
const MIXES=[['Negroni','Gin|Campari|Sweet vermouth','Equal parts, stirred over ice.','#b3261e'],['Old Fashioned','Bourbon|Sugar|Angostura bitters','Stirred, with orange peel.','#b86a1c'],['Manhattan','Rye whiskey|Sweet vermouth|Angostura bitters','Stirred and served up.','#8e3318'],['Martini','Gin|Dry vermouth','Stirred until very cold.','#dfe6c8'],['Margarita','Tequila|Triple sec|Lime juice','Shaken, often with a salt rim.','#cfe08a'],['Daiquiri','White rum|Lime juice|Sugar syrup','Three things, shaken hard.','#e4ecc0'],['Mojito','White rum|Lime juice|Sugar|Mint|Soda water','Built in the glass.','#bfe2a0'],['Whisky Sour','Bourbon|Lemon juice|Sugar syrup','Egg white is optional.','#e0a83a'],['Espresso Martini','Vodka|Coffee liqueur|Espresso|Sugar syrup','Shake hard for the foam.','#4a2b18'],['Moscow Mule','Vodka|Ginger beer|Lime juice','Traditionally in a copper mug.','#e6cf8b'],['Dark ’n’ Stormy','Dark rum|Ginger beer|Lime juice','Rum floats on top.','#9a5a20'],['Aperol Spritz','Aperol|Prosecco|Soda water','Built over ice.','#f07a2a'],['Cosmopolitan','Citrus vodka|Triple sec|Lime juice|Cranberry juice','Shaken and served up.','#d8486a'],['Sidecar','Cognac|Triple sec|Lemon juice','A sour built on brandy.','#d9962f'],['Boulevardier','Bourbon|Campari|Sweet vermouth','A Negroni with whiskey.','#9c2c16'],['Paloma','Tequila|Lime juice|Grapefruit soda','Long, salty and bright.','#f2a08a'],['Piña Colada','White rum|Coconut cream|Pineapple juice','Blended or shaken.','#f3e3a0'],['French 75','Gin|Lemon juice|Sugar syrup|Champagne','Topped with bubbles.','#f0e2a4'],['Caipirinha','Cachaça|Lime|Sugar','Muddled in the glass.','#d5e59a'],['Last Word','Gin|Green Chartreuse|Maraschino liqueur|Lime juice','Equal parts.','#b9d96a'],['Paper Plane','Bourbon|Aperol|Amaro Nonino|Lemon juice','Equal parts, shaken.','#e0662a'],['Mai Tai','Aged rum|Orange curaçao|Orgeat|Lime juice','Orgeat is an almond syrup.','#d98a2b']];
/* things too alike to offer against each other */
const ALIKE=['Bourbon|Rye whiskey','Lime juice|Lemon juice|Lime','Sugar|Sugar syrup|Orgeat','Triple sec|Orange curaçao','White rum|Dark rum|Aged rum|Cachaça','Vodka|Citrus vodka','Prosecco|Champagne','Coffee liqueur|Espresso'].map(a=>a.split('|'));

/* [drink, typical ABV %] */
const PROOF=S('Light beer|2.7;Full-strength lager|4.8;Apple cider|5;IPA|6.5;Moscato|7;Aperol|11;Prosecco|11.5;Shiraz|14.5;Sake|15.5;Sweet vermouth|16.5;Baileys|17;Tawny port|19.5;Campari|25;Limoncello|28;Fireball|33;Jägermeister|35;London dry gin|40;Green Chartreuse|55;Navy strength gin|57;Overproof rum|63').map(([a,b])=>[a,+b]);

/* [drink, home, note] */
const WORLD=S('Tequila|Mexico|Centred on the state of Jalisco.;Cognac|France|Named for a town in the west.;Pisco Sour|Peru|The national cocktail.;Cachaça|Brazil|The base of a Caipirinha.;Calvados|France|Apple brandy from Normandy.;Port|Portugal|Shipped from the city of Porto.;Sherry|Spain|From around Jerez.;Grappa|Italy|Made from what the winemaker leaves.;Bourbon|United States|Kentucky makes most of it.;Sake|Japan|Brewed from rice.;Soju|Korea|The everyday spirit there.;Baijiu|China|Often distilled from sorghum.;Aquavit|Norway|A Scandinavian caraway spirit.;Jägermeister|Germany|A herbal liqueur from Wolfenbüttel.;Guinness|Ireland|Brewed in Dublin since 1759.;Pilsner|Czechia|Born in the city of Plzeň.;Campari|Italy|Created in Piedmont, made famous in Milan.;Mojito|Cuba|A Havana classic.;Cava|Spain|Mostly from Catalonia.;Ouzo|Greece|Anise, and clouds with water.;Tokaji|Hungary|A famous sweet wine.;Cointreau|France|Made near Angers.;Mount Gay|Barbados|Records go back to 1703.;Lark|Australia|A Tasmanian whisky pioneer.;Bundaberg|Australia|Queensland rum.;Stella Artois|Belgium|From Leuven.;Heineken|Netherlands|Founded in Amsterdam.;Glenfiddich|Scotland|A Speyside single malt.');

/* ---------- shell ---------- */
const GAMES=[
 {id:'nose',name:'Nose & Palate',line:'Match the drink to how it tastes',art:'<path class="g-sway" d="M20 14h24c0 12-5 19-12 19s-12-7-12-19zM32 33v15M23 50h18"/><path class="g-steam" d="M27 10q-3-4 0-8M37 10q3-4 0-8"/>'},
 {id:'still',name:'The Still Room',line:'Put the making in order',art:'<path d="M18 50h24M22 50c-8-4-9-18 2-22v-8h12v8c11 4 10 18 2 22M30 20c0-10 18-12 22 2v14"/><circle class="g-drip" cx="52" cy="40" r="2.5" fill="currentColor"/><path class="g-flame" d="M26 60q4-9 6-2 3-6 6 2"/>'},
 {id:'source',name:'Grain, Grape or Cane',line:'What is it made from?',art:'<path d="M20 16h24q8 16 0 32H20q-8-16 0-32zM15 26h34M15 38h34"/><g class="g-drop"><circle cx="32" cy="6" r="3" fill="currentColor"/></g>'},
 {id:'mix',name:'Shake It',line:'Build the cocktail',art:'<g class="g-shake"><path d="M20 22h24l-4 34H24zM22 22l2-8h16l2 8M28 14l1-7h6l1 7"/></g>'},
 {id:'proof',name:'Higher Proof',line:'Which one is stronger?',art:'<path d="M26 8h12v32a10 10 0 1 1-12 0z"/><path class="g-rise" d="M32 48V22" stroke-width="5"/>'},
 {id:'world',name:'Grand Tour',line:'Where does it come from?',art:'<circle cx="32" cy="32" r="21"/><path d="M11 32h42M32 11q-14 21 0 42M32 11q14 21 0 42"/><g class="g-orbit"><circle cx="32" cy="4" r="3" fill="currentColor"/></g>'}];
const bests=()=>{try{return JSON.parse(localStorage.getItem('drinks-best'))||{}}catch(e){return{}}};
let play=null; // the game in progress

const parlour=el('dialog');parlour.id='parlour';parlour.setAttribute('aria-labelledby','gtitle');
parlour.innerHTML='<div class="head"><h2 id="gtitle">The Study</h2><button type="button" id="gclose" class="x" aria-label="Close"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M7 7l10 10M17 7L7 17"/></svg></button></div><div id="gbody"></div>';
document.body.append(parlour);
const gbody=()=>$('gbody');
function stopGame(){if(play){play.dead=true;play.timers.forEach(clearTimeout);play=null}}
$('gclose').onclick=()=>{if(play||libraryOpen)hub();else parlour.close()};
parlour.addEventListener('cancel',e=>{if(play||libraryOpen){e.preventDefault();hub()}});
parlour.addEventListener('close',stopGame);
const later=(ms,fn)=>{const p=play;p.timers.push(setTimeout(()=>{if(!p.dead)fn()},ms))};
const move=(n,k,o)=>calm()||!n.animate?null:n.animate(k,o);
const rise=nodes=>[...nodes].forEach((n,i)=>move(n,[{opacity:0,transform:'translateY(22px) scale(.97)'},{opacity:1,transform:'none'}],{duration:520,delay:i*65,easing:EASE,fill:'backwards'}));

function hub(){
  stopGame();libraryOpen=false;$('gtitle').textContent='The Study';const best=bests();
  const list=el('div','tiles'),look=document.documentElement.dataset.look||'noir';
  const score=g=>best[g.id]!=null?'Best '+best[g.id]+'%':'New';
  const own=GAMES.find(g=>g.look===look);
  if(own){
    const t=btn(null,()=>start(own.id),'tile feature'),pic=el('img');pic.alt='';pic.src='art/'+(look==='noir'?'gatsby':look==='ivory'?'champagne':look)+'.webp';
    t.append(el('small','','This theme’s game'),pic,el('strong','',own.name),el('span','',own.line),el('em','',score(own)));
    list.append(t);
  }
  const words=GAMES.find(g=>g.words===look);
  if(words){
    const t=btn(null,()=>start(words.id),'tile feature wordtile');
    t.append(el('small','','Word origins'),el('b','glyph','Æ'),el('strong','',words.name),el('span','',words.line),el('em','',score(words)));
    list.append(t);
  }
  for(const g of GAMES.filter(g=>!g.look&&!g.words)){
    const t=btn(null,()=>start(g.id),'tile');
    t.innerHTML=`<svg viewBox="0 0 64 64" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linejoin="round" stroke-linecap="round">${g.art}</svg>`;
    t.append(el('strong','',g.name),el('span','',g.line),el('em','',score(g)));
    list.append(t);
  }
  const shelves=el('div','seg shelves');shelves.append(btn('The Library',library),btn('Word Cabinet',cabinet));
  gbody().replaceChildren(list,shelves);parlour.scrollTop=0;rise(list.children);
}
function start(id,skip){
  stopGame();libraryOpen=false;const g=GAMES.find(x=>x.id===id);
  $('gtitle').textContent=g.name;parlour.scrollTop=0;
  if(!skip&&INTRO[id]){
    const[about,drinks]=INTRO[id],c=el('div','brief');
    c.append(el('p','kicker','Before you start'),el('p','about',about),btn('Start',()=>start(id,true),'primary gstart'));
    if(drinks.length)c.append(loreCard('Drinks you’ll meet',drinks));
    play={id,brief:true,timers:[],dead:false};gbody().replaceChildren(c);rise(c.children);return;
  }
  play={id,right:0,total:0,streak:0,round:0,rounds:1,timers:[],dead:false};
  const top=el('div','gtop'),pips=el('div','pips'),streak=el('span','streak');
  const stage=el('div','stage');top.append(pips,streak);gbody().replaceChildren(top,stage);
  Object.assign(play,{pips,stage,streakEl:streak});
  PLAY[id]();
}
function progress(n,done){
  if(play.pips.children.length!==n)play.pips.replaceChildren(...Array.from({length:n},()=>el('i')));
  [...play.pips.children].forEach((p,i)=>p.className=i<done?'on':i===done?'now':'');
}
function show(...nodes){play.stage.replaceChildren(...nodes);rise(play.stage.children);parlour.scrollTop=0}
function burst(at,n=18){
  if(calm())return;const r=at.getBoundingClientRect(),x=r.left+r.width/2,y=r.top+r.height/2;
  for(let i=0;i<n;i++){
    const s=el('i','spark'+(i%3?'':' alt'));s.style.left=x+'px';s.style.top=y+'px';parlour.append(s);
    const a=i/n*Math.PI*2+Math.random(),d=50+Math.random()*90;
    s.animate([{transform:'translate(0,0) rotate(45deg) scale(1.3)',opacity:1},{transform:`translate(${Math.cos(a)*d}px,${Math.sin(a)*d}px) rotate(225deg) scale(.6)`,opacity:1,offset:.6},{transform:`translate(${Math.cos(a)*d*1.15}px,${Math.sin(a)*d+60}px) rotate(320deg) scale(0)`,opacity:0}],{duration:800+Math.random()*300,easing:'cubic-bezier(.15,.7,.4,1)'}).onfinish=()=>s.remove();
  }
}
function mark(ok,node){
  play.total++;
  if(ok){play.right++;play.streak++;burst(node);buzz(20);node.classList.add('yes');move(node,[{transform:'scale(1)'},{transform:'scale(1.05)'},{transform:'scale(1)'}],{duration:360,easing:'ease-out'})}
  else{play.streak=0;buzz([40,60,40]);node.classList.add('no');move(node,[0,-10,9,-6,4,0].map(x=>({transform:`translateX(${x}px)`})),{duration:420})}
  play.streakEl.textContent=play.streak>1?play.streak+' in a row':'';
  if(play.streak>1)move(play.streakEl,[{transform:'scale(1.6)'},{transform:'scale(1)'}],{duration:400,easing:EASE});
}
function next(label,fn){if(!play.id.startsWith('words-')&&play.stage.querySelector('.yes,.no,.fact'))knowDrinks();const b=btn(label,fn,'primary gnext');play.stage.append(b);rise([b]);b.scrollIntoView({block:'nearest',behavior:calm()?'auto':'smooth'})}
function finish(){
  const pc=play.total?Math.round(play.right/play.total*100):0,id=play.id,best=bests();
  const fresh=best[id]==null||pc>best[id];if(fresh){best[id]=pc;try{localStorage.setItem('drinks-best',JSON.stringify(best))}catch(e){}}
  const word=pc===100?'Flawless':pc>=75?'Very fine':pc>=50?'Coming along':'Another round?';
  const ring=el('div','ring');ring.innerHTML='<svg viewBox="0 0 120 120" aria-hidden="true"><circle cx="60" cy="60" r="52" class="track"/><circle cx="60" cy="60" r="52" class="arc" pathLength="100" stroke-dasharray="'+pc+' 100"/></svg><b>0%</b>';
  const again=btn('Play again',()=>start(id,true),'primary'),back=btn('All games',hub),row=el('div','seg');row.append(back,again);
  progress(1,1);show(ring,el('p','gbig',word),el('p','meta gcentre',play.right+' of '+play.total+(fresh&&pc?' · a new best':'')),row);
  const b=ring.querySelector('b');
  if(calm())b.textContent=pc+'%';else{
    move(ring.querySelector('.arc'),[{strokeDasharray:'0 100'},{strokeDasharray:pc+' 100'}],{duration:1100,easing:EASE});
    const t0=performance.now(),tick=t=>{const k=Math.min(1,(t-t0)/1100);b.textContent=Math.round(pc*(1-(1-k)**3))+'%';if(k<1&&b.isConnected)requestAnimationFrame(tick);else if(pc>=75&&b.isConnected)burst(ring,36)};requestAnimationFrame(tick);
  }
}
/* one question with a few choices; answer is the right one */
function ask({kicker,heading,choices,answer,note,then,label}){
  const list=el('div','choices');
  for(const c of choices){
    const b=btn(c,()=>{
      if(list.dataset.done)return;list.dataset.done=1;mark(c===answer,b);
      for(const o of list.children){o.disabled=true;if(o.textContent===answer)o.classList.add('yes')}
      if(note)play.stage.append(el('p','fact',note));
      next(label||'Next',then);
    },'choice');
    list.append(b);
  }
  show(el('p','kicker',kicker),el('p','gbig',heading),list);
}

/* ---------- the six games ---------- */
function nosePool(){
  const out=[];
  for(const cat in BY_BRAND)for(const b in BY_BRAND[cat])out.push({cat,name:b,text:BY_BRAND[cat][b]});
  for(const cat of['Wine','Rum','Gin','Whisky','Beer','Fortified','Brandy & cognac','Tequila & mezcal'])for(const t in BY_TYPE[cat])out.push({cat,name:t,text:BY_TYPE[cat][t]});
  return out;
}
const PLAY={
nose(){
  const pool=nosePool(),picks=[],cats=new Set;
  for(const d of shuffle(pool)){if(!cats.has(d.cat)){picks.push(d);cats.add(d.cat)}if(picks.length===3)break}
  let n=0,part=0;
  const step=()=>{
    const d=picks[n],heads=TASTING[d.cat].map(h=>h[0]),words=s=>s.split('|')[part].split(',');
    const right=words(d.text),wrong=[];
    for(const o of shuffle(pool.filter(o=>o.cat===d.cat))){
      const w=words(o.text);
      if([right,...wrong].every(x=>w.filter(y=>x.includes(y)).length<2))wrong.push(w);
      if(wrong.length===2)break;
    }
    const say=w=>w.join(' · ');
    progress(9,n*3+part);
    ask({kicker:d.cat+' · '+heads[part],heading:d.name,choices:shuffle([right,...wrong]).map(say),answer:say(right),
      label:n===2&&part===2?'See your score':part===2?'Next drink':'Next: '+heads[part+1]?.toLowerCase(),
      note:part===2?'Typical '+d.name+': '+d.text.replace(/\|/g,'; ').replace(/,/g,', ').toLowerCase()+'.':'',
      then:()=>{if(++part===3){part=0;n++}n===3?finish():step()}});
  };
  step();
},
still(last){
  const name=some(Object.keys(MAKING).filter(k=>k!==play.last),1)[0];play.last=name;
  const [base,stages]=MAKING[name];
  const vat=el('div','vat'),liquid=el('i');vat.append(liquid,el('span','','0 of '+stages.length));
  const slots=el('ol','slots'),tray=el('div','tray');let placed=0,tries=0;
  const hint=el('p','fact','Tap the stages in the order they happen.');
  const cards=shuffle(stages.map((s,i)=>i));
  for(let i=0;i<stages.length;i++)slots.append(el('li','empty'));
  for(const i of cards){
    const b=btn(stages[i][0],()=>{
      if(i!==placed){
        tries++;mark(false,b);later(450,()=>b.classList.remove('no'));
        hint.textContent=tries>1&&placed<stages.length?'Hint: '+stages[placed][1]:'Not yet. Something comes before that.';return;
      }
      mark(true,b);tries=0;
      const li=slots.children[placed];li.className='';li.replaceChildren(el('strong','',stages[i][0]),el('span','',stages[i][1]));
      move(li,[{opacity:0,transform:'translateX(-40px)'},{opacity:1,transform:'none'}],{duration:450,easing:EASE});
      placed++;b.remove();hint.textContent=stages[i][1];
      liquid.style.height=placed/stages.length*100+'%';vat.lastChild.textContent=placed+' of '+stages.length;
      progress(stages.length,placed);
      if(placed===stages.length){hint.textContent=name+' is made. Read it back from the top.';burst(vat,40);next('See your score',finish)}
    },'choice');
    tray.append(b);
  }
  progress(stages.length,0);
  show(el('p','kicker','Made from '+base.toLowerCase()),el('p','gbig',name),vat,hint,tray,slots);
},
source(){
  const deck=some(FROM,12);let n=0;
  const step=()=>{
    const [name,k,why]=deck[n];progress(deck.length,n);
    const card=el('div','flip');card.append(el('p','gbig',name));
    const timer=el('div','fuse'),spark=el('i');timer.append(spark);
    const bins=el('div','bins');let done=false;
    const fact=el('p','fact','');
    const answer=(j,node)=>{
      if(done)return;done=true;run?.pause();
      const ok=j===+k;mark(ok,node||card);
      [...bins.children][+k].classList.add('yes');
      if(ok)move(card,[{transform:'none',opacity:1},{transform:`translateY(150px) scale(.15) rotate(${(j-2)*25}deg)`,opacity:0}],{duration:520,delay:120,easing:'ease-in',fill:'forwards'});
      fact.textContent=(ok?'':j<0?'Time. ':'')+name+': '+why;
      next(n+1===deck.length?'See your score':'Next',()=>++n===deck.length?finish():step());
    };
    SOURCES.forEach((s,j)=>bins.append(btn(s,e=>answer(j,e.currentTarget),'choice')));
    show(card,timer,bins,fact);
    move(card,[{transform:'translateY(-60px) rotateX(70deg)',opacity:0},{transform:'none',opacity:1}],{duration:450,easing:EASE});
    const run=spark.animate([{transform:'scaleX(1)'},{transform:'scaleX(0)'}],{duration:7000,fill:'forwards'});
    run.onfinish=()=>{if(!play?.dead&&spark.isConnected)answer(-1)};
  };
  step();
},
mix(){
  const deck=some(MIXES,4),all=[...new Set(MIXES.flatMap(m=>m[1].split('|')))];let n=0;
  const step=()=>{
    const [name,list,note,colour]=deck[n],need=list.split('|'),chosen=new Set;progress(4,n);
    const banned=new Set([...need,...ALIKE.filter(g=>g.some(x=>need.includes(x))).flat()]);
    const offer=[...need],pool=shuffle(all.filter(x=>!banned.has(x)));
    while(offer.length<9)offer.push(pool.pop());
    const shaker=el('div','shaker');
    shaker.innerHTML=`<svg viewBox="0 0 120 130" aria-hidden="true"><clipPath id="cup"><path d="M32 40h56l-9 78H41z"/></clipPath><g clip-path="url(#cup)"><rect class="liq" x="0" y="40" width="120" height="90" fill="${colour}" style="transform:translateY(90px)"/></g><g fill="none" stroke="var(--gold)" stroke-width="2.5" stroke-linejoin="round"><path d="M32 40h56l-9 78H41z"/><g class="lid"><path d="M34 40l5-16h42l5 16M50 24l2-12h16l2 12"/></g></g></svg>`;
    const liq=shaker.querySelector('.liq'),count=el('p','fact',need.length+' ingredients. Add them to the shaker.');
    const shelf=el('div','bottles');
    const go=btn('Shake it',()=>{
      go.disabled=true;const ok=chosen.size===need.length&&need.every(x=>chosen.has(x));
      for(const b of shelf.children){b.disabled=true;if(need.includes(b.textContent))b.classList.add('yes');else if(chosen.has(b.textContent))b.classList.add('no')}
      move(shaker,[0,-18,16,-22,20,-18,14,-8,0].map((r,i)=>({transform:`rotate(${r}deg) translateY(${i%2?-12:6}px)`})),{duration:900,easing:'ease-in-out'});
      buzz([30,40,30,40,30,40,30]);
      later(calm()?100:950,()=>{liq.style.transform='translateY(0)';mark(ok,shaker);go.remove();
        count.textContent=(ok?'':'It was '+need.join(', ')+'. ')+note;next(n===3?'See your score':'Next cocktail',()=>++n===4?finish():step())});
    },'primary gnext');
    go.disabled=true;
    for(const item of shuffle(offer)){
      const b=btn(item,()=>{
        chosen.has(item)?chosen.delete(item):chosen.add(item);
        b.setAttribute('aria-pressed',chosen.has(item));go.disabled=!chosen.size;
        liq.style.transform=`translateY(${90-Math.min(chosen.size,6)*11}px)`;
        move(shaker,[{transform:'scale(1)'},{transform:'scale(1.06,.94)'},{transform:'scale(1)'}],{duration:260});
      },'choice');
      b.setAttribute('aria-pressed',false);shelf.append(b);
    }
    show(el('p','gbig',name),shaker,count,shelf,go);
  };
  step();
},
proof(){
  let n=0,champ=some(PROOF,1)[0];const used=new Set([champ[0]]);
  const step=()=>{
    progress(10,n);
    const other=some(PROOF.filter(p=>!used.has(p[0])&&Math.abs(p[1]-champ[1])>=1),1)[0];used.add(other[0]);
    const duo=el('div','duo');let done=false;
    const bottles=[champ,other].map(([name,abv])=>{
      const b=btn(null,()=>{
        if(done)return;done=true;const top=Math.max(champ[1],other[1]);mark(abv===top,b);
        bottles.forEach((x,i)=>{const v=[champ,other][i][1];x.querySelector('i').style.height=Math.max(6,v/65*100)+'%';x.querySelector('em').textContent='about '+v+'%';if(v===top)x.classList.add('yes')});
        next(n===9?'See your score':'Next pair',()=>{champ=abv===top?[name,abv]:champ[1]===top?champ:other;++n===10?finish():step()});
      },'bottle');
      const gauge=el('span','gauge');gauge.append(el('i'));b.append(gauge,el('strong','',name),el('em','','?'));duo.append(b);return b;
    });
    show(el('p','kicker','Tap the stronger drink'),duo);
  };
  step();
},
world(){
  const deck=some(WORLD,8),places=[...new Set(WORLD.map(w=>w[1]))];let n=0;
  const step=()=>{
    const [name,home,note]=deck[n];progress(8,n);
    ask({kicker:'Where does it come from?',heading:name,choices:shuffle([home,...some(places.filter(p=>p!==home),3)]),answer:home,note,label:n===7?'See your score':'Next stop',then:()=>{if(++n===8)return finish();step()}});
    const globe=el('div','globe');globe.innerHTML='<svg viewBox="0 0 64 64" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="1">'+'<circle cx="32" cy="32" r="28"/><path d="M4 32h56M8 18h48M8 46h48M32 4v56"/><ellipse class="mer" cx="32" cy="32" rx="14" ry="28"/><ellipse class="mer two" cx="32" cy="32" rx="14" ry="28"/></svg>';
    play.stage.insertBefore(globe,play.stage.children[2]);
  };
  step();
}};

/* the way in: beside My drinks and Want to try */
const learn=btn('Learn',()=>{hub();parlour.showModal();parlour.scrollTop=0},'');learn.id='learn';$('shelf').append(learn);
