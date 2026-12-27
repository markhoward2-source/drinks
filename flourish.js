/* What each theme draws: the pour, the empty screen, the save seal and the share-card frame.
   Boxes are fixed (see THEMES.md): empty 64x64, seal 96x96. A new theme adds one entry to ART.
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
    empty:P('M10 14h44c0 12-10 19-22 19S10 26 10 14zM32 33v20M20 55h24M15 21h34')+'<circle cx="27" cy="8" r="1.5"/><circle cx="36" cy="4" r="2"/><circle cx="42" cy="9" r="1"/>',
    seal:P('M48 6L90 48 48 90 6 48Z',`fill="var(--bg)" stroke="${G}" stroke-width="3"`)+P('M48 16L80 48 48 80 16 48Z',`fill="none" stroke="${G}"`)+P('M48 58V30M48 58L34 34M48 58L62 34M48 58L25 44M48 58L71 44',LINE)+`<circle cx="48" cy="62" r="6" fill="${L}"/>`,
    frame(x,W,H,c){x.lineWidth=4;x.strokeRect(36,36,W-72,H-72);x.lineWidth=1.5;x.strokeRect(52,52,W-104,H-104);
      for(const[a,b,i,j]of[[36,36,1,1],[W-36,36,-1,1],[36,H-36,1,-1],[W-36,H-36,-1,-1]])for(const n of[46,70,94]){x.beginPath();x.moveTo(a+i*n,b);x.lineTo(a+i*n,b+j*(110-n));x.lineTo(a,b+j*(110-n));x.stroke()}}
  },
  dracula:{line:'The crypt lies empty.',
    empty:P('M18 12h28c0 16-6 24-14 24S18 28 18 12zM32 36v16M20 56c4-6 20-6 24 0z')+P('M24 18l3 6 3-6M36 18l3 6 3-6'),
    seal:`<circle cx="48" cy="48" r="40" fill="var(--bg)" stroke="${G}" stroke-width="3"/>`+P('M24 30l9 26 9-26zM54 30l9 26 9-26z',`fill="var(--ink)"`)+drop(33,60,1.2)+` fill="${G}"/>`+drop(63,60,1.2)+` fill="${G}"/>`,
    frame(x,W,H){x.lineWidth=4;x.strokeRect(36,36,W-72,H-72);x.lineWidth=2;x.beginPath();x.moveTo(64,H-64);x.lineTo(64,300);x.quadraticCurveTo(80,110,W/2,56);x.quadraticCurveTo(W-80,110,W-64,300);x.lineTo(W-64,H-64);x.closePath();x.stroke();
      x.fillStyle=x.strokeStyle;for(const[a,b]of[[110,110],[W-110,110]]){x.beginPath();x.moveTo(a,b-30);x.bezierCurveTo(a+28,b+8,a+18,b+28,a,b+28);x.bezierCurveTo(a-18,b+28,a-28,b+8,a,b-30);x.fill()}}
  },
  moby:{line:'The hold is dry.',
    empty:P('M18 12h24v44H18zM42 20c14 0 14 26 0 26M18 22h24M18 46h24M8 61q6-4 12 0t12 0t12 0t12 0'),
    seal:`<circle cx="48" cy="48" r="40" fill="var(--bg)" stroke="${G}" stroke-width="4" pathLength="24" stroke-dasharray=".65 .35"/><circle cx="48" cy="48" r="32" fill="none" stroke="${G}"/>`+`<circle cx="48" cy="30" r="6" ${LINE}/>`+P('M48 36V72M36 44h24M28 56c0 10 9 17 20 17s20-7 20-17M28 56l-5 5M28 56l6 4M68 56l5 5M68 56l-6 4',LINE),
    frame(x,W,H){x.lineWidth=5;const rope=(x0,y0,x1,y1)=>{const n=Math.round(Math.hypot(x1-x0,y1-y0)/26),dx=(x1-x0)/n,dy=(y1-y0)/n,a=Math.atan2(dy,dx);for(let i=0;i<n;i++){x.beginPath();x.ellipse(x0+dx*(i+.5),y0+dy*(i+.5),17,8,a+.6,0,7);x.stroke()}};
      rope(48,48,W-48,48);rope(W-48,48,W-48,H-48);rope(W-48,H-48,48,H-48);rope(48,H-48,48,48);x.lineWidth=1.5;x.strokeRect(74,74,W-148,H-148)}
  },
  austen:{line:'Nothing yet to offer a caller.',
    empty:P('M14 24h34c0 14-7 22-17 22S14 38 14 24zM48 28c10-2 10 13-3 13M8 50c6 8 40 8 46 0zM24 16c-3-4 3-6 0-10M34 16c-3-4 3-6 0-10'),
    seal:P('M48 6c9-2 14 7 22 9s14 9 13 18 8 14 4 23-13 9-16 18-14 8-22 13-16-3-25-4-10-12-17-19-1-16-3-25 10-12 12-21 15-7 22-10z',`fill="${G}"`)+`<circle cx="48" cy="48" r="27" fill="none" stroke="var(--on)" stroke-width="1.5"/>`+[0,90,180,270].map(a=>`<ellipse cx="48" cy="36" rx="7" ry="12" fill="var(--on)" transform="rotate(${a} 48 48)"/>`).join('')+`<circle cx="48" cy="48" r="4" fill="${G}"/>`,
    frame(x,W,H){const r=(i,c)=>{x.beginPath();x.roundRect(i,i,W-2*i,H-2*i,c);x.stroke()};x.lineWidth=4;r(36,60);x.lineWidth=1.5;r(54,46);
      x.fillStyle=x.strokeStyle;for(const[a,b]of[[112,112],[W-112,112],[112,H-112],[W-112,H-112]])for(let k=0;k<4;k++){x.beginPath();x.ellipse(a+20*Math.cos(k*Math.PI/2),b+20*Math.sin(k*Math.PI/2),19,9,k*Math.PI/2,0,7);x.fill()}}
  },
  hemingway:{line:'A clean glass, waiting.',
    empty:P('M14 16h36l-4 40H18zM19 48h26M54 56h8M2 56h8'),
    seal:`<g><rect x="4" y="24" width="88" height="48" rx="3" fill="var(--bg)" stroke="${G}" stroke-width="3"/><rect x="10" y="30" width="76" height="36" fill="none" stroke="${G}" stroke-dasharray="4 3"/><text x="48" y="55" text-anchor="middle" font-family="Elite,monospace" font-size="20" fill="${G}">SAVED</text></g>`,
    frame(x,W,H){x.lineWidth=3;x.setLineDash([22,14]);x.strokeRect(46,46,W-92,H-92);x.setLineDash([]);x.lineWidth=1.5;x.strokeRect(66,66,W-132,H-132);
      x.fillStyle=css('--bg');for(let i=90;i<W-60;i+=60)for(const b of[0,H]){x.beginPath();x.arc(i,b,16,0,7);x.fill();x.stroke()}}
  }
};
const art=()=>ART[family()]||ART.gatsby;
const seal=cls=>`<svg class="${cls}" viewBox="0 0 96 96" aria-hidden="true">${art().seal}</svg>`;

/* the colour of each drink; pour.js draws the pour itself */
const LIQUID={Whisky:'#c9822f',Rum:'#8a3f1d',Gin:'#bfe3df',Vodka:'#d7e6ee',Tequila:'#e6cf7a',Brandy:'#a4521f',Liqueur:'#7b3b52','Red wine':'#7c1f35','White wine':'#e3d58b',Wine:'#7c1f35',Sparkling:'#eddc9a',Beer:'#e3a12c','Cider & ginger beer':'#d9a441',Cocktail:'#d6604d'};

if(!drinks.length)render();
