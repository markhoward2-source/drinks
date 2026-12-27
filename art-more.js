/* Drawings for the modern-novel themes. Same boxes as flourish.js. All original motifs. */
const ell=(x,y,rx,ry,f)=>`<ellipse cx="${x}" cy="${y}" rx="${rx}" ry="${ry}" fill="${f}"/>`;
const circ=(x,y,r,a)=>`<circle cx="${x}" cy="${y}" r="${r}" ${a}/>`;
const seal96=body=>circ(48,48,41,`fill="var(--bg)" stroke="${G}" stroke-width="3"`)+body;
const boxes=(x,W,H)=>{x.lineWidth=4;x.strokeRect(36,36,W-72,H-72)};
const anim=(g,s,k,o)=>g.querySelectorAll(s).forEach((e,i)=>{e.style.transformBox='fill-box';e.style.transformOrigin='center';e.animate(k,typeof o==='function'?o(i):o)});
Object.assign(ART,{
  bond:{line:'The table is set and the glass is dry.',fx:'<i class="glide"></i>',
    empty:P('M12 14h40L32 36zM32 36v18M20 56h24M36 26l10-16'),
    seal:seal96(circ(48,48,33,`fill="none" stroke="${G}" stroke-width="8" pathLength="16" stroke-dasharray=".5 .5" stroke-dashoffset=".25"`)+P('M28 40l20 9 20-9v18l-20-9-20 9z',`fill="${G}"`)),
    frame(x,W,H){boxes(x,W,H);x.lineWidth=14;x.setLineDash([46,46]);x.strokeRect(58,58,W-116,H-116);x.setLineDash([])}},
  murakami:{line:'The stool by the window is free.',fx:'<i class="moon2"></i>',
    empty:circ(32,36,20,'')+circ(32,36,6,'')+P('M44 8a8 8 0 1 0 10 10 6 6 0 0 1-10-10z'),
    seal:seal96(P('M42 20a30 30 0 1 0 32 44 25 25 0 0 1-32-44z',`fill="${G}"`)+circ(66,32,8,'fill="var(--ink)"')),
    frame(x,W,H){x.lineWidth=3;x.beginPath();x.roundRect(40,40,W-80,H-80,26);x.stroke();x.fillStyle=x.strokeStyle;x.beginPath();x.arc(W-140,140,44,0,7);x.fill();x.beginPath();x.arc(132,132,18,0,7);x.fill()}},
  meridian:{line:'Not a drop for ninety miles.',fx:'<i class="dust"></i><i class="dust d2"></i>',
    empty:P('M18 24h28v26q0 6-6 6H24q-6 0-6-6zM46 30c12 0 12 20 0 18M6 60h52')+P('M22 16a10 10 0 0 1 20 0'),
    seal:seal96(P('M22 58a26 26 0 0 1 52 0z',`fill="${G}"`)+P('M14 58h68M24 68h16l4-6h8l4 6h16',LINE)),
    frame(x,W,H){x.lineWidth=6;x.strokeRect(40,40,W-80,H-80);x.lineWidth=2;for(let i=80;i<W-60;i+=52)for(const[b,d]of[[46,1],[H-46,-1]]){x.beginPath();x.moveTo(i-20,b);x.lineTo(i,b+d*26);x.lineTo(i+20,b);x.stroke()}}},
  orwell:{line:'No ration has been issued.',fx:'<i class="watch"></i>',
    empty:P('M18 18h28l-4 40H22zM20 30h7M21 42h7M8 8l48 0'),
    seal:`<g>${P('M8 20h80v56H8z',`fill="var(--card)" stroke="${G}" stroke-width="5"`)}${P('M20 48c10-15 46-15 56 0-10 15-46 15-56 0z',`fill="none" stroke="${G}" stroke-width="3"`)}${circ(48,48,7,`fill="${G}"`)}</g>`,
    frame(x,W,H){x.lineWidth=18;x.strokeRect(40,40,W-80,H-80);x.lineWidth=3;x.strokeRect(70,70,W-140,H-140)}},
  lot49:{line:'No mail, and no drinks either.',fx:'<i class="ring"></i><i class="ring r2"></i>',
    empty:P('M8 16h48v32H8zM8 16l24 18 24-18M20 58h24'),
    seal:seal96(P('M17 40v14M17 47h34l18-14v28L51 47M79 40l-7 7 7 7z',LINE)+circ(34,57,10,LINE)),
    frame(x,W,H){x.lineWidth=3;x.strokeRect(58,58,W-116,H-116);x.fillStyle=css('--bg');x.strokeRect(36,36,W-72,H-72);for(let i=36;i<=W-36;i+=42)for(const b of[36,H-36]){x.beginPath();x.arc(i,b,12,0,7);x.fill();x.stroke()}
      for(let j=78;j<H-60;j+=42)for(const a of[36,W-36]){x.beginPath();x.arc(a,j,12,0,7);x.fill();x.stroke()}}},
  noise:{line:'This shelf intentionally left bare.',fx:'<i class="static"></i>',
    empty:P('M18 14h28l-4 42H22zM16 14h32M4 60h56')+P('M6 24h6M52 32h6M8 40h4'),
    seal:seal96([24,30,35,43,48,53,61,66,72].map((x,i)=>`<path d="M${x} 30v36" stroke="${G}" stroke-width="${i%2?2:4}"/>`).join('')),
    frame(x,W,H){x.lineWidth=2;x.strokeRect(40,40,W-80,H-80);x.fillStyle=x.strokeStyle;x.fillRect(40,40,W-80,20);for(let i=90,k=0;i<W-100;i+=14+(k%4)*7,k++)x.fillRect(i,H-96,3+(k%3)*3,40)}}
});
dress();render();
