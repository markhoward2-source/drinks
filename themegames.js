/* One game for each theme. They run inside The Study (games.js) and use its shell: show, mark, next, progress, finish.
   A new theme adds one entry with its `look` and a PLAY function of the same id. Drinks facts live beside each game. */
const lookNow=()=>document.documentElement.dataset.look||'noir';
const pict=(n,cls='')=>{const i=el('img',cls);i.src='art/fig-'+n+'.webp';i.alt='';i.draggable=false;return i};
const plate=(n,cls='')=>{const i=el('img',cls);i.src='art/'+n+'.webp';i.alt='';return i};
const box=(cls,...kids)=>{const d=el('div',cls);d.append(...kids.filter(Boolean));return d};
const kick=(k,h)=>[el('p','kicker',k),el('p','gbig',h)];
const fact=t=>{const p=el('p','fact',t);play.stage.append(p);rise([p]);return p};
const onward=(i,total,again,label)=>next(i+1<total?label||'Next':'See how you did',i+1<total?()=>again(i+1):finish);
/* press and hold: calls tick(seconds since last frame) while held, then done() on release */
function holdButton(label,tick,done){
  const b=btn(label,null,'primary hold');let on=false,last=0,used=false;
  const frame=t=>{if(!on||!b.isConnected)return;tick(Math.min(.05,(t-last)/1000||0));last=t;requestAnimationFrame(frame)};
  const down=e=>{e.preventDefault();if(on||used)return;on=true;b.classList.add('held');buzz(8);last=performance.now();requestAnimationFrame(frame)};
  const up=()=>{if(!on)return;on=false;used=true;b.classList.remove('held');b.disabled=true;done()};
  b.onpointerdown=e=>{b.setPointerCapture?.(e.pointerId);down(e)};b.onpointerup=b.onpointercancel=up;b.oncontextmenu=e=>e.preventDefault();
  b.onkeydown=e=>{if((e.key===' '||e.key==='Enter')&&!e.repeat)down(e)};b.onkeyup=e=>{if(e.key===' '||e.key==='Enter')up()};
  return b;
}
function slider(min,max,step,value,onInput){
  const r=el('input','dial');r.type='range';r.min=min;r.max=max;r.step=step;r.value=value;
  r.oninput=()=>onInput(+r.value);return r;
}
/* a glass that fills in coloured layers; used where the person pours */
function mixer(capacity){
  const g=box('mixer');g.innerHTML='<svg viewBox="0 0 120 170" aria-hidden="true"><defs><clipPath id="mxc"><path d="M22 12H98L90 154Q89 162 80 162H40Q31 162 30 154Z"/></clipPath><linearGradient id="mxs" x1="0" x2="1"><stop offset="0" stop-color="#000" stop-opacity=".3"/><stop offset=".2" stop-color="#fff" stop-opacity=".34"/><stop offset=".4" stop-color="#fff" stop-opacity="0"/><stop offset=".92" stop-color="#000" stop-opacity=".35"/><stop offset="1" stop-color="#fff" stop-opacity=".2"/></linearGradient></defs><ellipse cx="60" cy="165" rx="42" ry="4" fill="#000" opacity=".25"/><g clip-path="url(#mxc)"><g class="layers"></g><g class="cubes"></g><rect x="18" y="0" width="84" height="170" fill="url(#mxs)"/></g><line class="goal" x1="16" x2="104" y1="0" y2="0" opacity="0"/><path class="shell" d="M22 12H98L90 154Q89 162 80 162H40Q31 162 30 154Z"/><path d="M31 22L37 146" stroke="#fff" stroke-width="4" stroke-linecap="round" opacity=".4" fill="none"/></svg>';
  const layers=g.querySelector('.layers'),H=150,y=ml=>162-Math.min(1,ml/capacity)*H;let total=0,cur,curBase=0;
  g.layer=colour=>{curBase=total;cur=document.createElementNS('http://www.w3.org/2000/svg','rect');cur.setAttribute('x',16);cur.setAttribute('width',88);cur.setAttribute('fill',colour);layers.append(cur);return g};
  g.set=ml=>{total=curBase+ml;cur.setAttribute('y',y(total));cur.setAttribute('height',y(curBase)-y(total)+.6)};
  g.goal=ml=>{const l=g.querySelector('.goal');l.setAttribute('y1',y(ml));l.setAttribute('y2',y(ml));l.setAttribute('opacity',1)};
  g.cubes=g.querySelector('.cubes');g.total=()=>total;g.y=y;
  return g;
}

GAMES.push(
 {id:'t-noir',look:'noir',name:'The Back Room',line:'Pour a Prohibition cocktail by hand'},
 {id:'t-ivory',look:'ivory',name:'The Cellar Master',line:'Champagne bottles and sweetness'},
 {id:'t-dracula',look:'dracula',name:'The Red Cellar',line:'Find the grape by candlelight'},
 {id:'t-moby',look:'moby',name:'The Harpoon',line:'Strike the right strength'},
 {id:'t-austen',look:'austen',name:'The Dinner Party',line:'Match each dish to its drink'},
 {id:'t-hemingway',look:'hemingway',name:'Gone Fishing',line:'Catch a Cuban cocktail'},
 {id:'t-bond',look:'bond',name:'Casino Night',line:'Back your glass. Shaken or stirred?'},
 {id:'t-murakami',look:'murakami',name:'The Highball',line:'Make one drink, properly'},
 {id:'t-meridian',look:'meridian',name:'The Agave Trail',line:'Cross the desert on what you know'},
 {id:'t-orwell',look:'orwell',name:'Ministry of Truth',line:'Stamp out drinking myths'},
 {id:'t-lot49',look:'lot49',name:'The Dead Letter Office',line:'Unscramble the secret words'},
 {id:'t-noise',look:'noise',name:'Aisle Nine',line:'Count the standard drinks'},
 {id:'t-melway',look:'melway',name:'Out of Town',line:'Which way to the wine country?'},
 {id:'t-lola',look:'lola',name:'Backwards Glass',line:'Read the names in the mirror'});

