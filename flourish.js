/* What each theme draws: the pour, the empty screen, the save seal and the share-card frame.
   Boxes are fixed (see THEMES.md): pour 120x136, empty 64x64, seal 96x96. A new theme adds one entry to ART.
   Words the person acts on stay the same in every theme; only the drawing and one line of flavour change. */
const family=()=>{const l=document.documentElement.dataset.look;return l==='noir'||l==='ivory'?'gatsby':l};
const P=(d,x='')=>`<path d="${d}" ${x}/>`;
const G='var(--gold)',L='var(--glow)',LINE=`fill="none" stroke="${G}" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"`;
const petal=(x,y,r)=>`<ellipse class="petal2" cx="${x}" cy="${y}" rx="3.5" ry="2" transform="rotate(${r} ${x} ${y})" fill="var(--second)"/>`;
/* painted pieces, shared with the Easter eggs */
const img=(n,x,y,w,h,cls='')=>`<image href="art/fig-${n}.webp" x="${x}" y="${y}" width="${w}" height="${h}" class="${cls}"/>`;
const drop=(x,y,s=1)=>`<path d="M${x} ${y}c${3*s} ${4*s} ${4*s} ${6*s} ${4*s} ${8*s}a${4*s} ${4*s} 0 1 1-${8*s} 0c0-${2*s} ${s}-${4*s} ${4*s}-${8*s}z"`;

