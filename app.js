const $=i=>document.getElementById(i);
const el=(t,c,x)=>{const e=document.createElement(t);if(c)e.className=c;if(x!=null)e.textContent=x;return e};
const btn=(text,fn,c)=>{const b=el('button',c,text);b.type='button';b.onclick=fn;return b};
const CUSTOM='Something else…';
/* The Gatsby Scale. Saved as 1-5, so earlier star ratings carry straight over. */
const SCALE=[null,
  ['Valley of Ashes','Not for me again','<path d="M4 18h16M6 18l4-6 3 4 2-3 3 5"/><path d="M9 8h.01M13 6h.01M16 9h.01"/>'],
  ['East Egg','Looks the part, doesn’t do it for me','<path d="M12 4c3.500 0 6 5.500 6 9.500a6 6 0 0 1-12 0C6 9.500 8.500 4 12 4z"/>'],
  ['West Egg','I enjoy it','<path d="M12 6c2.800 0 4.800 4.500 4.800 7.600a4.800 4.800 0 0 1-9.600 0C7.200 10.500 9.200 6 12 6z"/><path d="M12 1v2M4 5l2 2M20 5l-2 2M2 13h2M20 13h2"/>'],
  ['Old Sport','A real favourite','<path d="M5 7h14c0 4-3 6-7 6S5 11 5 7zM12 13v7M8 20h8"/><path d="M8 3h.01M12 2h.01M16 3h.01"/>'],
  ['The Green Light','The best there is','<circle cx="12" cy="12" r="4.500" fill="currentColor"/><path d="M12 1v4M12 19v4M1 12h4M19 12h4M4 4l3 3M17 17l3 3M20 4l-3 3M7 17l-3 3"/>']];
/* How often I have it, saved as 1-3 (0 = not said) */
const OFTEN=['','Rarely','Sometimes','Often'];
/* Dates I had it. After a month of logging, how often is worked out from these. */
const day=(t=new Date(Date.now()-4*36e5))=>t.toLocaleDateString('en-CA'); // a drink after midnight counts as last night
const daysAgo=s=>Math.round((Date.parse(day())-Date.parse(s))/864e5);
const lastHad=d=>d.log?.length?daysAgo(d.log.reduce((a,b)=>a>b?a:b)):null;
const ago=n=>n<1?'today':n===1?'yesterday':n<14?n+' days ago':n<60?Math.round(n/7)+' weeks ago':Math.round(n/30)+' months ago';
function logged(d){
  const log=[...new Set(d.log||[])]; // nights, not glasses: three in one evening is still onceif(d.rating<2||log.length<3)return 0;
  const span=Math.max(...log.map(daysAgo));if(span<30)return 0;
  const perMonth=log.filter(x=>daysAgo(x)<60).length/(Math.min(60,span)/30);
  return perMonth>=4?3:perMonth>=1.5?2:1;
}
const freqOf=d=>logged(d)||d.freq||0;
const often=d=>d.want?'':OFTEN[freqOf(d)]||'';
const badge=n=>{const s=el('span','badge r'+n);s.innerHTML='<svg viewBox="0 0 24 24" aria-hidden="true">'+SCALE[n][2]+'</svg>';return s};
let db=null,drinks=[],filter='All',editing=null,rating=0,freq=0,mode='brands',mcat='Whisky',picked={},shelf='had',want=false,wantLabel='Want to try';
// remove any API key saved by the old auto-fill feature
try{localStorage.removeItem('drinks-claude-key')}catch(e){}
const words=d=>Object.values(d.tags||{}).flat();

/* Drinks saved by earlier versions have only a name and a category. Work out type and brand from the name. */
const RENAMED={'Cider':'Cider & ginger beer','Other spirit':'Other','London dry':'London dry'};
function upgrade(d){
  if(d.brand!==undefined)return d;
  let type=RENAMED[d.type]||d.type,brand='',style='',name=d.name||'';
  if(!CATALOG[type])type='Other';
  const low=name.toLowerCase();
  const hit=CATALOG[type].brands.find(([b])=>low===b.toLowerCase()||low.startsWith(b.toLowerCase()+' '));
  const st=CATALOG[type].types.find(t=>t.toLowerCase()===low);
  if(hit){brand=hit[0];style=hit[1]||'';name=name.slice(brand.length).trim()}
  else if(st){style=st;name=''}
  return {...d,type,brand,style,name};
}
const title=d=>[d.brand,d.name].filter(Boolean).join(' ')||d.style||d.type;
const sub=d=>[d.style&&d.style!==title(d)?d.style:'',d.type].filter(Boolean).join(' · ');