/* ---------- West Egg (dark): pour by hand ---------- */
const SPEAKEASY=[
 ["Bee's Knees",'Gin, lemon and honey: a Prohibition favourite.',[['Gin',60,'#cfe6e2'],['Lemon juice',22.5,'#efd95a'],['Honey syrup',22.5,'#d79a2b']],'Shake hard with ice and strain into a chilled coupe.'],
 ['Last Word','Four equal parts, first poured in Detroit.',[['Gin',22.5,'#cfe6e2'],['Green Chartreuse',22.5,'#8fae2e'],['Maraschino',22.5,'#ecdcc4'],['Lime juice',22.5,'#b9d65c']],'Shake with ice and strain. Equal parts keeps it balanced.'],
 ['Southside','Gin, lime and mint.',[['Gin',60,'#cfe6e2'],['Lime juice',30,'#b9d65c'],['Sugar syrup',15,'#e9e2c8']],'Shake with mint leaves and ice, then fine-strain.'],
 ['Sidecar','Cognac sharpened with lemon.',[['Cognac',50,'#a8581f'],['Triple sec',20,'#e8a13c'],['Lemon juice',20,'#efd95a']],'Shake with ice and strain into a chilled glass.']];
PLAY['t-noir']=()=>{
  const menu=some(SPEAKEASY,3);let score=0;
  const drink=(i)=>{
    const[name,story,parts,method]=menu[i],total=parts.reduce((a,p)=>a+p[1],0),glass=mixer(total*1.2);
    const list=el('ol','recipe'),read=el('p','readout','0 ml'),dock=box('dock'),bottle=pict('spirit','pourer');
    parts.forEach(([n,ml])=>{const li=el('li');li.append(el('span','',n),el('b','',ml+' ml'));list.append(li)});
    progress(menu.length,i);
    show(...kick(story,name),box('counter',list,box('rig',bottle,glass)),read,dock);
    const step=k=>{
      const[n,target,colour]=parts[k];[...list.children].forEach((li,j)=>li.classList.toggle('now',j===k));
      glass.layer(colour);glass.goal(glass.total()+target);let ml=0;read.textContent=n+': 0 ml';
      dock.replaceChildren(holdButton('Hold to pour '+n.toLowerCase(),dt=>{ml+=dt*24;glass.set(ml);read.textContent=n+': '+Math.round(ml)+' ml';bottle.classList.add('tip')},()=>{
        bottle.classList.remove('tip');const off=ml-target,ok=Math.abs(off)<=5,li=list.children[k];
        li.classList.remove('now');mark(ok,li);
        read.textContent=ok?'A clean pour: '+Math.round(ml)+' ml':(off>0?'Heavy hand: ':'Short measure: ')+Math.round(ml)+' ml, wanted '+target;
        later(850,()=>{if(k+1<parts.length)step(k+1);else{dock.replaceChildren();fact(method);onward(i,menu.length,drink,'Next order')}});
      }));
    };
    step(0);
  };
  drink(0);
};

/* ---------- West Egg (ivory): champagne ---------- */
const BOTTLES=[['Quarter (piccolo)',.1875],['Demi',.375],['Bottle',.75],['Magnum',1.5],['Jeroboam',3],['Methuselah',6],['Salmanazar',9],['Balthazar',12],['Nebuchadnezzar',15]];
const DOSAGE=[['Brut Nature',0,3,'Under 3 g a litre, with no sugar added.'],['Extra Dry',12,17,'12 to 17 g. Despite the name, sweeter than Brut.'],['Sec',17,32,'17 to 32 g. "Sec" means dry, but this is noticeably sweet.'],['Demi-Sec',32,50,'32 to 50 g: a dessert champagne.'],['Doux',50,70,'Over 50 g, the sweetest and now rare.']];
const bottlesOf=l=>{const n=l/.75;return n>=1?n+(n===1?' standard bottle':' bottles'):(n===.5?'half a bottle':'a quarter bottle')};
PLAY['t-ivory']=()=>{
  const sizes=some(BOTTLES.slice(1),3),doses=some(DOSAGE,3),total=6;
  const pick=i=>{
    const want=sizes[i],set=shuffle([want,...some(BOTTLES.filter(b=>b!==want),3)]),rack=box('rack');
    for(const b of set){
      const h=Math.round(190*Math.cbrt(b[1]/15)),t=btn(null,()=>{
        if(rack.dataset.done)return;rack.dataset.done=1;mark(b===want,t);
        for(const o of rack.children){o.disabled=true;o.querySelector('em').textContent=o.dataset.name+' · '+o.dataset.l+' L';if(o.dataset.name===want[0])o.classList.add('yes')}
        fact('A '+want[0]+' holds '+want[1]+' litres, or '+bottlesOf(want[1])+'.');onward(i,total,j=>j<3?pick(j):dose(j-3));
      },'flask');
      const im=pict('champ');im.style.height=Math.max(44,h)+'px';t.dataset.name=b[0];t.dataset.l=b[1];t.append(im,el('em','',' '));rack.append(t);
    }
    progress(total,i);show(...kick('Bottles drawn to scale','Which is the '+want[0]+'?'),rack);
  };
  const dose=i=>{
    const[name,lo,hi,note]=doses[i],read=el('p','readout'),cubes=box('sugar'),glass=plate('fig-g-flute','flute');let v=25;
    const paint=x=>{v=x;read.textContent=x+' g of sugar per litre';cubes.replaceChildren(...Array.from({length:Math.round(x/4)},()=>el('i')))};
    const r=slider(0,70,1,v,paint),lock=btn('Cork it',()=>{
      lock.remove();r.disabled=true;const ok=v>=lo&&v<=hi;mark(ok,read);
      read.textContent=(ok?'Just right: ':'You chose ')+v+' g'+(ok?'':'. '+name+' is '+(hi===70?'over '+lo:lo+' to '+hi)+' g');fact(note);onward(i+3,total,j=>dose(j-3));
    },'primary gnext');
    paint(v);progress(total,i+3);show(...kick('Set the dosage','Make it '+name),box('dosing',glass,cubes),read,r,lock);
  };
  pick(0);
};

