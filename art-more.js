/* Drawings for the modern-novel themes. Same boxes as flourish.js. All original motifs. */
const ell=(x,y,rx,ry,f)=>`<ellipse cx="${x}" cy="${y}" rx="${rx}" ry="${ry}" fill="${f}"/>`;
const circ=(x,y,r,a)=>`<circle cx="${x}" cy="${y}" r="${r}" ${a}/>`;
const seal96=body=>circ(48,48,41,`fill="var(--bg)" stroke="${G}" stroke-width="3"`)+body;
const boxes=(x,W,H)=>{x.lineWidth=4;x.strokeRect(36,36,W-72,H-72)};
const anim=(g,s,k,o)=>g.querySelectorAll(s).forEach((e,i)=>{e.style.transformBox='fill-box';e.style.transformOrigin='center';e.animate(k,typeof o==='function'?o(i):o)});
Object.assign(ART,{
  bond:{line:'The table is set and the glass is dry.',fx:'<i class="glide"></i>',
    /* a V glass, with the shaker rattling beside it */
    pour:{bowl:'M28 30H104L66 76Z',top:40,bottom:76,cx:66,dx:4,
      back:`<g class="shaker">${P('M6 70h22l-3 52H9zM8 62h18v8H8zM13 54h8v8h-8z',LINE)}</g>`,
      front:P('M28 30H104L66 76ZM66 76V124M44 126H88',LINE)+`<g class="olive">${P('M62 56L96 16',LINE)}${ell(74,42,7,6,'#7c8c3a')}</g>`,
      move:g=>{anim(g,'.shaker',[{rotate:'0deg'},{rotate:'-14deg'},{rotate:'14deg'},{rotate:'-9deg'},{rotate:'0deg'}],{duration:420,iterations:3});anim(g,'.olive',[{opacity:0,translate:'0 -26px'},{opacity:1,translate:'0 0'}],{duration:500,delay:1250,fill:'backwards'})}},
    empty:P('M12 14h40L32 36zM32 36v18M20 56h24M36 26l10-16'),
    seal:seal96(circ(48,48,33,`fill="none" stroke="${G}" stroke-width="8" pathLength="16" stroke-dasharray=".5 .5" stroke-dashoffset=".25"`)+P('M28 40l20 9 20-9v18l-20-9-20 9z',`fill="${G}"`)),
    frame(x,W,H){boxes(x,W,H);x.lineWidth=14;x.setLineDash([46,46]);x.strokeRect(58,58,W-116,H-116);x.setLineDash([])}},
  murakami:{line:'The stool by the window is free.',fx:'<i class="moon2"></i>',
    /* a tall highball, a record turning behind it */
    pour:{bowl:'M38 28H80L76 122H42Z',top:46,bottom:122,cx:59,
      back:`<g class="disc">${circ(99,92,20,`fill="#0b0f1d" stroke="${G}" stroke-width="1.5"`)}${circ(99,92,13,'fill="none" stroke="var(--line)" stroke-dasharray="15 6"')}${circ(99,92,5.5,'fill="var(--second)"')}${circ(99,88.500,1.2,'fill="var(--ink)"')}</g>`,
      front:P('M38 28H80L76 122H42Z',LINE)+`<g transform="translate(-4 0)"><g fill="var(--ink)">${P('M8 124c-2-20 4-32 12-34l-1-14 7 7 6-1 6-7-1 14c6 6 6 24 2 35z')}</g><path class="tail" d="M10 122c-9-2-9-16-2-18" fill="none" stroke="var(--ink)" stroke-width="4" stroke-linecap="round"/></g>`,
      move:g=>{anim(g,'.disc',[{rotate:'0deg'},{rotate:'360deg'}],{duration:1800,iterations:3,easing:'linear'});anim(g,'.tail',[{rotate:'0deg'},{rotate:'18deg'},{rotate:'0deg'}],{duration:900,delay:600,iterations:3})}},
    empty:circ(32,36,20,'')+circ(32,36,6,'')+P('M44 8a8 8 0 1 0 10 10 6 6 0 0 1-10-10z'),
    seal:seal96(P('M42 20a30 30 0 1 0 32 44 25 25 0 0 1-32-44z',`fill="${G}"`)+circ(66,32,8,'fill="var(--ink)"')),
    frame(x,W,H){x.lineWidth=3;x.beginPath();x.roundRect(40,40,W-80,H-80,26);x.stroke();x.fillStyle=x.strokeStyle;x.beginPath();x.arc(W-140,140,44,0,7);x.fill();x.beginPath();x.arc(132,132,18,0,7);x.fill()}},
  meridian:{line:'Not a drop for ninety miles.',fx:'<i class="dust"></i><i class="dust d2"></i>',
    /* a tin cup, the red sun going down behind it */
    pour:{bowl:'M36 58H84V112Q84 120 76 120H44Q36 120 36 112Z',top:72,bottom:120,
      back:`<g class="sun">${circ(60,66,44,'fill="#a92f16" opacity=".55"')}</g>${P('M0 122h24l6-9h6M84 113h8l6 9h22',LINE)}`,
      front:P('M36 58H84V112Q84 120 76 120H44Q36 120 36 112ZM36 68H84M84 72c22 0 20 34 0 32',LINE),
      move:g=>anim(g,'.sun',[{translate:'0 -26px',opacity:.2},{translate:'0 0',opacity:1}],{duration:2200,easing:'ease-out',fill:'backwards'})},
    empty:P('M18 24h28v26q0 6-6 6H24q-6 0-6-6zM46 30c12 0 12 20 0 18M6 60h52')+P('M22 16a10 10 0 0 1 20 0'),
    seal:seal96(P('M22 58a26 26 0 0 1 52 0z',`fill="${G}"`)+P('M14 58h68M24 68h16l4-6h8l4 6h16',LINE)),
    frame(x,W,H){x.lineWidth=6;x.strokeRect(40,40,W-80,H-80);x.lineWidth=2;for(let i=80;i<W-60;i+=52)for(const[b,d]of[[46,1],[H-46,-1]]){x.beginPath();x.moveTo(i-20,b);x.lineTo(i,b+d*26);x.lineTo(i+20,b);x.stroke()}}},
  orwell:{line:'No ration has been issued.',fx:'<i class="watch"></i>',
    /* a ruled gin tumbler under a watching eye */
    pour:{bowl:'M38 50H82L78 122H42Z',top:66,bottom:122,from:-6,
      front:P('M38 50H82L78 122H42ZM39 70h9M40 88h9M41 106h9M22 128h76',LINE)+`<g class="eye">${P('M4 26c8-12 32-12 40 0-8 12-32 12-40 0z',`fill="var(--card)" stroke="var(--ink)" stroke-width="2.500"`)}${circ(24,26,7,`fill="${G}"`)}${circ(24,26,2.5,'fill="var(--ink)"')}</g>`,
      move:g=>anim(g,'.eye',[{scale:'1 0'},{scale:'1 1',offset:.25},{scale:'1 1',offset:.6},{scale:'1 .05',offset:.68},{scale:'1 1',offset:.76},{scale:'1 1'}],{duration:2600,fill:'backwards'})},
    empty:P('M18 18h28l-4 40H22zM20 30h7M21 42h7M8 8l48 0'),
    seal:`<g>${P('M8 20h80v56H8z',`fill="var(--card)" stroke="${G}" stroke-width="5"`)}${P('M20 48c10-15 46-15 56 0-10 15-46 15-56 0z',`fill="none" stroke="${G}" stroke-width="3"`)}${circ(48,48,7,`fill="${G}"`)}</g>`,
    frame(x,W,H){x.lineWidth=18;x.strokeRect(40,40,W-80,H-80);x.lineWidth=3;x.strokeRect(70,70,W-140,H-140)}},
  lot49:{line:'No mail, and no drinks either.',fx:'<i class="ring"></i><i class="ring r2"></i>',
    /* a pilsner beside a muted post horn */
    pour:{bowl:'M46 30H94L78 110H62Z',top:46,bottom:110,cx:70,dx:9,
      front:P('M46 30H94L78 110H62ZM70 110V124M52 126H88',LINE)+P('M4 76v12M4 82h26l12-11v22L30 82M45 76l-6 6 6 6z',LINE)+circ(18,89,7,LINE)+[0,1,2].map(i=>`<path class="wave2" d="M${10-i*3} ${62-i*8}q${14+i*3}-${8+i*2} ${30+i*6} 0" fill="none" stroke="var(--second)" stroke-width="2" stroke-linecap="round"/>`).join(''),
      move:g=>anim(g,'.wave2',[{opacity:0},{opacity:1},{opacity:.25}],i=>({duration:900,delay:500+i*220,iterations:3,fill:'both'}))},
    empty:P('M8 16h48v32H8zM8 16l24 18 24-18M20 58h24'),
    seal:seal96(P('M17 40v14M17 47h34l18-14v28L51 47M79 40l-7 7 7 7z',LINE)+circ(34,57,10,LINE)),
    frame(x,W,H){x.lineWidth=3;x.strokeRect(58,58,W-116,H-116);x.fillStyle=css('--bg');x.strokeRect(36,36,W-72,H-72);for(let i=36;i<=W-36;i+=42)for(const b of[36,H-36]){x.beginPath();x.arc(i,b,12,0,7);x.fill();x.stroke()}
      for(let j=78;j<H-60;j+=42)for(const a of[36,W-36]){x.beginPath();x.arc(a,j,12,0,7);x.fill();x.stroke()}}},
  noise:{line:'This shelf intentionally left bare.',fx:'<i class="static"></i>',
    /* a ribbed supermarket cup, a barcode and a little static */
    pour:{bowl:'M36 40H84L76 118H44Z',top:56,bottom:118,
      front:P('M32 40H88M36 40H84L76 118H44ZM39 66h42M41 90h38',LINE)+`<g stroke="var(--ink)">${[40,44,47,52,55,61,64,68,73,76,80].map((x,i)=>`<path d="M${x} 124v12" stroke-width="${i%3?1:2.5}"/>`).join('')}</g>`+[[14,40],[24,62],[10,86],[100,34],[108,70],[96,96],[20,108],[104,112]].map(([x,y])=>`<rect class="speck" x="${x}" y="${y}" width="5" height="3" fill="var(--second)"/>`).join(''),
      move:g=>anim(g,'.speck',[{opacity:0},{opacity:1},{opacity:0},{opacity:.8},{opacity:.3}],i=>({duration:700,delay:i*90,iterations:3,fill:'both'}))},
    empty:P('M18 14h28l-4 42H22zM16 14h32M4 60h56')+P('M6 24h6M52 32h6M8 40h4'),
    seal:seal96([24,30,35,43,48,53,61,66,72].map((x,i)=>`<path d="M${x} 30v36" stroke="${G}" stroke-width="${i%2?2:4}"/>`).join('')),
    frame(x,W,H){x.lineWidth=2;x.strokeRect(40,40,W-80,H-80);x.fillStyle=x.strokeStyle;x.fillRect(40,40,W-80,20);for(let i=90,k=0;i<W-100;i+=14+(k%4)*7,k++)x.fillRect(i,H-96,3+(k%3)*3,40)}}
});
dress();render();