function render(){
  const onShelf=drinks.filter(d=>!!d.want===(shelf==='want'));
  const wanted=drinks.filter(d=>d.want).length;
  for(const b of $('shelf').querySelectorAll('[data-shelf]')){b.setAttribute('aria-pressed',b.dataset.shelf===shelf);if(b.dataset.shelf==='want')b.textContent=wantLabel+(wanted?' ('+wanted+')':'')}
  nudge();
  const cats=['All',...Object.keys(CATALOG).filter(c=>onShelf.some(d=>d.type===c))];
  if(!cats.includes(filter))filter='All';
  $('chips').replaceChildren(...(cats.length>2?cats:[]).map(c=>{const b=btn(c,()=>{filter=c;render()});b.setAttribute('aria-pressed',c===filter);return b}));
  const q=$('q').value.trim().toLowerCase(),s=$('sort').value;
  const key=d=>s==='brand'?d.brand||title(d):d.style||d.type;
  const show=onShelf.filter(d=>(filter==='All'||d.type===filter)&&[d.brand,d.name,d.style,d.type,d.notes,d.place,d.recipe,...words(d)].join(' ').toLowerCase().includes(q))
    .sort((a,b)=>s==='rating'?b.rating-a.rating||freqOf(b)-freqOf(a)||b.added-a.added:s==='new'?b.added-a.added:key(a).localeCompare(key(b)));
  const open=d=>()=>openForm(d),level=d=>d.want?'':SCALE[d.rating]?.[0]||'';
  const tone=d=>(!d.want&&d.rating===5?' top':'')+(!d.want&&d.home?' home':'');
  if(document.documentElement.dataset.layout==='ledger'){
    $('list').replaceChildren(...Object.keys(CATALOG).flatMap(cat=>{
      const group=show.filter(d=>d.type===cat);if(!group.length)return [];
      return [el('h3','',cat),...group.map(d=>{
        const b=btn(null,open(d),'entry'+tone(d)),line=el('span','line');
        line.append(el('strong','',title(d)),el('span','leader'),el('span','lvl',level(d)));
        b.append(line,el('span','meta',[d.style||d.type,often(d)].filter(Boolean).join(' · ')));return tallied(b,d)})];
    }));
  }else $('list').replaceChildren(...show.map(d=>{
    const b=btn(null,open(d),'card'+tone(d));
    let pic;if(d.photo){pic=el('img');pic.src=d.photo;pic.alt=''}else pic=el('span','ph',title(d)[0].toUpperCase());
    const t=el('span','info');
    t.append(el('strong','',title(d)),el('span','meta',[d.style||d.type,level(d),often(d)].filter(Boolean).join(' · ')));
    b.append(pic,t);return tallied(b,d)}));
  if(!show.length){const e=el('div','empty');const a=typeof ART==='object'?art():null;const look=document.documentElement.dataset.look;
    e.innerHTML=a&&!onShelf.length?'<img class="plate" alt="" src="art/'+(look==='ivory'?'champagne':family())+'.webp">':'<svg viewBox="0 0 64 64" aria-hidden="true">'+(a?a.empty:'')+'</svg>';if(a&&!onShelf.length)e.append(el('p','flavour',a.line));e.append(el('p','',onShelf.length?'Nothing matches that search.':shelf==='want'?'Nothing on your list yet.':'Your cabinet is empty.'));if(!onShelf.length)e.append(el('p','meta',shelf==='want'?'Add a bottle someone recommends and choose Want to try.':'Browse the menu and tap a favourite to start.'));$('list').append(e)}
}

/* had it, or want to try it */
function setWant(w){
  want=w;
  for(const b of $('had').children)b.setAttribute('aria-pressed',(b.dataset.want==='1')===w);
  $('tried').hidden=w;
}
const showRecipe=()=>$('recipebox').hidden=$('cat').value!=='Cocktail'&&!$('recipe').value;