/* ---------- Dracula: red grapes in the dark ---------- */
const REDS=[['Nebbiolo','Tar and roses, firm tannin. The grape of Barolo.'],['Pinot Noir','Pale, silky, red cherry and earth. Red Burgundy.'],['Cabernet Sauvignon','Blackcurrant and cedar. Backbone of the Médoc and Coonawarra.'],['Shiraz','Dark fruit and black pepper. Barossa Valley’s signature.'],['Merlot','Soft and plummy. The heart of Pomerol.'],['Tempranillo','Leather, cherry and vanilla oak. The grape of Rioja.'],['Sangiovese','Sour cherry and dried herbs. The grape of Chianti.'],['Malbec','Inky violet and plum, made famous by Argentina.'],['Grenache','Ripe strawberry and white spice. Leads many Châteauneuf-du-Pape blends.'],['Zinfandel','Jammy and bold; California’s calling card.']];
PLAY['t-dracula']=()=>{
  const rounds=some(REDS,5);
  const hunt=i=>{
    const[name,clue]=rounds[i],room=box('crypt'),grid=box('casks'),dark=box('dark');
    for(const g of shuffle([rounds[i],...some(REDS.filter(x=>x[0]!==name),5)])){
      const c=btn(null,()=>{
        if(room.dataset.done)return;room.dataset.done=1;mark(g[0]===name,c);room.classList.add('lit');
        for(const o of grid.children){o.disabled=true;if(o.textContent===name)o.classList.add('yes')}
        fact(g[0]===name?name+' it is.':'That was the '+g[0]+' cask. You wanted '+name+'.');onward(i,rounds.length,hunt,'Next cask');
      },'cask');
      c.append(pict('cask'),el('span','',g[0]));grid.append(c);
    }
    room.append(grid,dark);
    const light=e=>{const b=room.getBoundingClientRect();room.style.setProperty('--x',e.clientX-b.left+'px');room.style.setProperty('--y',e.clientY-b.top+'px')};
    room.onpointermove=room.onpointerdown=light;
    progress(rounds.length,i);show(...kick('Drag your candle, then tap the cask',clue.replace(new RegExp(name,'g'),'This grape')),room);
  };
  hunt(0);
};

/* ---------- Moby Dick: strength ---------- */
const STRENGTHS=[['A full-strength lager',4,6,'Usually 4.5 to 5 per cent.'],['A glass of table wine',12,15,'Most sits between 12 and 15 per cent.'],['Champagne',12,12.5,'Typically 12 to 12.5 per cent.'],['Port',18,22,'Fortified with grape spirit to about 20 per cent.'],['Baileys Irish Cream',17,17,'17 per cent: far gentler than whiskey.'],['Cointreau',40,40,'40 per cent, as strong as most spirits.'],['Vodka',37,40,'37 to 40 per cent is the usual bottling.'],['Scotch whisky',40,46,'By law at least 40 per cent.'],['Navy strength gin',57,57.5,'About 57 per cent, the old naval "proof".'],['Aperol',11,11,'Just 11 per cent.'],['Sake',14,16,'Usually around 15 per cent.'],['Green Chartreuse',55,55,'A fierce 55 per cent.']];
PLAY['t-moby']=()=>{
  const rounds=some(STRENGTHS,6),MAX=65;
  const hunt=i=>{
    const[name,lo,hi,note]=rounds[i],sea=box('ocean'),iron=pict('harpoon','iron'),ruler=box('ruler'),read=el('p','readout','Tap to throw');
    for(let v=0;v<=60;v+=10){const t=el('i','',v+'%');t.style.left=v/MAX*100+'%';ruler.append(t)}
    const whale=gameWhale(),swell=pict('seaA','swell'),band=box('band');
    sea.append(whale,iron,swell,ruler,band);
    let x=0,dir=1,thrown=false,last=performance.now();const speed=.42+i*.03;
    const sweep=t=>{if(thrown||!sea.isConnected)return;x+=dir*speed*Math.min(.05,(t-last)/1000);last=t;if(x>1){x=1;dir=-1}if(x<0){x=0;dir=1}iron.style.left=x*100+'%';requestAnimationFrame(sweep)};
    const fire=btn('Throw the harpoon',()=>{
      if(thrown)return;thrown=true;fire.remove();const v=x*MAX,ok=v>=lo-1.5&&v<=hi+1.5;
      iron.classList.add('down');band.style.left=Math.max(0,(lo-.6)/MAX*100)+'%';band.style.width=(hi-lo+1.2)/MAX*100+'%';
      later(calm()?0:420,()=>{band.classList.add('on');mark(ok,sea);if(ok)whale.classList.add('struck');read.textContent=(ok?'A strike at ':'You hit ')+Math.round(v)+'%. '+note;onward(i,rounds.length,hunt,'Next throw')});
    },'primary gnext');
    progress(rounds.length,i);show(...kick('How strong is it?',name),sea,read,fire);
    requestAnimationFrame(sweep);
  };
  hunt(0);
};