const ART={
  gatsby:{line:'Not a drop in the house.',
    /* champagne coupe, with the green light at its rim */
    pour:{bowl:'M18 30H102C102 58 84 76 60 76S18 58 18 30Z',top:40,bottom:76,
      front:P('M18 30H102C102 58 84 76 60 76S18 58 18 30ZM60 76V124M36 126H84',LINE)+`<g class="glint" fill="${L}" style="filter:drop-shadow(0 0 5px ${L})"><path d="M102 14l3 10 10 3-10 3-3 10-3-10-10-3 10-3z"/></g>`,
      move:g=>g.querySelector('.glint').animate([{opacity:0,transform:'scale(.2)'},{opacity:1,transform:'scale(1.15)'},{opacity:.85,transform:'scale(1)'}],{duration:900,delay:1250,fill:'backwards'})},
    empty:P('M10 14h44c0 12-10 19-22 19S10 26 10 14zM32 33v20M20 55h24M15 21h34')+'<circle cx="27" cy="8" r="1.5"/><circle cx="36" cy="4" r="2"/><circle cx="42" cy="9" r="1"/>',
    seal:P('M48 6L90 48 48 90 6 48Z',`fill="var(--bg)" stroke="${G}" stroke-width="3"`)+P('M48 16L80 48 48 80 16 48Z',`fill="none" stroke="${G}"`)+P('M48 58V30M48 58L34 34M48 58L62 34M48 58L25 44M48 58L71 44',LINE)+`<circle cx="48" cy="62" r="6" fill="${L}"/>`,
    frame(x,W,H,c){x.lineWidth=4;x.strokeRect(36,36,W-72,H-72);x.lineWidth=1.5;x.strokeRect(52,52,W-104,H-104);
      for(const[a,b,i,j]of[[36,36,1,1],[W-36,36,-1,1],[36,H-36,1,-1],[W-36,H-36,-1,-1]])for(const n of[46,70,94]){x.beginPath();x.moveTo(a+i*n,b);x.lineTo(a+i*n,b+j*(110-n));x.lineTo(a,b+j*(110-n));x.stroke()}}
  },
  dracula:{line:'The crypt lies empty.',
    /* heavy goblet by candlelight, with slow drips from the rim */
    pour:{bowl:'M30 24H90C90 58 77 78 60 78S30 58 30 24Z',top:34,bottom:78,dx:9,
      back:`<g>${img('candle',-9,54,34,76.5)}<path class="flame" d="M8 67c6 8 6 13 0 16.500-6-3.500-6-8.500 0-16.500z" fill="#ffb347" style="filter:drop-shadow(0 0 7px #ff8c1a)"/></g>`,
      front:P('M30 24H90C90 58 77 78 60 78S30 58 30 24ZM60 78V94M60 108V118M38 126C44 116 76 116 82 126Z',LINE)+`<circle cx="60" cy="101" r="7" ${LINE}/>`+drop(38,26)+' class="bead" fill="'+G+'"/>'+drop(82,26,.8)+' class="bead" fill="'+G+'"/>',
      move:g=>{g.querySelectorAll('.bead').forEach((d,i)=>d.animate([{transform:'translateY(-4px) scale(.4)',opacity:0},{opacity:1,offset:.3},{transform:`translateY(${34-i*10}px)`,opacity:0}],{duration:2200,delay:900+i*500,easing:'cubic-bezier(.5,0,.9,.5)',fill:'both'}));
        g.querySelector('.flame').animate([{transform:'none'},{transform:'scale(.86,1.14) skewX(5deg)'},{transform:'scale(1.08,.9) skewX(-4deg)'},{transform:'none'}],{duration:520,iterations:9})}},
    empty:P('M18 12h28c0 16-6 24-14 24S18 28 18 12zM32 36v16M20 56c4-6 20-6 24 0z')+P('M24 18l3 6 3-6M36 18l3 6 3-6'),
    seal:`<circle cx="48" cy="48" r="40" fill="var(--bg)" stroke="${G}" stroke-width="3"/>`+P('M24 30l9 26 9-26zM54 30l9 26 9-26z',`fill="var(--ink)"`)+drop(33,60,1.2)+` fill="${G}"/>`+drop(63,60,1.2)+` fill="${G}"/>`,
    frame(x,W,H){x.lineWidth=4;x.strokeRect(36,36,W-72,H-72);x.lineWidth=2;x.beginPath();x.moveTo(64,H-64);x.lineTo(64,300);x.quadraticCurveTo(80,110,W/2,56);x.quadraticCurveTo(W-80,110,W-64,300);x.lineTo(W-64,H-64);x.closePath();x.stroke();
      x.fillStyle=x.strokeStyle;for(const[a,b]of[[110,110],[W-110,110]]){x.beginPath();x.moveTo(a,b-30);x.bezierCurveTo(a+28,b+8,a+18,b+28,a,b+28);x.bezierCurveTo(a-18,b+28,a-28,b+8,a,b-30);x.fill()}}
  },
  moby:{line:'The hold is dry.',
    /* pewter tankard riding a swell */
    pour:{bowl:'M32 28H82V112Q82 120 74 120H40Q32 120 32 112Z',top:44,bottom:120,cx:57,dx:-4,
      front:P('M32 28H82V112Q82 120 74 120H40Q32 120 32 112ZM32 52H82M32 98H82M82 48C108 46 108 100 82 96M82 58C96 58 96 86 82 86',LINE)+`<g class="sea">${img('seaA',-50,104,208,56)}</g>`,
      move:g=>g.querySelector('.sea').animate([{transform:'translateX(0)'},{transform:'translateX(-40px)'}],{duration:1600,iterations:3,easing:'linear'})},
    empty:P('M18 12h24v44H18zM42 20c14 0 14 26 0 26M18 22h24M18 46h24M8 61q6-4 12 0t12 0t12 0t12 0'),
    seal:`<circle cx="48" cy="48" r="40" fill="var(--bg)" stroke="${G}" stroke-width="4" pathLength="24" stroke-dasharray=".65 .35"/><circle cx="48" cy="48" r="32" fill="none" stroke="${G}"/>`+`<circle cx="48" cy="30" r="6" ${LINE}/>`+P('M48 36V72M36 44h24M28 56c0 10 9 17 20 17s20-7 20-17M28 56l-5 5M28 56l6 4M68 56l5 5M68 56l-6 4',LINE),
    frame(x,W,H){x.lineWidth=5;const rope=(x0,y0,x1,y1)=>{const n=Math.round(Math.hypot(x1-x0,y1-y0)/26),dx=(x1-x0)/n,dy=(y1-y0)/n,a=Math.atan2(dy,dx);for(let i=0;i<n;i++){x.beginPath();x.ellipse(x0+dx*(i+.5),y0+dy*(i+.5),17,8,a+.6,0,7);x.stroke()}};
      rope(48,48,W-48,48);rope(W-48,48,W-48,H-48);rope(W-48,H-48,48,H-48);rope(48,H-48,48,48);x.lineWidth=1.5;x.strokeRect(74,74,W-148,H-148)}
  },
  austen:{line:'Nothing yet to offer a caller.',
    /* a ladle filling a punch cup */
    pour:{bowl:'M24 62H92C92 92 80 108 58 108S24 92 24 62Z',top:72,bottom:108,from:38,
      back:`<g class="ladle">${P('M46 32C46 44 74 44 74 32ZM73 33C86 28 94 24 102 20',LINE)}</g>`,
      front:P('M24 62H92C92 92 80 108 58 108S24 92 24 62ZM92 68c18-4 18 24-6 24M44 108l-4 8h36l-4-8M12 118c12 12 80 12 92 0z',LINE)+petal(20,40,30)+petal(96,30,-40)+petal(34,12,70)+petal(100,52,15),
      move:g=>{g.querySelector('.ladle').animate([{transform:'rotate(0)'},{transform:'rotate(-18deg)',offset:.2},{transform:'rotate(-18deg)',offset:.75},{transform:'rotate(0)'}],{duration:1700,easing:'ease-in-out'});
        g.querySelectorAll('.petal2').forEach((p,i)=>p.animate([{translate:'0 -14px',rotate:'0deg',opacity:0},{opacity:1,offset:.2},{translate:`${i%2?-9:9}px 46px`,rotate:'80deg',opacity:0}],{duration:2600,delay:500+i*350,iterations:2,fill:'both'}))}},
    empty:P('M14 24h34c0 14-7 22-17 22S14 38 14 24zM48 28c10-2 10 13-3 13M8 50c6 8 40 8 46 0zM24 16c-3-4 3-6 0-10M34 16c-3-4 3-6 0-10'),
    seal:P('M48 6c9-2 14 7 22 9s14 9 13 18 8 14 4 23-13 9-16 18-14 8-22 13-16-3-25-4-10-12-17-19-1-16-3-25 10-12 12-21 15-7 22-10z',`fill="${G}"`)+`<circle cx="48" cy="48" r="27" fill="none" stroke="var(--on)" stroke-width="1.5"/>`+[0,90,180,270].map(a=>`<ellipse cx="48" cy="36" rx="7" ry="12" fill="var(--on)" transform="rotate(${a} 48 48)"/>`).join('')+`<circle cx="48" cy="48" r="4" fill="${G}"/>`,
    frame(x,W,H){const r=(i,c)=>{x.beginPath();x.roundRect(i,i,W-2*i,H-2*i,c);x.stroke()};x.lineWidth=4;r(36,60);x.lineWidth=1.5;r(54,46);
      x.fillStyle=x.strokeStyle;for(const[a,b]of[[112,112],[W-112,112],[112,H-112],[W-112,H-112]])for(let k=0;k<4;k++){x.beginPath();x.ellipse(a+20*Math.cos(k*Math.PI/2),b+20*Math.sin(k*Math.PI/2),19,9,k*Math.PI/2,0,7);x.fill()}}
  },
  hemingway:{line:'A clean glass, waiting.',
    /* rocks glass: ice drops in, a sprig of mint follows */
    pour:{bowl:'M28 44H92L85 122H35Z',top:68,bottom:122,
      inside:[[42,88,-12],[62,82,14]].map(([x,y,a])=>`<g class="ice"><rect x="${x}" y="${y}" width="18" height="18" rx="4" fill="#fff" fill-opacity=".38" stroke="#fff" stroke-opacity=".8" transform="rotate(${a} ${x+9} ${y+9})"/></g>`).join(''),
      front:P('M28 44H92L85 122H35ZM37 112H83',LINE)+`<g class="mint" fill="#4f7a3a">${P('M74 62L90 26',LINE)}<path d="M89 30c-12 0-16-8-15-15 10 0 16 6 15 15zM89 30c0-12 8-17 16-16 0 10-6 17-16 16zM83 43c-11 2-17-4-18-11 10-3 18 2 18 11z"/></g>`,
      move:g=>{g.querySelectorAll('.ice').forEach((c,i)=>c.animate([{transform:'translateY(-90px) rotate(-30deg)',opacity:0},{opacity:1,offset:.1},{transform:'translateY(6px)',offset:.7},{transform:'translateY(-4px)',offset:.85},{transform:'none',opacity:1}],{duration:800,delay:120+i*260,easing:'ease-in',fill:'backwards'}));
        g.querySelector('.mint').animate([{opacity:0,transform:'translateY(-16px)'},{opacity:1,transform:'none'}],{duration:500,delay:1300,easing:'ease-out',fill:'backwards'})}},
    empty:P('M14 16h36l-4 40H18zM19 48h26M54 56h8M2 56h8'),
    seal:`<g><rect x="4" y="24" width="88" height="48" rx="3" fill="var(--bg)" stroke="${G}" stroke-width="3"/><rect x="10" y="30" width="76" height="36" fill="none" stroke="${G}" stroke-dasharray="4 3"/><text x="48" y="55" text-anchor="middle" font-family="Elite,monospace" font-size="20" fill="${G}">SAVED</text></g>`,
    frame(x,W,H){x.lineWidth=3;x.setLineDash([22,14]);x.strokeRect(46,46,W-92,H-92);x.setLineDash([]);x.lineWidth=1.5;x.strokeRect(66,66,W-132,H-132);
      x.fillStyle=css('--bg');for(let i=90;i<W-60;i+=60)for(const b of[0,H]){x.beginPath();x.arc(i,b,16,0,7);x.fill();x.stroke()}}
  }
};
const art=()=>ART[family()]||ART.gatsby;
const seal=cls=>`<svg class="${cls}" viewBox="0 0 96 96" aria-hidden="true">${art().seal}</svg>`;