/* Tonight's Pour: a random pick from your top two levels */
/* If anything is marked At home, Pour sticks to the house: favourites first */
function favourites(){
  const fav=drinks.filter(d=>!d.want&&d.rating>=4),house=drinks.filter(d=>!d.want&&d.home&&d.rating!==1);
  if(!house.length)return fav;
  const best=house.filter(d=>d.rating>=4);
  return best.length?best:house;
}
let poured=null;
/* rarely had, or not for a month: twice as likely */
const overdue=d=>freqOf(d)===1||lastHad(d)>=30;
function pour(){
  const all=favourites(),pool=all.length>1?all.filter(d=>d.id!==poured):all;
  const bag=pool.flatMap(x=>overdue(x)?[x,x]:[x]);
  const d=bag[Math.floor(Math.random()*bag.length)];
  poured=d?.id;
  $('pname').textContent=d?title(d):'Nothing to pour yet';
  $('pmeta').textContent=d?[sub(d),SCALE[d.rating]?.[0],often(d)].filter(Boolean).join(' · '):'Rate a drink '+SCALE[4][0]+' or '+SCALE[5][0]+', or mark one At home.';
  $('phouse').textContent=d?[d.home?'In the house':'',lastHad(d)===null?'':'Last had '+ago(lastHad(d))].filter(Boolean).join(' · '):'';
  $('precipe').textContent=d?d.recipe||d.notes||'':'';
  $('pagain').hidden=all.length<2;
  $('phad').hidden=!d;if(d)markHad($('phad'),d);
  if(!$('pourbox').open)$('pourbox').showModal();
  if(window.fillGlass)fillGlass(d?.type);
}

/* one glass fewer from the given night */
const without=(log,t)=>{const i=log.lastIndexOf(t);return log.filter((x,n)=>n!==i)};
/* The tally on each drink: plus logs another tonight, minus takes back the latest */
function tally(d){
  const box=el('div','tally'),n=el('output');box.setAttribute('role','group');box.setAttribute('aria-label','Times had: '+title(d));
  const less=btn('−',()=>step(-1)),more=btn('+',()=>step(1));
  less.setAttribute('aria-label','Take one off');more.setAttribute('aria-label','Had another');
  const paint=()=>{const c=d.log?.length||0;n.textContent=c;less.disabled=!c};
  async function step(by){
    const log=d.log||[];if(by<0&&!log.length)return;
    d.log=by>0?[...log,day()]:without(log,log.reduce((a,b)=>a>b?a:b));
    paint();navigator.vibrate?.(8);
    if(!calm())n.animate([{transform:`translateY(${by*7}px)`,opacity:0},{transform:'none',opacity:1}],{duration:260,easing:'cubic-bezier(.2,.8,.2,1)'});
    await put([d]);
  }
  paint();box.append(less,n,more);return box;
}
/* a drink's line or card, with its tally beside it (not on Want to try) */
const tallied=(b,d)=>{if(d.want)return b;const row=el('div','row');row.append(b,tally(d));return row};
/* Had one tonight: tap to log, tap again to undo */
const hadToday=d=>!!d.log?.includes(day());
function markHad(b,d){
  const on=d?hadToday(d):logNew;
  b.textContent=on?'✓ Had one tonight':'Had one tonight';b.setAttribute('aria-pressed',on);
}
async function toggleHad(d){
  const t=day();
  d.log=hadToday(d)?without(d.log,t):[...d.log||[],t];
  await put([d]);render();
}
let home=false,logNew=false;
function houseRow(){
  $('athome').setAttribute('aria-pressed',home);$('athome').textContent=home?'✓ At home':'At home';
  markHad($('hadone'),editing&&!editing.want?editing:null);
  const d=editing,n=d?lastHad(d):null;
  $('lognote').textContent=[n===null?'':'Last had '+ago(n),d&&logged({...d,rating})?'How often now comes from your log':''].filter(Boolean).join(' · ');
}

/* Backup nudge: counts new entries since the last backup */
const UNSAVED='drinks-unsaved';
function unsaved(n){
  try{
    if(n!==undefined)localStorage.setItem(UNSAVED,n);
    return +(localStorage.getItem(UNSAVED)??drinks.length);
  }catch(e){return 0}
}
function nudge(){
  const n=unsaved();$('nudge').hidden=n<3;
  $('nudgetext').textContent=n+' new since backup';
}