/* ---------- Austen: dishes and drinks ---------- */
const PAIRS=[['oysters','Oysters','Chablis','Lean, flinty Chardonnay lifts the brine.'],['lamb','Roast lamb','Cabernet Sauvignon','Firm tannin softens against rich meat.'],['duck','Duck breast','Pinot Noir','Bright acid and red fruit suit the richness.'],['goat',"Goat's cheese",'Sauvignon Blanc','A Loire classic: acid meets tang.'],['blue','Blue cheese','Port','Sweetness balances the salt.'],['curry','Spicy curry','Off-dry Riesling','A touch of sugar cools the chilli.'],['steak','Char-grilled steak','Shiraz','Pepper and dark fruit stand up to the char.'],['choc','Dark chocolate','Tawny Port','Nutty and sweet enough not to taste sour.'],['sushi','Sushi','Sake','Clean and gentle, it never crowds the fish.'],['pizza','Pizza Margherita','Chianti','Sangiovese acidity matches the tomato.']];
PLAY['t-austen']=()=>{
  const ok=a=>new Set(a.map(p=>p[2].replace('Tawny ',''))).size===a.length;
  let deal;do deal=shuffle(PAIRS);while(![0,3,6].every(k=>ok(deal.slice(k,k+3))));
  const courses=['The first course','The second course','To finish the evening'];
  const serve=i=>{
    const set=deal.slice(i*3,i*3+3),table=box('table'),tray=box('cards');let held=null,placed=0;
    const given=new Map;
    for(const p of set){
      const seat=btn(null,()=>{
        if(!held||given.has(p))return;given.set(p,held.textContent);seat.querySelector('em').textContent=held.textContent;held.remove();held=null;placed++;seat.classList.add('served');
        if(placed===set.length){
          for(const s of table.querySelectorAll('.seat')){const q=s.pair;mark(given.get(q)===q[2],s);const n=el('small','',given.get(q)===q[2]?q[3]:q[2]+' is the classic. '+q[3]);s.append(n);s.disabled=true}
          tray.remove();onward(i,3,serve,'Next course');
        }
      },'seat');
      seat.pair=p;seat.append(pict('d-'+p[0]),el('strong','',p[1]),el('em','','Tap a drink, then here'));table.append(seat);
    }
    for(const d of shuffle(set.map(p=>p[2]))){
      const c=btn(d,()=>{held=c;for(const o of tray.children)o.setAttribute('aria-pressed',o===c)},'choice');tray.append(c);
    }
    progress(3,i);show(...kick('Seat each glass beside its dish',courses[i]),table,tray);
  };
  serve(0);
};

/* ---------- Hemingway: fish for ingredients ---------- */
const CUBAN=[['Mojito',['White rum','Lime','Sugar','Mint','Soda'],'Muddle the mint gently with lime and sugar, then add rum, ice and soda.'],['Daiquiri',['White rum','Lime','Sugar'],'Shaken hard and served straight up. Named for a beach near Santiago.'],['Hemingway Daiquiri',['White rum','Lime','Grapefruit','Maraschino'],'Made for Hemingway at El Floridita in Havana, without the sugar.'],['Cuba Libre',['White rum','Cola','Lime'],'More than a rum and Coke: the lime makes it.'],['El Presidente',['White rum','Blanc vermouth','Orange curaçao','Grenadine'],'A Havana classic of the 1920s, stirred, not shaken.']];
const NETSAM=['Gin','Vodka','Tequila','Cream','Tonic','Campari','Cola','Mint','Sugar','Soda','Pineapple','Coffee','Honey','Bourbon'];
PLAY['t-hemingway']=()=>{
  const trips=some(CUBAN,3);
  const trip=i=>{
    const[name,need,note]=trips[i],water=box('water'),creel=box('creel'),got=new Set;
    for(const n of need)creel.append(el('span','','?'));
    const school=shuffle([...need,...some(NETSAM.filter(x=>!need.includes(x)&&!(x==='Sugar'&&name.startsWith('Hemingway'))),8-need.length)]);
    school.forEach((thing,k)=>{
      const f=btn(null,()=>{
        if(f.disabled||got.size===need.length)return;f.disabled=true;const hit=need.includes(thing);mark(hit,f);
        if(hit){const slot=creel.children[got.size];got.add(thing);slot.textContent=thing;slot.classList.add('in');f.classList.add('caught');move(slot,[{transform:'scale(1.4)'},{transform:'scale(1)'}],{duration:360,easing:EASE})}
        if(got.size===need.length){for(const o of water.children)o.disabled=true;water.classList.add('still');fact(note);onward(i,trips.length,trip,'Cast again')}
      },'fishb'+(k%2?' back':''));
      f.style.top=2+k*12+'%';f.style.setProperty('--sx',[2,56,28,64,8,48,18,60][k]+'%');f.style.animationDuration=7.5+(k*37%5)+'s';f.style.animationDelay=-((k*53%90)/10+k*.7)+'s';
      f.append(gameFish(k),el('span','',thing));water.append(f);
    });
    progress(trips.length,i);show(...kick('Catch what goes into a',name),creel,water);
  };
  trip(0);
};

