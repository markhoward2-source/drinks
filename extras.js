/* Share a drink as a picture, and the Almanac */
const css=v=>getComputedStyle(document.documentElement).getPropertyValue(v).trim();
const picture=src=>new Promise(ok=>{const i=new Image();i.onload=()=>ok(i);i.onerror=()=>ok(null);i.src=src});
function lines(x,text,width,max){
  const out=[''];
  for(const w of text.split(/\s+/)){const t=out.at(-1)?out.at(-1)+' '+w:w;if(x.measureText(t).width>width&&out.at(-1))out.push(w);else out[out.length-1]=t}
  if(out.length>max){out.length=max;out[max-1]+='…'}
  return out;
}
/* Only the drink and your verdict go on the card. Notes, place and price stay private. */
async function card(d){
  const W=1080,H=1350,c=el('canvas');c.width=W;c.height=H;const layer=el('canvas');layer.width=W;layer.height=H;const x=layer.getContext('2d'),base=c.getContext('2d');
  const bg=css('--bg'),ink=css('--ink'),dim=css('--dim'),gold=css('--gold'),glow=css('--glow'),display=css('--display'),body=css('--body');
  await Promise.all([document.fonts.load('80px '+display),document.fonts.load('40px '+body)]).catch(()=>{});
  base.fillStyle=bg;base.fillRect(0,0,W,H);
  base.strokeStyle=gold;art().frame(base,W,H);base.setLineDash([]);
  x.strokeStyle=gold;
  x.textAlign='center';x.textBaseline='alphabetic';
  let y=180;
  const crest=$('crest').querySelector('svg');
  if(crest){
    const s=crest.cloneNode(true);s.setAttribute('width',120);s.setAttribute('height',120);s.setAttribute('xmlns','http://www.w3.org/2000/svg');
    const img=await picture('data:image/svg+xml,'+encodeURIComponent(s.outerHTML.replaceAll('currentColor',gold).replace(/var\(--[a-z]+\)/g,gold)));
    if(img)x.drawImage(img,W/2-60,90);
  }else{
    x.lineWidth=3;for(let a=0;a<=12;a++){const r=Math.PI*(1+a/12);x.beginPath();x.moveTo(W/2+28*Math.cos(r),190+28*Math.sin(r));x.lineTo(W/2+(a%2?92:120)*Math.cos(r),190+(a%2?92:105)*Math.sin(r));x.stroke()}
    x.fillStyle=glow;x.shadowColor=glow;x.shadowBlur=40;x.beginPath();x.arc(W/2,190,16,0,7);x.fill();x.shadowBlur=0;
  }
  const text=(t,size,face,colour,gap,max=1)=>{x.font=size+'px '+face;x.fillStyle=colour;for(const l of lines(x,t,W-200,max)){y+=gap;x.fillText(l,W/2,y)}};
  y=230;text(document.querySelector('h1').textContent,46,display,gold,45);
  if(d.photo){
    const img=await picture(d.photo);
    if(img){const r=170,k=Math.max(2*r/img.width,2*r/img.height);y+=60;x.save();x.beginPath();x.arc(W/2,y+r,r,0,7);x.clip();x.drawImage(img,W/2-img.width*k/2,y+r-img.height*k/2,img.width*k,img.height*k);x.restore();x.lineWidth=4;x.beginPath();x.arc(W/2,y+r,r+10,0,7);x.stroke();y+=2*r}
  }else y+=110;
  text(title(d),92,display,ink,108,d.photo?2:3);
  text(sub(d),40,body,dim,66,2);
  y+=60;x.fillStyle=gold;x.fillRect(W/2-180,y,360,2);x.save();x.translate(W/2,y+1);x.rotate(Math.PI/4);x.fillRect(-9,-9,18,18);x.restore();
  if(d.want)text('On my list to try',62,display,gold,110);
  else if(d.rating){
    if(d.rating===5){x.shadowColor=glow;x.shadowBlur=28}
    text(SCALE[d.rating][0],72,display,d.rating===5?glow:gold,115);x.shadowBlur=0;
    text([SCALE[d.rating][1],often(d)].filter(Boolean).join(' · '),38,body,dim,62,2);
  }
  const taste=words(d).slice(0,8).join(' · ');
  if(taste&&y<H-240)text(taste,36,body,ink,90,y<H-300?2:1);
  base.drawImage(layer,0,Math.max(0,(H-(y+40)-60)/2));
  return c;
}
$('share').onclick=async()=>{
  const d=editing;if(!d)return;
  try{
    const c=await card(d),blob=await new Promise(ok=>c.toBlob(ok,'image/png'));
    const name=title(d).replace(/[^\p{L}\p{N} ]/gu,'').trim()||'Drink';
    const file=new File([blob],name+'.png',{type:'image/png'});
    if(navigator.canShare?.({files:[file]})){try{await navigator.share({files:[file],text:title(d)+' · '+document.querySelector('h1').textContent});return}catch(x){if(x.name==='AbortError')return}}
    const a=el('a');a.href=URL.createObjectURL(file);a.download=file.name;a.click();
    $('err').textContent='Picture saved to your downloads.';
  }catch(x){$('err').textContent='Couldn’t make the picture. Try again.'}
};