/* menu */
function renderMenu(){
  const q=$('mq').value.trim().toLowerCase();
  for(const b of $('mode').children)b.setAttribute('aria-pressed',b.dataset.mode===mode);
  const cats=Object.keys(CATALOG).filter(c=>mode==='types'||CATALOG[c].brands.length);
  if(!cats.includes(mcat))mcat=cats[0];
  $('mcats').hidden=!!q;
  $('mcats').replaceChildren(...cats.map(c=>{const b=btn(c,()=>{mcat=c;renderMenu();$('menu').scrollTop=0});b.setAttribute('aria-pressed',c===mcat);return b}));
  const rows=[];
  for(const c of q?cats:[mcat]){
    const all=mode==='types'?CATALOG[c].types.map(t=>[t]):CATALOG[c].brands;
    const hits=all.filter(([n,t])=>(n+' '+(t||'')+' '+c).toLowerCase().includes(q));
    if(!hits.length)continue;
    rows.push(el('h3','',c));
    const grid=el('div','grid');
    for(const [n,t] of hits){
      const mine=drinks.some(d=>d.type===c&&(mode==='types'?d.style:d.brand)===n);
      grid.append(btn((mine?'✓ ':'')+n,()=>{$('menu').close();openForm(null,mode==='types'?{type:c,style:n}:{type:c,brand:n,style:t||''})}));
    }
    rows.push(grid);
  }
  if(!rows.length)rows.push(el('p','empty','No match under '+(mode==='types'?'Types':'Brands')+'. Try the other tab, or add it yourself.'));
  $('items').replaceChildren(...rows);
}