/* ---------- Bond: casino ---------- */
const GLASSES={martini:'Martini glass',coupe:'Coupe',rocks:'Rocks glass',highball:'Highball',flute:'Flute',mug:'Copper mug'};
const TABLE=[['Vesper',['martini','coupe'],['Shake'],'Gin, vodka and Lillet. Bond orders it shaken in Casino Royale.'],['Dry Martini',['martini','coupe'],['Stir'],'Spirit-only drinks are stirred, keeping them clear and silky.'],['Negroni',['rocks'],['Stir','Build'],'Equal gin, Campari and sweet vermouth over ice.'],['Manhattan',['martini','coupe'],['Stir'],'Rye, sweet vermouth and bitters, all spirit: stir.'],['Daiquiri',['coupe','martini'],['Shake'],'Citrus means shake.'],['Mojito',['highball'],['Build'],'Built in its own glass, over muddled mint.'],['Gin and Tonic',['highball'],['Build'],'Built over ice; shaking would kill the fizz.'],['Moscow Mule',['mug'],['Build'],'Vodka, ginger beer and lime in copper.'],['French 75',['flute'],['Shake'],'Shake gin, lemon and sugar, then top with champagne.'],['Old Fashioned',['rocks'],['Stir','Build'],'Sugar, bitters and whiskey, stirred over ice.'],['Espresso Martini',['martini','coupe'],['Shake'],'A hard shake gives the crema.']];
PLAY['t-bond']=()=>{
  const hands=some(TABLE,5);let chips=10;
  const deal=i=>{
    const[name,ok,how,note]=hands[i],bank=el('p','bank',chips+' chips'),stakes=box('stakes'),felt=box('felt'),methods=box('methods');
    let stake=1,glass=null,glassBtn=null;
    for(const n of[1,2,3]){const s=btn(null,()=>{if(glass)return;stake=n;for(const o of stakes.children)o.setAttribute('aria-pressed',o===s)},'stake');
      for(let k=0;k<n;k++)s.append(pict(n===3?'chipGold':'chipRed'));s.setAttribute('aria-label','Bet '+n);s.setAttribute('aria-pressed',n===1);stakes.append(s)}
    const offered=shuffle([sample(ok),...some(Object.keys(GLASSES).filter(g=>!ok.includes(g)),3)]);
    for(const g of offered){const b=btn(null,()=>{if(methods.dataset.done)return;glass=g;glassBtn=b;for(const o of felt.children)o.setAttribute('aria-pressed',o===b);methods.classList.add('on')},'glassb');
      b.append(pict('g-'+g),el('span','',GLASSES[g]));b.g=g;felt.append(b)}
    for(const m of['Shake','Stir','Build']){const b=btn(m,()=>{
      if(!glass||methods.dataset.done)return;methods.dataset.done=1;const g=ok.includes(glass),h=how.includes(m);
      mark(g,glassBtn);mark(h,b);for(const o of felt.children){o.disabled=true;if(ok.includes(o.g))o.classList.add('yes')}
      for(const o of methods.children){o.disabled=true;if(how.includes(o.textContent))o.classList.add('yes')}
      chips=Math.max(0,chips+(g&&h?stake:-stake));bank.textContent=chips+' chips';move(bank,[{transform:'scale(1.35)'},{transform:'scale(1)'}],{duration:450,easing:EASE});
      fact(note);if(i+1===hands.length)fact(chips>10?'You leave the table '+(chips-10)+' chips up.':chips===10?'You leave with what you came with.':'The house keeps '+(10-chips)+' of your chips.');
      onward(i,hands.length,deal,'Next hand');
    },'choice');methods.append(b)}
    progress(hands.length,i);show(bank,...kick('Place your bet, pick the glass, then the method',name),stakes,felt,methods);
  };
  deal(0);
};
const sample=a=>a[Math.random()*a.length|0];

/* ---------- Murakami: one proper highball ---------- */
PLAY['t-murakami']=()=>{
  const bar=box('barx'),glass=mixer(190),dock=box('dock'),read=el('p','readout',' '),head=el('p','gbig'),kickr=el('p','kicker');
  const step=(n,h)=>{kickr.textContent='Step '+(n+1)+' of 6';head.textContent=h;dock.replaceChildren();read.textContent=' ';progress(6,n);rise([head,dock])};
  bar.append(pict('record','spin'),glass,pict('cat','puss'));
  show(kickr,head,bar,read,dock);
  const chill=()=>{
    step(0,'Choose your glass, chilled');bar.classList.add('empty');const row=box('tray three');
    for(const g of shuffle(['highball','martini','rocks'])){const b=btn(null,()=>{
      if(row.dataset.done)return;row.dataset.done=1;mark(g==='highball',b);bar.classList.remove('empty');
      read.textContent=g==='highball'?'Tall and narrow: the bubbles last longer.':'A tall, narrow highball glass holds its fizz best.';later(1300,ice)},'glassb');
      b.append(pict('g-'+g),el('span','',GLASSES[g]));row.append(b)}
    dock.append(row);
  };
  const ice=()=>{
    step(1,'Add the ice');let n=0;
    const done=btn('That is enough',()=>{done.disabled=add.disabled=true;mark(n>=5,done);read.textContent=n>=5?'Full to the top: colder, and it melts more slowly.':'Fill it right up. More ice means less dilution.';later(1400,whisky)});
    const add=btn('Drop a cube',()=>{if(n>=6)return;const k=n++,r=document.createElementNS('http://www.w3.org/2000/svg','rect');
      r.setAttribute('x',k%2?62:30);r.setAttribute('y',126-Math.floor(k/2)*44-(k%2?8:0));r.setAttribute('width',30);r.setAttribute('height',34);r.setAttribute('rx',6);r.setAttribute('class','cube');glass.cubes.append(r);buzz(12);
      move(r,[{transform:'translateY(-160px)'},{transform:'translateY(0)'}],{duration:380,easing:'cubic-bezier(.4,0,.8,1)'});read.textContent=n+(n===1?' cube':' cubes')},'primary');
    const row=box('seg');row.append(add,done);dock.append(row);
  };
  let dram=0;
  const whisky=()=>{
    step(2,'One measure of whisky: 30 ml');glass.layer('#c9872c');glass.goal(30);
    dock.append(holdButton('Hold to pour whisky',dt=>{dram+=dt*18;glass.set(dram);read.textContent=Math.round(dram)+' ml'},()=>{
      const ok=Math.abs(dram-30)<=5;mark(ok,read);read.textContent=ok?'One measure, neatly done.':'You poured '+Math.round(dram)+' ml. Aim for 30.';later(1300,stir)}));
  };
  const stir=()=>{
    step(3,'Stir to chill the whisky');read.textContent='Circle your finger on the glass';
    const spoon=box('spoon');bar.append(spoon);let turns=0,prev=null,sum=0;
    const count=el('b','turns','0');
    const moveIt=e=>{if(!e.buttons&&e.type==='pointermove')return;const r=glass.getBoundingClientRect(),a=Math.atan2(e.clientY-r.top-r.height/2,e.clientX-r.left-r.width/2);
      if(prev!=null){let d=a-prev;if(d>Math.PI)d-=Math.PI*2;if(d<-Math.PI)d+=Math.PI*2;sum+=Math.abs(d);const t=Math.floor(sum/(Math.PI*2));if(t!==turns){turns=t;count.textContent=t;buzz(6)}}
      prev=a;spoon.style.transform='translateX('+Math.cos(a)*26+'px) rotate('+Math.cos(a)*9+'deg)'};
    glass.onpointerdown=e=>{prev=null;glass.setPointerCapture?.(e.pointerId);moveIt(e)};glass.onpointermove=moveIt;glass.classList.add('stirring');
    const tap=btn('One turn',()=>{sum+=Math.PI*2.001;turns=Math.floor(sum/(Math.PI*2));count.textContent=turns;spoon.style.transform='translateX('+(turns%2?26:-26)+'px)'});
    const done=btn('Done stirring',()=>{done.disabled=tap.disabled=true;glass.onpointermove=glass.onpointerdown=null;glass.classList.remove('stirring');spoon.remove();
      const ok=turns>=8&&turns<=16;mark(ok,done);read.textContent=ok?turns+' turns: cold, not watery.':turns<8?'A little longer: about a dozen turns.':'Too keen: about a dozen turns is plenty.';later(1400,soda)},'primary');
    const row=box('seg');row.append(tap,done);dock.append(count,row);
  };
  const soda=()=>{
    step(4,'Now the soda: 3 to 4 parts');glass.layer('rgba(214,236,240,.55)');let ml=0;
    dock.append(holdButton('Hold to pour soda',dt=>{ml+=dt*46;glass.set(ml);read.textContent=Math.round(ml)+' ml · 1 to '+(ml/Math.max(1,dram)).toFixed(1)},()=>{
      const k=ml/Math.max(1,dram),ok=k>=2.7&&k<=4.3;mark(ok,read);read.textContent=ok?'1 to '+k.toFixed(1)+'. Bright and clear.':'1 to '+k.toFixed(1)+'. The house ratio is 1 to 3 or 4.';later(1400,lift)}));
  };
  const lift=()=>{
    step(5,'And to finish?');const list=box('choices');
    for(const c of shuffle(['One gentle lift from the bottom','Stir briskly ten times','Shake it over the glass'])){const b=btn(c,()=>{
      if(list.dataset.done)return;list.dataset.done=1;const ok=c.startsWith('One');mark(ok,b);for(const o of list.children){o.disabled=true;if(o.textContent.startsWith('One'))o.classList.add('yes')}
      progress(6,6);fact('A single slow lift mixes the drink and keeps the bubbles.');next('See how you did',finish)},'choice');list.append(b)}
    dock.append(list);
  };
  chill();
};