/* The Almanac: your year in drinks */
let year=new Date().getFullYear();
function almanac(){
  const inYear=s=>+s.slice(0,4)===year,added=d=>new Date(d.added).getFullYear();
  const had=drinks.filter(d=>!d.want),fresh=had.filter(d=>added(d)===year).sort((a,b)=>b.added-a.added);
  const pours=had.map(d=>[d,(d.log||[]).filter(inYear).length]).filter(p=>p[1]).sort((a,b)=>b[1]-a[1]);
  const years=[...new Set([new Date().getFullYear(),...had.map(added),...had.flatMap(d=>(d.log||[]).map(s=>+s.slice(0,4)))])].sort();
  const top=had.filter(d=>d.rating===5&&(added(d)===year||(d.log||[]).some(inYear)));
  const due=had.filter(d=>d.rating>=4&&(lastHad(d)>=60||(lastHad(d)===null&&d.freq===1))).slice(0,5);
  const cats=Object.entries(fresh.concat(pours.map(p=>p[0]).filter(d=>added(d)!==year)).reduce((m,d)=>(m[d.type]=(m[d.type]||0)+1,m),{})).sort((a,b)=>b[1]-a[1]);
  $('atitle').textContent='The '+year+' Almanac';
  $('years').hidden=years.length<2;
  $('years').replaceChildren(...years.map(y=>{const b=btn(y,()=>{year=y;almanac()});b.setAttribute('aria-pressed',y===year);return b}));
  const out=[],head=t=>out.push(el('h3','',t));
  const list=(t,rows)=>{if(!rows.length)return;head(t);for(const [d,note] of rows){const p=el('p','arow');p.append(el('strong','',title(d)),el('span','leader'),el('span','',note));out.push(p)}};
  const stats=el('div','stats');
  for(const [n,t] of[[fresh.length,'new to the cabinet'],[pours.reduce((n,p)=>n+p[1],0),'pours logged'],[top.length,SCALE[5][0]]]){const s=el('div');s.append(el('b','',n),el('span','',t));s.firstChild.dataset.n=n;stats.append(s)}
  const badge=el('div');badge.innerHTML=seal('crest2');const stampText=badge.querySelector('text');if(stampText)stampText.textContent=year;out.unshift(badge.firstChild);
  out.push(stats);
  if(cats.length){head('What filled the glass');for(const [c,n] of cats){const r=el('div','bar'),track=el('i');track.style.setProperty('--w',n/cats[0][1]);r.append(el('span','',c),track,el('span','',n));out.push(r)}}
  list('Most poured',pours.slice(0,3).map(([d,n])=>[d,n+(n>1?' times':' time')]));
  list(SCALE[5][0],top.slice(0,5).map(d=>[d,d.type]));
  list('New discoveries',fresh.slice(0,5).map(d=>[d,SCALE[d.rating]?.[0]||d.type]));
  list('Due for a revisit',due.map(d=>[d,lastHad(d)===null?'Rarely':ago(lastHad(d))]));
  if(!fresh.length&&!pours.length)out.push(el('p','empty','Nothing for '+year+' yet. Add a drink or tap Had one tonight.'));
  $('abody').replaceChildren(...out);
}
$('aopen').onclick=()=>{
  year=new Date().getFullYear();almanac();$('settings').close();$('almanac').showModal();$('almanac').scrollTop=0;
  if(calm())return;
  [...$('abody').children].forEach((e,i)=>e.animate([{opacity:0,transform:'translateY(14px)'},{opacity:1,transform:'none'}],{duration:520,delay:120+Math.min(i,14)*50,easing:EASE,fill:'backwards'}));
  for(const b of $('abody').querySelectorAll('.bar i'))b.animate([{transform:'scaleX(0)'},{transform:`scaleX(${b.style.getPropertyValue('--w')})`}],{duration:900,delay:350,easing:EASE,fill:'backwards'});
  for(const b of $('abody').querySelectorAll('.stats b')){const n=+b.dataset.n,t0=performance.now()+250;b.textContent=0;const step=t=>{const k=Math.max(0,Math.min(1,(t-t0)/900));b.textContent=Math.round(n*(1-(1-k)**3));if(k<1)requestAnimationFrame(step)};requestAnimationFrame(step)}
};
$('aclose').onclick=()=>$('almanac').close();