/* form */
let shownTypical='',useState;
function fillTasting(){
  const typ=window.typical?.();shownTypical=JSON.stringify(typ);
  const open=[...$('tasting').querySelectorAll('details[open] summary span:first-child')].map(x=>x.textContent);
  const boxes=TASTING[$('cat').value].map(([head,list],i)=>{
    const chosen=picked[head]||(picked[head]=[]);
    const box=el('details'),top=el('summary'),val=el('span','val'),chips=el('div','chips wrap');
    const show=()=>val.textContent=chosen.join(', ')||'Choose';
    const usual=typ?.words[i]||[];
    const chip=w=>{const b=btn(w,()=>{const i=chosen.indexOf(w);i<0?chosen.push(w):chosen.splice(i,1);b.setAttribute('aria-pressed',i<0);show()});b.setAttribute('aria-pressed',chosen.includes(w));if(usual.includes(w))b.className='typ';return b};
    chips.append(...[...new Set([...usual,...list,...chosen])].map(chip));
    const own=el('input');own.placeholder='Add your own word';own.maxLength=30;own.setAttribute('aria-label','Your own '+head.toLowerCase()+' word');
    const addOwn=()=>{const w=own.value.trim();own.value='';if(!w||chosen.includes(w))return;const old=[...chips.children].find(b=>b.textContent.toLowerCase()===w.toLowerCase());if(old){if(old.getAttribute('aria-pressed')!=='true')old.click()}else{chosen.push(w);chips.append(chip(w));show()}};
    own.onkeydown=e=>{if(e.key==='Enter'){e.preventDefault();addOwn()}};own.onchange=addOwn;
    top.append(el('span','',head),val);show();box.append(top,chips,own);box.open=open.includes(head);return box});
  if(typ){
    const card=el('div','typical');
    const use=btn('Use typical',()=>{TASTING[$('cat').value].forEach(([head],i)=>picked[head]=[...new Set([...picked[head]||[],...typ.words[i]||[]])]);fillTasting()});
    useState=()=>{const have=TASTING[$('cat').value].every(([head],i)=>(typ.words[i]||[]).every(w=>picked[head]?.includes(w)));use.textContent=have?'✓ Added':'Use typical';use.disabled=have};
    useState();
    card.append(el('p','','Typical: '+typ.from),el('p','meta',typ.words.map(w=>w.join(', ').toLowerCase()).join(' · ')),use);
    boxes.unshift(card);
  }
  $('tasting').replaceChildren(...boxes);
}
/* redraw only when the suggestion changes, so typing is not interrupted */
function retaste(){if(JSON.stringify(window.typical?.())!==shownTypical)fillTasting()}
for(const id of['brand','name','style','cat'])for(const ev of['input','change'])$(id).addEventListener(ev,()=>setTimeout(retaste));
$('tasting').addEventListener('click',e=>{if(e.target.closest('.chips'))useState?.()});
$('sugs').addEventListener('click',()=>setTimeout(retaste));
function fillStyles(value){
  const list=CATALOG[$('cat').value].types,known=!value||list.includes(value);
  $('style').replaceChildren(new Option('Not sure',''),...list.map(t=>new Option(t,t)),new Option(CUSTOM,CUSTOM));
  $('style').value=known?value||'':CUSTOM;
  $('custom').hidden=known;$('custom').value=known?'':value;
}
/* Brand first: a known brand fills in the category and type. Both can still be changed. */
const brandsNamed=test=>Object.entries(CATALOG).flatMap(([c,v])=>v.brands.filter(([b])=>test(b.toLowerCase())).map(([b,t])=>[b,c,t||'']));
function useBrand([,cat,type]){
  const moved=$('cat').value!==cat;
  $('cat').value=cat;showRecipe();
  if(type||moved)fillStyles(type);
  if(moved)fillTasting();
}
function suggest(){
  const q=$('brand').value.trim().toLowerCase();
  const exact=q?brandsNamed(b=>b===q):[];
  const hits=exact.length>1?exact:q&&!exact.length?brandsNamed(b=>b.includes(q)).slice(0,6):[];
  $('sugs').replaceChildren(...hits.map(h=>btn(h[0]+' · '+h[1],()=>{$('brand').value=h[0];useBrand(h);$('sugs').replaceChildren()})));
}
function typedBrand(){
  const q=$('brand').value.trim().toLowerCase(),exact=brandsNamed(b=>b===q);
  if(exact.length)useBrand(exact.find(h=>h[1]===$('cat').value)||exact[0]);
  suggest();
}
/* The grid: rows are how much I like it, columns how often I have it. Never again has no frequency. */
function setRating(n,f=0){
  rating=n;freq=n>1?f:0;
  const pick=(n,f)=>e=>{e.preventDefault();rating===n&&freq===f?setRating(0):setRating(n,f)};
  const cells=[el('span'),...OFTEN.slice(1).map(x=>el('span','colhead',x))];
  for(const i of[5,4,3,2,1]){
    const name=btn(null,pick(i,i===rating?freq:0),'level r'+i);
    name.append(badge(i),el('strong','',SCALE[i][0]));name.setAttribute('aria-pressed',rating===i);
    if(i===rating&&freq)name.onclick=e=>{e.preventDefault();setRating(0)};
    cells.push(name);
    for(const f of i>1?[1,2,3]:[0]){
      const c=btn(i>1?null:SCALE[1][1],pick(i,f),'cell r'+i+(i>1?'':' wide'));
      c.setAttribute('aria-label',SCALE[i][0]+(f?', '+OFTEN[f]:''));
      c.setAttribute('aria-pressed',rating===i&&freq===f);cells.push(c);
    }
  }
  $('rate').replaceChildren(...cells);
  $('ratenote').textContent=rating?[SCALE[rating][0]+': '+SCALE[rating][1],OFTEN[freq]].filter(Boolean).join(' · '):'Tap where it sits: how much, and how often.';
}
function openForm(d,preset){
  editing=d||null;const v=d||preset||{};
  $('f').reset();$('err').textContent='';
  $('ft').textContent=d?'Edit drink':'Add a drink';
  $('cat').value=CATALOG[v.type]?v.type:'Beer';
  fillStyles(v.style);
  for(const k of['brand','name','notes','place','price'])$(k).value=v[k]||'';
  $('recipe').value=v.recipe||'';showRecipe();setWant(d?!!d.want:shelf==='want');
  home=!!v.home;logNew=false;
  setRating(v.rating||0,d?freqOf(d):0);houseRow();
  $('share').hidden=!d;$('sugs').replaceChildren();picked=Object.fromEntries(Object.entries(v.tags||{}).map(([k,a])=>[k,[...a]]));fillTasting();
  $('prev').hidden=!v.photo;if(v.photo)$('prev').src=v.photo;
  $('del').hidden=!d;$('del').textContent='Delete';
  $('dlg').showModal();$('dlg').scrollTop=0;
}
async function shrink(file){
  const bmp=await createImageBitmap(file),k=Math.min(1,1000/Math.max(bmp.width,bmp.height));
  const c=el('canvas');c.width=bmp.width*k;c.height=bmp.height*k;
  c.getContext('2d').drawImage(bmp,0,0,c.width,c.height);
  return c.toDataURL('image/jpeg',.82);
}