/* ---------- Blood Meridian: agave ---------- */
const TRAIL=[['Which plant must tequila come from?','Blue Weber agave',['Saguaro cactus','Aloe vera'],'Only blue Weber agave. It is not a cactus.'],['What is the heart of the agave called?','The piña',['The corm','The stave'],'With the leaves cut off it looks like a pineapple.'],['Where does mezcal’s smoke mostly come from?','Roasting the piñas in pits',['Charred barrels','Added wood smoke'],'Earth ovens with hot stones give the smoke.'],['How long is reposado rested in oak?','2 months to under a year',['A week or two','At least five years'],'Reposado means rested.'],['Añejo tequila has spent how long in oak?','At least one year',['At least one month','At least ten years'],'Extra añejo needs at least three.'],['Which state is home to the town of Tequila?','Jalisco',['Sonora','Yucatán'],'Most tequila is made in Jalisco.'],['What is a tahona?','A stone wheel that crushes agave',['A clay drinking cup','A type of still'],'A few distilleries still use it.'],['A tequila not labelled 100% agave is at least…','51% agave sugars',['10% agave sugars','90% agave sugars'],'These are the "mixto" tequilas.'],['What is pulque?','Fermented agave sap, not distilled',['A double-distilled mezcal','A chilli salt'],'Far older than either tequila or mezcal.'],['Roughly how long does blue agave grow before harvest?','Five to seven years or more',['One season','Fifty years'],'A slow crop, which is why supply swings.'],['Sotol is often mistaken for mezcal. It is made from…','The desert spoon plant',['Blue agave','Prickly pear'],'Dasylirion, a relative, not an agave.']];
PLAY['t-meridian']=()=>{
  const road=some(TRAIL,6);let water=3;
  const sky=box('trail'),rider=pict('rider','horse'),flask=box('canteens');
  sky.append(pict('sunset','dusk'),pict('desert','land'));road.forEach((_,i)=>{const a=pict('agave','stop');a.style.left=8+i*15+'%';sky.append(a)});sky.append(rider);
  for(let k=0;k<3;k++)flask.append(el('i'));
  const body=box('');
  show(flask,sky,body);rider.style.left='0%';
  const stop=i=>{
    const[q,answer,wrong,note]=road[i],list=box('choices');
    for(const c of shuffle([answer,...wrong])){const b=btn(c,()=>{
      if(list.dataset.done)return;list.dataset.done=1;const ok=c===answer;mark(ok,b);for(const o of list.children){o.disabled=true;if(o.textContent===answer)o.classList.add('yes')}
      if(!ok){water--;flask.children[water]?.classList.add('gone')}
      rider.style.left=Math.min(84,(i+1)*14)+'%';sky.querySelectorAll('.stop')[i].classList.add(ok?'passed':'dry');
      const tail=el('p','fact',note);body.append(tail);knowDrinks();
      const end=!water||i+1===road.length;
      if(end){body.append(el('p','fact strong',water?'You reach the far ridge with water to spare.':'The canteens are dry. The trail ends here.'));play.total=Math.max(play.total,road.length)}
      const go=btn(end?'See how you did':'Ride on',end?finish:()=>stop(i+1),'primary gnext');body.append(go);rise([tail,go]);go.scrollIntoView({block:'nearest',behavior:calm()?'auto':'smooth'});
    },'choice');list.append(b)}
    progress(road.length,i);body.replaceChildren(...kick('Station '+(i+1)+' of '+road.length,q),list);rise(body.children);parlour.scrollTop=0;
  };
  stop(0);
};