/* the pour: the vessel fills, then the drink is revealed. The liquid is always the drink's own colour. */
const LIQUID={Whisky:'#c9822f',Rum:'#8a3f1d',Gin:'#bfe3df',Vodka:'#d7e6ee',Tequila:'#e6cf7a',Brandy:'#a4521f',Liqueur:'#7b3b52','Red wine':'#7c1f35','White wine':'#e3d58b',Wine:'#7c1f35',Sparkling:'#eddc9a',Beer:'#e3a12c','Cider & ginger beer':'#d9a441',Cocktail:'#d6604d'};
function fillGlass(category){
  const p=art().pour,colour=LIQUID[category]||'#d9a441',depth=p.bottom-p.top+4,cx=p.cx??60;
  const wave=`M-60 ${p.top}q15-6 30 0`+'t30 0'.repeat(7)+`V150H-60Z`;
  const fizz=[[44,0,2],[56,4,1.5],[66,2,2.5],[52,8,1.2]].map(([x,y,r])=>`<circle cx="${x}" cy="${p.bottom-6-y}" r="${r}"/>`).join('');
  $('glass')?.remove();
  $('pname').insertAdjacentHTML('beforebegin',`<svg id="glass" viewBox="0 0 120 136" aria-hidden="true"><defs><clipPath id="bowl"><path d="${p.bowl}"/></clipPath><clipPath id="fall"><rect id="floor" x="0" y="-60" width="120" height="${p.bottom+60}"/></clipPath></defs><g transform="translate(${p.dx||0} 0)">${p.back||''}<g clip-path="url(#fall)"><rect id="stream" x="${cx-1.5}" y="${p.from??-6}" width="3" height="${p.bottom-(p.from??-6)}" rx="1.500" fill="${colour}" opacity="0"/></g><g clip-path="url(#bowl)"><g id="liquid"><path id="wave" d="${wave}" fill="${colour}"/></g>${p.inside||''}<g transform="translate(${cx-60} 0)"><g id="fizz" fill="#fff" opacity="0">${fizz}</g></g></g>${p.front}</g></svg>`);
  const g=$('glass');
  polish(g,p);
  for(const e of g.querySelectorAll('.glint,.flame,.bead,.ladle,.petal2,.mint,.ice'))e.style.transformBox='fill-box';
  g.querySelectorAll('.glint,.flame,.mint,.ice').forEach(e=>e.style.transformOrigin=e.classList.contains('flame')?'bottom':'center');
  const ladle=g.querySelector('.ladle');if(ladle)ladle.style.transformOrigin='22% 85%';
  if(calm()){g.querySelectorAll('.bead,.petal2').forEach(e=>e.remove());return}
  $('liquid').animate([{transform:`translateY(${depth}px)`},{transform:'translateY(0)'}],{duration:1150,delay:220,easing:'cubic-bezier(.4,0,.25,1)',fill:'backwards'});
  $('wave').animate([{transform:'translateX(0)'},{transform:'translateX(60px)'}],{duration:900,iterations:3,easing:'linear'});
  $('stream').animate([{opacity:1,transform:'translateY(-30px)'},{opacity:1,transform:'none',offset:.2},{opacity:1,transform:'none',offset:.85},{opacity:1,transform:`translateY(${p.bottom-(p.from??-6)}px)`}],{duration:1400,fill:'forwards'});
  $('fizz').setAttribute('opacity',1);
  [...$('fizz').children].forEach((b,i)=>b.animate([{transform:'translateY(0)',opacity:0},{opacity:.8,offset:.2},{transform:'translateY(-24px)',opacity:0}],{duration:1100,delay:1000+i*230,iterations:2,fill:'both'}));
  p.move?.(g);
  ['pname','pmeta','phouse','precipe'].forEach((id,i)=>$(id)?.animate([{opacity:0,transform:'translateY(10px)'},{opacity:1,transform:'none'}],{duration:480,delay:1150+i*90,easing:EASE,fill:'backwards'}));
}