/* storage */
const tx=(m,fn)=>new Promise((ok,no)=>{const t=db.transaction('drinks',m),r=fn(t.objectStore('drinks'));t.oncomplete=()=>ok(r?.result);t.onerror=t.onabort=()=>no(t.error)});
const put=list=>tx('readwrite',o=>{for(const d of list)o.put(d)});
async function load(){drinks=(await tx('readonly',o=>o.getAll())).map(upgrade);render()}

$('cat').append(...Object.keys(CATALOG).map(c=>new Option(c,c)));
$('cat').onchange=()=>{fillStyles('');picked={};fillTasting();showRecipe()};
$('style').onchange=()=>{$('custom').hidden=$('style').value!==CUSTOM;if(!$('custom').hidden)$('custom').focus()};
$('brand').oninput=typedBrand;
$('photo').onchange=()=>{const f=$('photo').files[0];if(f){$('prev').src=URL.createObjectURL(f);$('prev').hidden=false}};
$('add').onclick=()=>openForm();
/* both apply straight away to a saved drink, and on Save for a new one */
$('athome').onclick=async()=>{home=!home;if(editing&&!editing.want){editing.home=home;await put([editing]);render()}houseRow()};
$('hadone').onclick=async()=>{if(editing&&!editing.want)await toggleHad(editing);else logNew=!logNew;houseRow()};
$('phad').onclick=async()=>{const d=drinks.find(x=>x.id===poured);await toggleHad(d);markHad($('phad'),d)};
$('cog').onclick=()=>{$('msg').textContent='';$('settings').showModal()};$('sclose').onclick=()=>$('settings').close();
for(const b of $('shelf').querySelectorAll('[data-shelf]'))b.onclick=()=>{shelf=b.dataset.shelf;filter='All';render()};
for(const b of $('had').children)b.onclick=()=>setWant(b.dataset.want==='1');
$('pour').onclick=pour;$('pagain').onclick=pour;$('pclose').onclick=()=>$('pourbox').close();
$('nback').onclick=()=>$('backup').click();$('nlater').onclick=()=>{unsaved(0);nudge()};
$('cancel').onclick=()=>$('dlg').close();
$('browse').onclick=()=>{$('mq').value='';renderMenu();$('menu').showModal();$('menu').scrollTop=0;$('close').focus()};
$('close').onclick=()=>$('menu').close();
for(const b of $('mode').children)b.onclick=()=>{mode=b.dataset.mode;renderMenu()};
function layout(n){
  document.documentElement.dataset.layout=n;
  try{localStorage.setItem('drinks-layout',n)}catch(e){}
  for(const b of $('layouts').children)b.setAttribute('aria-pressed',b.dataset.layout===n);
}
for(const b of $('layouts').children)b.onclick=()=>{layout(b.dataset.layout);render()};
layout(document.documentElement.dataset.layout);
$('find').onclick=()=>{
  const open=$('finder').hidden;$('finder').hidden=!open;$('find').setAttribute('aria-expanded',open);
  if(open)$('q').focus();else{$('q').value='';filter='All';render()}
};
$('mq').oninput=renderMenu;$('q').oninput=render;$('sort').onchange=render;
function look(n){
  document.documentElement.dataset.look=n;
  if(window.applyTheme)applyTheme(n);
  try{localStorage.setItem('drinks-look',n)}catch(e){}
  for(const b of $('looks').children)b.setAttribute('aria-pressed',b.dataset.look===n);
}
for(const b of $('looks').children)b.onclick=()=>look(b.dataset.look);
look(document.documentElement.dataset.look);