/* ---------- 1984: myths ---------- */
const MYTHS=[['Coffee will sober you up.',false,'It may make you feel alert, but blood alcohol falls only with time.'],['Eating before you drink slows absorption.',true,'Food holds alcohol in the stomach longer.'],['Alcohol warms you up on a cold night.',false,'It widens blood vessels near the skin, so you lose heat faster.'],['"Beer before wine and you’ll feel fine."',false,'A controlled trial in 2019 found the order made no difference.'],['A nightcap gives you better sleep.',false,'You may drop off sooner, but sleep is broken later in the night.'],['An Australian standard drink is 10 g of alcohol.',true,'That is about 12.5 ml of pure alcohol.'],['Bubbles can make alcohol hit faster.',true,'Some studies show carbonation speeds absorption.'],['Absinthe makes you hallucinate.',false,'Its thujone is far too low. The strength of the drink does the work.'],['Dark spirits tend to give rougher hangovers.',true,'They carry more congeners, by-products of fermentation and ageing.'],['A sealed whisky keeps maturing in the bottle.',false,'Whisky ages in the cask. In glass it stays much the same.'],['All sherry is sweet.',false,'Fino and Manzanilla are bone dry.'],['Port and sherry are fortified wines.',true,'Both have grape spirit added.'],['A proper tequila has a worm in the bottle.',false,'Never in tequila. Some mezcals add a larva as a gimmick.'],['Vodka cannot be smelled on the breath.',false,'Alcohol itself shows on the breath, whatever carries it.']];
PLAY['t-orwell']=()=>{
  const file=some(MYTHS,8);
  const read=i=>{
    const[claim,truth,note]=file[i],paper=box('dossier',el('small','','Form '+(1984+i)+' · For review'),el('p','',claim),el('span','imprint')),row=box('stamps');
    for(const[label,v]of[['True',true],['False',false]]){const b=btn(label,()=>{
      if(row.dataset.done)return;row.dataset.done=1;const ok=v===truth,ink=paper.querySelector('.imprint');ink.textContent=label;ink.classList.add(v?'t':'f');
      move(ink,[{transform:'rotate(-12deg) scale(3)',opacity:0},{transform:'rotate(-12deg) scale(.92)',opacity:1,offset:.6},{transform:'rotate(-12deg) scale(1)',opacity:1}],{duration:320,easing:'cubic-bezier(.5,0,.9,.6)'});
      later(calm()?0:260,()=>{move(paper,[{transform:'translateY(7px)'},{transform:'none'}],{duration:180});mark(ok,paper);for(const o of row.children)o.disabled=true;
        fact((ok?'Correct. ':'Incorrect. ')+(truth?'This is true. ':'This is false. ')+note);onward(i,file.length,read,'Next file')});
    },'rubber '+(v?'t':'f'));row.append(b)}
    progress(file.length,i);show(plate('fig-spy','watcher'),...kick('The Ministry requires a ruling',' '),paper,row);
    play.stage.querySelector('.gbig').remove();
  };
  read(0);
};

/* ---------- Lot 49: coded words ---------- */
const WORDS=[['TERROIR','How a place (soil, slope, weather) shows in a wine.'],['TANNIN','The drying grip in red wine and strong tea.'],['DECANT','To pour wine off its sediment, into another vessel.'],['MUDDLE','To crush mint or fruit in the bottom of a glass.'],['SOLERA','The tiered cask system that blends sherry across years.'],['JIGGER','The little double-ended measure behind a bar.'],['BITTERS','Dashed in by the drop; an Old Fashioned needs them.'],['PEAT','Burnt under barley to make some whiskies smoky.'],['DRAM','A Scottish word for a small glass of whisky.'],['MASH','Grain steeped in hot water to free its sugars.'],['LEES','Spent yeast that settles in the bottom of the cask.'],['DOSAGE','The touch of sugar added to champagne before corking.'],['CONGENER','A flavour by-product of fermentation, blamed for hangovers.'],['PROOF','An old measure of strength; in the US, twice the ABV.']];
PLAY['t-lot49']=()=>{
  const post=some(WORDS,5);
  const open=i=>{
    const[word,clue]=post[i],slots=box('slots2'),tiles=box('letters');let at=0,clean=true,slips=0;
    for(const c of word)slots.append(el('b',''));
    let mixed;do mixed=shuffle([...word]);while(mixed.join('')===word);
    const place=t=>{const s=slots.children[at++];s.textContent=t.textContent;s.classList.add('in');t.disabled=true;t.classList.add('used');move(s,[{transform:'translateY(-18px) scale(1.4)',opacity:0},{transform:'none',opacity:1}],{duration:300,easing:EASE});
      if(at===word.length){hint.disabled=true;mark(clean,slots);envelope.classList.add('open');fact(word[0]+word.slice(1).toLowerCase()+': '+clue);onward(i,post.length,open,'Next letter')}};
    for(const c of mixed){const t=btn(c,()=>{
      if(c===word[at])place(t);else{buzz([30,40,30]);if(++slips>1)clean=false;move(t,[0,-8,8,-5,0].map(x=>({transform:'translateX('+x+'px)'})),{duration:300})}},'tilel');tiles.append(t)}
    const hint=btn('Reveal the next letter',()=>{clean=false;place([...tiles.children].find(t=>!t.disabled&&t.textContent===word[at]))});hint.classList.add('hint');
    const envelope=box('envelope',plate('fig-envelope'),el('span','postmark','LOT '+(49+i)));
    progress(post.length,i);show(envelope,...kick('Intercepted: unscramble the word',clue),slots,tiles,hint);
    play.stage.querySelector('.gbig').classList.add('clue');
  };
  open(0);
};