/* light on the glass: depth in the liquid, a rounded side, a highlight streak and a shadow on the table */
function polish(g,p){
  const svg=(tag,a)=>{const n=document.createElementNS('http://www.w3.org/2000/svg',tag);for(const k in a)n.setAttribute(k,a[k]);return n};
  const defs=g.querySelector('defs'),grad=(id,a,stops,tag='linearGradient')=>{const n=svg(tag,{id,...a});stops.forEach(([o,c,al])=>n.append(svg('stop',{offset:o,'stop-color':c,'stop-opacity':al})));defs.append(n)};
  grad('round',{x1:0,y1:0,x2:1,y2:0},[[0,'#000',.3],[.18,'#fff',.34],[.34,'#fff',.04],[.72,'#000',.08],[.93,'#000',.4],[1,'#fff',.22]]);
  grad('depth',{x1:0,y1:0,x2:0,y2:1},[[0,'#fff',.14],[.5,'#000',0],[1,'#000',.42]]);
  grad('halo',{},[[0,'var(--glow)',.3],[1,'var(--glow)',0]],'radialGradient');
  const stage=g.querySelector(':scope>g'),bowl=g.querySelector('#bowl path'),box=(()=>{const probe=bowl.cloneNode();probe.setAttribute('fill','none');stage.append(probe);const b=probe.getBBox();probe.remove();return b})();
  stage.prepend(svg('ellipse',{cx:box.x+box.width/2,cy:box.y+box.height/2,rx:62,ry:66,fill:'url(#halo)'}),svg('ellipse',{cx:box.x+box.width/2,cy:128,rx:box.width*.62,ry:4.5,fill:'#000',opacity:.28}));
  const light=svg('g',{'clip-path':'url(#bowl)'}),body=g.querySelector('#liquid').parentNode;
  light.append(svg('path',{d:p.bowl,fill:'url(#depth)'}),svg('path',{d:p.bowl,fill:'url(#round)'}));
  const x=box.x+box.width*.2,y=box.y+box.height*.12;
  light.append(svg('path',{d:`M${x} ${y}q${-box.width*.04} ${box.height*.4} ${box.width*.08} ${box.height*.68}`,fill:'none',stroke:'#fff','stroke-width':3.4,'stroke-linecap':'round',opacity:.55}),svg('circle',{cx:x+1,cy:y+box.height*.8,r:1.5,fill:'#fff',opacity:.6}));
  body.after(light);
}

/* the seal pressed when a drink is saved */
function stamp(){
  document.querySelector('.stamp')?.remove();
  const s=el('div','stamp');s.setAttribute('role','status');s.setAttribute('aria-label','Saved');s.innerHTML=seal('seal');document.body.append(s);
  const a=calm()?s.animate([{opacity:1},{opacity:1}],{duration:700}):s.animate([{opacity:0,transform:'scale(1.9)'},{opacity:1,transform:'scale(.92)',offset:.18},{opacity:1,transform:'scale(1)',offset:.28},{opacity:1,transform:'scale(1)',offset:.75},{opacity:0,transform:'scale(1.05) translateY(-12px)'}],{duration:1300,easing:'ease-out'});
  a.onfinish=()=>s.remove();
}

if(!drinks.length)render();