$('f').onsubmit=async e=>{
  e.preventDefault();
  const style=$('style').value===CUSTOM?$('custom').value.trim():$('style').value;
  const brand=$('brand').value.trim(),name=$('name').value.trim();
  if(!style&&!brand&&!name){$('err').textContent='Choose a type or enter a brand first.';$('err').scrollIntoView({block:'center'});return}
  $('save').disabled=true;
  const old=editing,id=old?.id||Date.now().toString(36)+Math.random().toString(36).slice(2,6);
  try{
    const f=$('photo').files[0],photo=f?await shrink(f):old?.photo||'';
    await put([{id,type:$('cat').value,style,brand,name,rating:want?0:rating,freq:want?0:freq,want,home:!want&&home,log:!want&&!old&&logNew?[day()]:old?.log||[],recipe:$('recipe').value.trim(),tags:Object.fromEntries(TASTING[$('cat').value].map(([h])=>[h,picked[h]||[]])),notes:$('notes').value.trim(),place:$('place').value.trim(),price:$('price').value.trim(),again:old?.again,photo,added:old?.added||Date.now()}]);
    if(!old)unsaved(unsaved()+1);
    shelf=want?'want':'had';await load();$('dlg').close();window.stamp?.();
  }catch(x){$('err').textContent='That didn’t save. Your phone may be low on space. Try again.'}
  $('save').disabled=false;
};
$('del').onclick=async()=>{
  if($('del').textContent==='Delete'){$('del').textContent='Tap again to delete';return}
  try{await tx('readwrite',o=>o.delete(editing.id));await load();$('dlg').close()}
  catch(x){$('err').textContent='That didn’t delete. Try again.'}
};
$('backup').onclick=async()=>{
  const n='drinks-backup-'+new Date().toLocaleDateString('en-CA')+'.json';
  const file=new File([JSON.stringify(drinks)],n,{type:'application/json'});
  const done=()=>{unsaved(0);nudge()};
  if(navigator.canShare?.({files:[file]})){try{await navigator.share({files:[file]});done();return}catch(x){if(x.name==='AbortError')return}}
  const a=el('a');a.href=URL.createObjectURL(file);a.download=n;a.click();done();
};
$('restore').onclick=()=>$('file').click();
$('file').onchange=async()=>{
  const f=$('file').files[0];if(!f)return;
  try{
    const str=v=>typeof v==='string'?v:'';
    const list=JSON.parse(await f.text()).filter(d=>d&&str(d.id)).map(d=>({id:d.id,name:str(d.name),type:str(d.type)||'Other',...(typeof d.brand==='string'?{brand:d.brand,style:str(d.style)}:{}),rating:Math.min(5,Math.max(0,Math.round(d.rating)||0)),freq:Math.min(3,Math.max(0,Math.round(d.freq)||0)),notes:str(d.notes),place:str(d.place),price:str(d.price),again:!!d.again,home:!!d.home,log:(Array.isArray(d.log)?d.log:[]).filter(x=>/^\d{4}-\d\d-\d\d$/.test(x)),want:!!d.want,recipe:str(d.recipe),tags:Object.fromEntries(Object.entries(d.tags&&typeof d.tags==='object'?d.tags:{}).filter(([,a])=>Array.isArray(a)).map(([k,a])=>[k,a.filter(w=>typeof w==='string')])),photo:str(d.photo).startsWith('data:image/')?d.photo:'',added:Number(d.added)||Date.now()})).map(upgrade);
    if(!list.length)throw 0;
    await put(list);unsaved(0);await load();$('msg').textContent='Restored '+list.length+' from your backup.';
  }catch(x){$('msg').textContent='That file isn’t a drinks backup.'}
  $('file').value='';
};

const req=indexedDB.open('my-drinks-cabinet',1);
req.onupgradeneeded=()=>req.result.createObjectStore('drinks',{keyPath:'id'});
req.onsuccess=async()=>{db=req.result;await load();$('add').disabled=false};
req.onerror=()=>{$('list').textContent='Couldn’t open storage. Turn off private browsing and reopen.'};
navigator.storage?.persist?.();
if('serviceWorker' in navigator)navigator.serviceWorker.register('sw.js');