/* ---------- White Noise: standard drinks ---------- */
const AISLE=[['A pot of full-strength beer',285,4.8,'g-highball'],['A schooner of full-strength beer',425,4.8,'g-highball'],['A pint of full-strength beer',570,4.8,'g-highball'],['A 375 ml can of beer',375,4.8,'can'],['A generous 150 ml glass of wine',150,13,'g-coupe'],['A 30 ml shot of spirits',30,40,'g-rocks'],['A whole bottle of wine',750,13,'champ'],['A 700 ml bottle of spirits',700,40,'spirit'],['A flute of champagne, 150 ml',150,12,'g-flute'],['A 330 ml bottle of cider',330,5,'spirit'],['A double gin and tonic, 60 ml of gin',60,40,'g-highball']];
const stdOf=(ml,abv)=>ml/1000*abv*.789;
PLAY['t-noise']=()=>{
  const cart=some(AISLE,5);
  const scan=i=>{
    const[name,ml,abv,art]=cart[i],real=stdOf(ml,abv),big=real>4,read=el('p','readout'),shelf=box('aisle'),laser=box('laser');
    let v=big?10:2;
    const item=art==='can'?box('can',el('span','','BEER')):pict(art,'goods');
    shelf.append(item,el('span','tag',ml+' ml · '+abv+'%'),laser);
    const paint=x=>{v=x;read.textContent=x.toFixed(1)+' standard drinks'};
    const r=slider(0,big?30:5,big?.5:.1,v,paint),go=btn('Scan it',()=>{
      go.remove();r.disabled=true;laser.classList.add('on');buzz(25);
      later(calm()?0:700,()=>{const ok=Math.abs(v-real)<=Math.max(.2,real*.1);mark(ok,shelf);
        read.textContent=real.toFixed(1)+' standard drinks'+(ok?'. Good eye.':'. You said '+v.toFixed(1)+'.');
        fact((ml/1000)+' L × '+abv+'% × 0.789 = '+real.toFixed(1));
        if(i+1===cart.length)fact('Australian guideline for healthy adults: no more than 10 standard drinks a week, and no more than 4 on any one day.');
        onward(i,cart.length,scan,'Next item')});
    },'primary gnext');
    paint(v);progress(cart.length,i);show(...kick('How many standard drinks?',name),shelf,read,r,go);
  };
  scan(0);
};

/* ---------- Melways: which way out of town? (bearings from central Melbourne) ---------- */
const REGIONS=[['Yarra Valley','NE','Cool-climate pinot noir, chardonnay and sparkling, about an hour out past Lilydale.'],['Mornington Peninsula','S','Sea breezes on both sides: pinot noir and chardonnay country.'],['Geelong','SW','Down the highway and round the bay, with pinot noir and shiraz.'],['Macedon Ranges','NW','High and cold, which suits sparkling wine.'],['Heathcote','N','Old red soils and big shiraz.'],['Rutherglen','NE','Up by the Murray, famous for fortified muscat.'],['Grampians','W','A long drive for peppery shiraz.'],['Gippsland','E','A huge, scattered region of small cellar doors, known for pinot noir.'],['Sunbury','NW','One of the oldest vineyard districts in the state, near the airport.']];
PLAY['t-melway']=()=>{
  const trip=some(REGIONS,6);
  const go=i=>{
    const[name,way,note]=trip[i],rose=box('rose');let done=false;
    rose.style.cssText='display:grid;grid-template-columns:repeat(3,64px);gap:10px;justify-content:center;margin:8px 0';
    for(const d of['NW','N','NE','W','','E','SW','S','SE']){
      if(!d){const c=el('span','','CBD');c.style.cssText='display:grid;place-items:center;font-weight:700;letter-spacing:.1em;opacity:.7';rose.append(c);continue}
      const b=btn(d,()=>{if(done)return;done=true;const ok=d===way;mark(ok,rose);for(const x of rose.querySelectorAll('button')){x.disabled=true;if(x.textContent===way)x.classList.add('primary')}
        fact((ok?'That is the way. ':name+' is '+way+' of the city. ')+note);onward(i,trip.length,go,'Next run')});
      b.style.minHeight='52px';rose.append(b)}
    progress(trip.length,i);show(...kick('From the middle of Melbourne, which way?',name),rose);
  };
  go(0);
};

/* ---------- Lola in the Mirror: names written backwards ---------- */
const GLASS=[['MOJITO','White rum, lime, mint, sugar and soda.'],['NEGRONI','Equal parts gin, red vermouth and Campari.'],['ABSINTHE','Strong anise spirit, once blamed for all sorts of things.'],['GIMLET','Gin and lime, sharp and short.'],['SHANDY','Beer cut with lemonade.'],['DAIQUIRI','Rum, lime juice and sugar, shaken.'],['SANGRIA','Red wine steeped with fruit.'],['VERMOUTH','Wine fortified and flavoured with herbs.'],['MARTINI','Gin and a little dry vermouth.'],['BELLINI','Sparkling wine with white peach.'],['SAZERAC','Rye, bitters and an absinthe rinse, from New Orleans.'],['PALOMA','Tequila and grapefruit soda.']];
PLAY['t-lola']=()=>{
  const pages=some(GLASS,6);
  const go=i=>{
    const[word,clue]=pages[i],glass=el('p','gbig',word),opts=box('choices');let done=false;
    glass.style.cssText='transform:scaleX(-1)'+(i>2?' scaleY(-1)':'')+';letter-spacing:.14em';
    opts.style.cssText='display:grid;gap:10px';
    const names=shuffle([word,...some(GLASS.map(g=>g[0]).filter(w=>w!==word),2)]);
    for(const n of names){const b=btn(n[0]+n.slice(1).toLowerCase(),()=>{if(done)return;done=true;const ok=n===word;mark(ok,opts);for(const x of opts.children){x.disabled=true;if(x.textContent.toUpperCase()===word)x.classList.add('primary')}
      glass.style.transition=calm()?'none':'transform .6s';glass.style.transform='none';fact(word[0]+word.slice(1).toLowerCase()+': '+clue);onward(i,pages.length,go,'Next page')});opts.append(b)}
    progress(pages.length,i);show(...kick(i>2?'Upside down in the river. What does it say?':'Caught in the mirror. What does it say?',''),glass,opts);
    play.stage.querySelector('.gbig:empty')?.remove();
  };
  go(0);
};
