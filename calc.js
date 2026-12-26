/* Value calculator: price per standard drink (or per ml), cheapest highlighted. Kept on this phone. */
const CALC='drinks-calc';
let rows=[];
try{rows=JSON.parse(localStorage.getItem(CALC))||[]}catch(e){}
const blank=()=>({name:'',vol:'',abv:'',price:''});

// accepts "700", "1.75 L" or a pack like "24 x 375"
function mls(t){
  const m=String(t).toLowerCase().replace(/,/g,'').match(/^\s*(?:(\d+)\s*[x×*]\s*)?(\d*\.?\d+)\s*(ml|l)?\s*$/);
  return m?(+m[1]||1)*m[2]*(m[3]==='l'?1000:1):0;
}
const cost=r=>{const v=mls(r.vol),p=parseFloat(String(r.price).replace(/[$,\s]/g,''));return v>0&&p>0?p/v:0};

// Australian standard drink = 10 g of alcohol; alcohol weighs 0.789 g per ml
const stdDrinks=r=>{const a=parseFloat(String(r.abv).replace(/[%\s]/g,'').replace(',','.'));return a>0&&a<=100?mls(r.vol)*a/100*.789/10:0};

function totals(){
  const list=[...$('crows').children],costs=rows.map(cost),std=rows.map((r,i)=>costs[i]?stdDrinks(r):0);
  const each=rows.map((r,i)=>std[i]?costs[i]*mls(r.vol)/std[i]:0);
  // rank by standard drink as soon as any strength is entered, otherwise by ml
  const strength=each.some(Boolean),rank=strength?each:costs,got=rank.filter(Boolean),best=Math.min(...got);
  list.forEach((li,i)=>{
    const c=costs[i],k=rank[i],top=got.length>1&&k&&k-best<1e-9;
    li.classList.toggle('best',!!top);
    const note=!k?(c?' · Add % to compare':''):got.length<2?'':top?' · Best value':' · '+Math.round((k/best-1)*100)+'% dearer';
    li.querySelector('output').textContent=!c?'Enter volume and price':
      (each[i]?'$'+each[i].toFixed(2)+' per standard drink\n'+std[i].toFixed(1)+' standard drinks · ':'')+'$'+(c*100).toFixed(2)+' per 100 ml'+note;
  });
  try{localStorage.setItem(CALC,JSON.stringify(rows))}catch(e){}
}
function draw(){
  if(!rows.length)rows=[blank(),blank()];
  $('crows').replaceChildren(...rows.map((r,i)=>{
    const li=document.createElement('li');
    const field=(key,label,hint,mode)=>{
      const l=document.createElement('label'),n=document.createElement('input');
      l.textContent=label;n.value=r[key];n.placeholder=hint;n.inputMode=mode;n.autocomplete='off';n.className=key;
      n.oninput=()=>{r[key]=n.value;totals()};l.append(n);return l;
    };
    const x=document.createElement('button');x.type='button';x.textContent='✕';x.setAttribute('aria-label','Remove entry '+(i+1));
    x.onclick=()=>{rows.splice(i,1);draw()};
    const top=document.createElement('div');top.className='crow';top.append(field('name','Drink '+(i+1),'Name (optional)','text'),x);
    const nums=document.createElement('div');nums.className='cnums';nums.append(field('vol','Volume (ml)','700','tel'),field('abv','Alcohol %','40','decimal'),field('price','Price ($)','55','decimal'));
    li.append(top,nums,document.createElement('output'));return li;
  }));
  totals();
}
$('compare').onclick=()=>{draw();$('calc').showModal()};
$('cclose').onclick=()=>$('calc').close();
$('cadd').onclick=()=>{rows.push(blank());draw();$('crows').lastElementChild.querySelector('.vol').focus()};
$('cclear').onclick=()=>{rows=[];draw()};
