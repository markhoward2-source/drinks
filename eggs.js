/* Easter eggs: tap the emblem above the title. One per theme; tap again (anywhere) to close. Original artwork and lines.
   A new theme adds one entry: {line, art (SVG on a 360x640 stage), play(q) where q(selector, keyframes, options) animates}. */
const R=(n,f)=>Array.from({length:n},(_,i)=>f(i)).join('');
const at=(x,y,body,cls='')=>`<g transform="translate(${x} ${y})"><g class="${cls}">${body}</g></g>`;
const bat='<path d="M-22 0C-16-10-10-8-8-4l3-8 5 7 5-7 3 8c2-4 8-6 14 4-6-3-9 0-10 4-4-4-6-2-9 4-3-6-5-8-9-4-1-4-6-7-16-4z" fill="var(--gold)"/>';
const env='<path d="M-24-16h48v32h-48zM-24-16L0 4l24-20" fill="var(--card)" stroke="var(--gold)" stroke-width="2"/>';
const fade=[{opacity:0},{opacity:1,offset:.15},{opacity:1,offset:.85},{opacity:0}];

const EGGS={
  gatsby:{line:'The green light is on.',
    art:`<circle class="halo" cx="180" cy="250" r="46" fill="var(--glow)" opacity=".25"/><circle class="lamp" cx="180" cy="250" r="12" fill="#4ee08f"/>${R(6,i=>`<path class="sea" d="M${-40+i%2*20} ${330+i*26}q20-7 40 0${'t40 0'.repeat(11)}" fill="none" stroke="var(--gold)" stroke-width="1.5" opacity="${.7-i*.1}"/>`)}<path d="M120 322h120M172 322v-60h16v60" fill="none" stroke="var(--gold)" stroke-width="2"/>${R(24,i=>`<circle class="fizz" cx="${(i*67)%360}" cy="660" r="${2+i%4}" fill="none" stroke="var(--gold)"/>`)}`,
    play:q=>{q('.halo',[{transform:'scale(.4)',opacity:0},{transform:'scale(1.9)',opacity:.35},{transform:'scale(.9)',opacity:.15}],{duration:1400,iterations:5});q('.lamp',[{opacity:.2},{opacity:1},{opacity:.2}],{duration:1400,iterations:5});
      q('.sea',[{transform:'translateX(0)'},{transform:'translateX(-40px)'}],i=>({duration:1800+i*200,iterations:5}));q('.fizz',[{transform:'translateY(0)'},{transform:'translateY(-700px)'}],i=>({duration:2200+(i%5)*300,delay:(i%8)*180,fill:'forwards'}))}},
  dracula:{line:'Do come in. We were expecting you.',
    art:R(26,i=>at(180,330,bat,'bat')),
    play:q=>q('.bat',i=>{const a=i*2.4,r=170+(i%5)*40;return[{transform:'scale(.1)',opacity:0},{opacity:1,offset:.15},{transform:`translate(${Math.cos(a)*r*.5}px,${Math.sin(a)*r*.6-60}px) scale(${.6+i%3*.3}) rotate(${i%2?14:-14}deg)`,offset:.5},{transform:`translate(${Math.cos(a)*r*1.6}px,${Math.sin(a)*r*1.8-160}px) scale(1.5)`,opacity:0}]},i=>({duration:2600,delay:i*45,easing:'ease-in',iterations:2,fill:'both'}))},
  moby:{line:'There she blows!',
    art:`<g class="whale"><path d="M40 520C60 420 190 390 265 450C290 470 305 455 320 420C325 445 345 445 362 430C352 470 335 500 300 505C260 575 80 590 40 520Z" fill="#eef0e6"/><circle cx="92" cy="492" r="5" fill="#081827"/><path d="M48 525q60 28 130 8" fill="none" stroke="#081827" stroke-width="2"/></g>${R(14,i=>at(130,430,`<circle r="${3+i%3}" fill="#bfe3ee"/>`,'spray'))}${R(5,i=>`<path class="sea" d="M-60 ${520+i*30}q30-16 60 0${'t60 0'.repeat(8)}V660H-60Z" fill="#0d2845" stroke="var(--gold)" opacity=".9"/>`)}`,
    play:q=>{q('.whale',[{transform:'translateY(220px) rotate(6deg)'},{transform:'translateY(-20px) rotate(-3deg)',offset:.4},{transform:'translateY(-10px)',offset:.7},{transform:'translateY(230px) rotate(5deg)'}],{duration:3000,easing:'ease-in-out',iterations:2,fill:'both'});
      q('.sea',[{transform:'translateX(0)'},{transform:'translateX(60px)'}],i=>({duration:1500+i*150,iterations:5}));q('.spray',i=>[{transform:'translate(0,0)',opacity:0},{opacity:1,offset:.2},{transform:`translate(${(i-7)*13}px,${-150-(i%4)*30}px)`,opacity:1,offset:.6},{transform:`translate(${(i-7)*20}px,-40px)`,opacity:0}],i=>({duration:1300,delay:1000+i*35,fill:'both'}));q('.spray',i=>[{transform:'translate(0,0)',opacity:0},{opacity:1,offset:.2},{transform:`translate(${(i-7)*-15}px,${-190-(i%3)*40}px)`,opacity:1,offset:.6},{transform:`translate(${(i-7)*-22}px,-30px)`,opacity:0}],i=>({duration:1400,delay:3900+i*35,fill:'forwards'}))}},
  austen:{line:'You are warmly invited to stay for one more.',
    art:`${R(22,i=>`<ellipse class="petal3" cx="${(i*83)%360}" cy="-20" rx="6" ry="3.5" fill="var(--second)"/>`)}<g class="letter"><rect x="60" y="200" width="240" height="190" rx="4" fill="#fdfaf2" stroke="var(--gold)" stroke-width="2"/><text x="180" y="250" text-anchor="middle" font-family="Corm,serif" font-style="italic" font-size="24" fill="#27322b">Dear Mark,</text><text x="180" y="292" text-anchor="middle" font-family="Corm,serif" font-size="19" fill="#27322b">The kettle may wait.</text><text x="180" y="318" text-anchor="middle" font-family="Corm,serif" font-size="19" fill="#27322b">The decanter will not.</text><text x="250" y="362" text-anchor="end" font-family="Corm,serif" font-style="italic" font-size="19" fill="#27322b">Yours ardently</text></g><g class="wax"><circle cx="180" cy="412" r="24" fill="var(--second)"/><path d="M180 398v28M166 412h28" stroke="#fdfaf2" stroke-width="3"/></g>`,
    play:q=>{q('.letter',[{transform:'scaleY(.04)',opacity:0},{opacity:1,offset:.3},{transform:'scaleY(1)',opacity:1}],{duration:900,easing:'cubic-bezier(.2,.9,.3,1.1)',fill:'both'});q('.wax',[{transform:'scale(2.4)',opacity:0},{transform:'scale(1)',opacity:1}],{duration:380,delay:950,fill:'both'});
      q('.letter',[{translate:'0 0',rotate:'0deg'},{translate:'0 -14px',rotate:'-2deg'},{translate:'0 6px',rotate:'2deg'},{translate:'0 0',rotate:'0deg'}],{duration:3200,delay:1500,iterations:2,easing:'ease-in-out'});q('.petal3',i=>[{transform:'translate(0,0) rotate(0)'},{transform:`translate(${i%2?-50:50}px,680px) rotate(400deg)`}],i=>({duration:2600+(i%5)*400,delay:(i%9)*160,iterations:3,fill:'backwards'}))}},
  hemingway:{line:'The big one did not get away.',
    art:`<circle cx="260" cy="180" r="50" fill="#d8622c" opacity=".85"/><g class="fish"><path d="M40 420C110 372 210 372 268 408L316 376 304 420 316 462 268 432C210 464 110 466 40 420Z" fill="var(--second)"/><path d="M42 420L-8 414" stroke="var(--second)" stroke-width="6" stroke-linecap="round"/><path d="M120 387C150 330 210 345 230 392Z" fill="var(--second)"/><circle cx="80" cy="411" r="5" fill="#fff8e8"/></g>${R(5,i=>`<path class="sea" d="M-60 ${450+i*34}q30-12 60 0${'t60 0'.repeat(8)}V660H-60Z" fill="#245767" opacity="${.55+i*.1}"/>`)}`,
    play:q=>{q('.fish',[{transform:'translate(140px,260px) rotate(50deg)'},{transform:'translate(20px,-90px) rotate(8deg)',offset:.45},{transform:'translate(-40px,-100px) rotate(-8deg)',offset:.55},{transform:'translate(-190px,260px) rotate(-55deg)'}],{duration:2600,delay:200,easing:'ease-in-out',iterations:2,direction:'alternate',fill:'both'});q('.sea',[{transform:'translateX(0)'},{transform:'translateX(60px)'}],i=>({duration:1600+i*170,iterations:5}))}},
  bond:{line:'Royal flush. The house is buying.',
    art:['10','J','Q','K','A'].map((c,i)=>at(180,430,`<rect x="-31" y="-150" width="62" height="92" rx="6" fill="#f2efe8" stroke="var(--gold)" stroke-width="2"/><text x="-23" y="-128" font-size="19" font-weight="700" font-family="Bodoni,serif" fill="#111">${c}</text><path d="M0-118c9 13 19 15 15 24s-12 6-14 3l4 15h-10l4-15c-2 3-10 6-14-3s6-11 15-24z" fill="#111"/>`,'pc')).join('')+R(18,i=>`<g class="chip"><circle cx="${(i*71)%340+10}" cy="-30" r="13" fill="${i%2?'var(--second)':'var(--gold)'}" stroke="#f2efe8" stroke-width="3" stroke-dasharray="7 7"/></g>`),
    play:q=>{q('.pc',i=>[{transform:'rotate(0) translateY(300px)'},{transform:'rotate(0) translateY(0)',offset:.45},{transform:`rotate(${(i-2)*19}deg) translateY(0)`}],{duration:1100,easing:'cubic-bezier(.3,.8,.3,1)',fill:'both'});q('.chip',[{transform:'translateY(0)'},{transform:'translateY(690px)'}],i=>({duration:1500+(i%4)*200,delay:900+(i%9)*130,easing:'ease-in',iterations:3,fill:'backwards'}))}},
  murakami:{line:'Excuse me. Have you seen a cat?',
    art:`<circle cx="100" cy="150" r="34" fill="var(--gold)"/><circle class="moon3" cx="250" cy="190" r="18" fill="#9fd6a8"/><path d="M0 470h360" stroke="var(--line)" stroke-width="3"/><g class="cat"><path d="M-46 468c-4-34 8-52 34-52h26c4-4 8-12 10-22l11 12h10l11-12c4 14 6 30-4 40-4 14-4 24-2 34h-10l-6-22h-40l-8 22h-10c2-14 0-22-4-28z" fill="#eef0fa"/><path class="tail2" d="M-42 436c-24-4-22-34-34-44" fill="none" stroke="#eef0fa" stroke-width="7" stroke-linecap="round"/><g class="blink"><circle cx="35" cy="412" r="2.500" fill="#101a33"/><circle cx="48" cy="412" r="2.500" fill="#101a33"/></g></g>${R(8,i=>`<text class="note" x="${40+i*40}" y="360" font-size="${20+i%3*6}" fill="var(--gold)">${i%2?'♪':'♫'}</text>`)}`,
    play:q=>{q('.cat',[{transform:'translateX(-90px)'},{transform:'translateX(170px)',offset:.38},{transform:'translateX(170px)',offset:.68},{transform:'translateX(470px)'}],{duration:5800,fill:'both'});q('.tail2',[{transform:'rotate(0)'},{transform:'rotate(14deg)'},{transform:'rotate(0)'}],{duration:600,iterations:11});q('.blink',[{opacity:1},{opacity:1,offset:.5},{opacity:0,offset:.52},{opacity:1,offset:.55},{opacity:1}],{duration:2900,iterations:2});
      q('.moon3',[{transform:'translateY(-40px)',opacity:0},{transform:'none',opacity:1}],{duration:2000,fill:'both'});q('.note',[{transform:'translateY(40px)',opacity:0},{opacity:1,offset:.3},{transform:'translateY(-150px)',opacity:0}],i=>({duration:1800,delay:i*220,iterations:3,fill:'both'}))}},
  meridian:{line:'Night comes fast out here.',
    art:`<rect class="sky" width="360" height="640" fill="#8c2812"/><circle class="sun2" cx="180" cy="300" r="90" fill="#ff7a2c"/>${R(4,i=>at(180,200,'<path d="M-16-4Q-8-12 0 0Q8-12 16-4Q8-6 0 5Q-8-6-16-4Z" fill="#150804"/>','bird'))}<path d="M0 440h50l18-44h46l16 44h60l12-24h40l14 24h104v200H0Z" fill="#150804"/><g class="rider"><g fill="#150804" stroke="#150804" stroke-linecap="round"><ellipse cx="30" cy="412" rx="25" ry="12"/><path d="M46 410L58 388L65 391L56 418Z"/><path d="M55 388L63 380L76 396L71 401L62 394Z"/><path d="M58 384l1-9 6 8z"/><path d="M14 418L9 440M22 421L24 440M40 421L37 440M48 418L56 439" stroke-width="4.500"/><path d="M7 408Q-6 414-3 430" fill="none" stroke-width="5"/><path d="M27 402L31 378h9l3 24z"/><path d="M38 400l8 14-2 14" fill="none" stroke-width="5"/><circle cx="36" cy="371" r="6"/><path d="M24 368h25M30 368l2-8h9l2 8" stroke-width="3"/></g></g>`,
    play:q=>{q('.sun2',[{transform:'translateY(-90px)'},{transform:'translateY(210px)'}],{duration:6300,easing:'ease-in',fill:'both'});q('.sky',[{opacity:1},{opacity:1,offset:.45},{opacity:.12}],{duration:6300,fill:'both'});q('.rider',[{transform:'translateX(30px)'},{transform:'translateX(290px)'}],{duration:6300,fill:'both'});
      q('.bird',i=>R2(i),i=>({duration:5600+i*200,fill:'both'}))}},
  orwell:{line:'Your choice of drink has been noted.',
    art:`<rect class="beam" x="0" y="0" width="360" height="6" fill="var(--gold)" opacity="0"/><g transform="translate(180 290) scale(.84) translate(-180 -290)"><g class="bigeye"><path d="M30 290C90 190 270 190 330 290C270 390 90 390 30 290Z" fill="#f4f2ec" stroke="#151515" stroke-width="8"/><g class="iris"><circle cx="180" cy="290" r="56" fill="var(--gold)"/><circle cx="180" cy="290" r="24" fill="#151515"/><circle cx="196" cy="274" r="8" fill="#fff"/></g></g></g>`,
    play:q=>{q('.bigeye',[{transform:'scaleY(.02)'},{transform:'scaleY(1)',offset:.15},{transform:'scaleY(1)',offset:.8},{transform:'scaleY(.04)',offset:.87},{transform:'scaleY(1)',offset:.93},{transform:'scaleY(.02)'}],{duration:3300,iterations:2,fill:'both'});q('.iris',[{transform:'translateX(0)'},{transform:'translateX(-58px)',offset:.3},{transform:'translateX(-58px)',offset:.42},{transform:'translateX(58px)',offset:.6},{transform:'translateX(58px)',offset:.7},{transform:'translateX(0)'}],{duration:3300,iterations:2,fill:'both'});
      q('.beam',[{transform:'translateY(-90px)',opacity:.6},{transform:'translateY(640px)',opacity:.6}],{duration:1400,delay:600,iterations:4})}},
  lot49:{line:'You have mail. There is no sender.',
    art:'<g opacity=".5">'+R(16,i=>at((i*97)%320+20,-40,env,'mail'))+`</g><g transform="translate(195 310) scale(.82) translate(-195 -310)"><g class="horn"><path d="M80 300h130l80-52v104l-80-52M302 276l-28 24 28 24z" fill="var(--card)" stroke="var(--gold)" stroke-width="9" stroke-linejoin="round"/><circle cx="150" cy="340" r="40" fill="none" stroke="var(--gold)" stroke-width="9"/></g></g>`,
    play:q=>{q('.horn',[{translate:'0 0',rotate:'0deg'},{translate:'0 -18px',rotate:'-7deg'},{translate:'0 6px',rotate:'6deg'},{translate:'0 0',rotate:'0deg'}],{duration:2200,delay:1600,iterations:3,easing:'ease-in-out'});q('.mail',i=>[{transform:'translate(0,0) rotate(0)'},{transform:`translate(${i%2?-40:40}px,720px) rotate(${i%2?-200:220}deg)`}],i=>({duration:1900+(i%4)*350,delay:(i%8)*170,iterations:3,fill:'backwards'}));q('.horn',[{transform:'scale(0) rotate(-30deg)',opacity:0},{transform:'scale(1.12) rotate(4deg)',opacity:1,offset:.7},{transform:'scale(1) rotate(0)',opacity:1}],{duration:800,delay:700,fill:'both'})}},
  noise:{line:'This is not a drill. Stay in and have one.',
    art:`<g opacity=".84"><g class="cloud">${[[0,300,80],[70,260,95],[150,300,110],[230,250,90],[300,300,85],[120,360,90],[240,360,100],[30,370,70]].map(([x,y,r])=>`<circle cx="${x}" cy="${y}" r="${r}" fill="#3c4a48"/>`).join('')}</g></g>${R(70,i=>`<rect class="bit" x="${(i*53)%356}" y="${(i*131)%636}" width="${4+i%3*4}" height="3" fill="${i%3?'var(--gold)':'var(--second)'}"/>`)}<g class="siren"><circle cx="180" cy="120" r="26" fill="var(--second)"/><path d="M180 70v-18M130 120h-18M230 120h18M144 84l-13-13M216 84l13-13" stroke="var(--second)" stroke-width="6" stroke-linecap="round"/></g>`,
    play:q=>{q('.cloud',[{transform:'translateX(-460px)'},{transform:'translateX(0)',offset:.45},{transform:'translateX(30px)',offset:.65},{transform:'translateX(480px)'}],{duration:6200,easing:'ease-in-out',fill:'both'});q('.siren',[{opacity:1},{opacity:.15},{opacity:1}],{duration:600,iterations:11});q('.bit',[{opacity:0},{opacity:.9},{opacity:0}],i=>({duration:260+(i%5)*90,delay:(i%11)*60,iterations:18,fill:'both'}))}}
};
/* birds wheel about the setting sun */
function R2(i){const r=50+i*22,s=i%2?1:-1;return Array.from({length:9},(_,k)=>{const a=s*k/8*Math.PI*2+i*1.7;return{transform:`translate(${Math.cos(a)*r*1.5}px,${Math.sin(a)*r*.5+i*12}px)`}})}

/* ---------- the big show: particles, sky and extra scenery behind and in front of each egg ---------- */
const rnd=(a,b)=>a+Math.random()*(b-a),TAU=Math.PI*2;
/* each kind: [make(i) -> particle, draw(ctx, p, seconds, colour)] on a 360x640 stage */
const KIND={
  stars:[()=>({x:rnd(0,360),y:rnd(0,420),r:rnd(.6,2),f:rnd(1,4),o:rnd(0,6)}),(c,p,t)=>{const a=.25+.75*Math.abs(Math.sin(t*p.f+p.o));c.globalAlpha=a;c.beginPath();c.arc(p.x,p.y,p.r,0,TAU);c.fill();if(p.r>1.6){c.fillRect(p.x-p.r*3,p.y-.4,p.r*6,.8);c.fillRect(p.x-.4,p.y-p.r*3,.8,p.r*6)}}],
  rise:[()=>({x:rnd(0,360),y:rnd(0,760),r:rnd(1,3.5),v:rnd(40,130),w:rnd(5,22),o:rnd(0,6)}),(c,p,t)=>{const y=((p.y-p.v*t)%760+760)%760-60;c.globalAlpha=.75;c.beginPath();c.arc(p.x+Math.sin(t*2+p.o)*p.w,y,p.r,0,TAU);c.fill()}],
  bubbles:[()=>({x:rnd(0,360),y:rnd(0,760),r:rnd(2,7),v:rnd(60,170),w:rnd(3,12),o:rnd(0,6)}),(c,p,t)=>{const y=((p.y-p.v*t)%760+760)%760-60,x=p.x+Math.sin(t*3+p.o)*p.w;c.globalAlpha=.7;c.lineWidth=1.2;c.beginPath();c.arc(x,y,p.r,0,TAU);c.stroke();c.fillRect(x-p.r*.4,y-p.r*.5,1.6,1.6)}],
  rain:[()=>({x:rnd(-80,420),y:rnd(0,700),v:rnd(620,900),l:rnd(12,26)}),(c,p,t)=>{const y=(p.y+p.v*t)%700-30,x=p.x+y*.18;c.globalAlpha=.4;c.lineWidth=1;c.beginPath();c.moveTo(x,y);c.lineTo(x+p.l*.18,y+p.l);c.stroke()}],
  petals:[()=>({x:rnd(-40,380),y:rnd(0,720),r:rnd(4,8),v:rnd(45,110),w:rnd(15,50),o:rnd(0,6),s:rnd(1,3)}),(c,p,t)=>{const y=(p.y+p.v*t)%720-40;c.save();c.translate(p.x+Math.sin(t*1.4+p.o)*p.w,y);c.rotate(t*p.s+p.o);c.scale(1,.25+.55*Math.abs(Math.sin(t*p.s*2+p.o)));c.globalAlpha=.9;c.beginPath();c.moveTo(-p.r,0);c.quadraticCurveTo(0,-p.r,p.r,0);c.quadraticCurveTo(0,p.r,-p.r,0);c.fill();c.restore()}],
  fire:[i=>({x:rnd(50,310),y:rnd(70,260),at:.3+(i/14|0)*.75+rnd(0,.05),a:(i%14)/14*TAU,d:rnd(45,100),r:rnd(1.4,2.8)}),(c,p,t)=>{const k=(t-p.at)/1.5;if(k<0||k>1)return;const e=1-(1-k)**3,x=p.x,y=p.y;c.globalAlpha=1-k*k;c.lineWidth=p.r;c.beginPath();c.moveTo(x+Math.cos(p.a)*p.d*e*.7,y+Math.sin(p.a)*p.d*e*.7+k*k*40);c.lineTo(x+Math.cos(p.a)*p.d*e,y+Math.sin(p.a)*p.d*e+k*k*55);c.stroke()}],
  flies:[()=>({x:rnd(20,340),y:rnd(120,520),r:rnd(1.5,3),a:rnd(20,60),b:rnd(12,40),f:rnd(.6,1.8),o:rnd(0,6)}),(c,p,t)=>{c.globalAlpha=.5+.5*Math.sin(t*5+p.o);c.shadowColor=c.fillStyle;c.shadowBlur=12;c.beginPath();c.arc(p.x+Math.sin(t*p.f+p.o)*p.a,p.y+Math.cos(t*p.f*1.7+p.o)*p.b,p.r,0,TAU);c.fill();c.shadowBlur=0}],
  shoot:[i=>({x:rnd(60,420),y:rnd(0,200),at:.4+i*.8+rnd(0,.3)}),(c,p,t)=>{const k=(t-p.at)/.8;if(k<0||k>1)return;const x=p.x-k*260,y=p.y+k*150,g=c.createLinearGradient(x,y,x+90,y-52);g.addColorStop(0,c.fillStyle);g.addColorStop(1,'transparent');c.globalAlpha=Math.sin(k*Math.PI);c.strokeStyle=g;c.lineWidth=2.2;c.beginPath();c.moveTo(x,y);c.lineTo(x+90,y-52);c.stroke()}],
  fog:[()=>({x:rnd(0,560),y:rnd(380,600),r:rnd(70,130),v:rnd(18,55)}),(c,p,t)=>{const x=(p.x+p.v*t)%560-100,g=c.createRadialGradient(x,p.y,0,x,p.y,p.r);g.addColorStop(0,c.fillStyle);g.addColorStop(1,'transparent');c.globalAlpha=.13;c.fillStyle=g;c.fillRect(x-p.r,p.y-p.r,p.r*2,p.r*2)}],
  type:[()=>({x:rnd(0,23)|0,y:rnd(0,800),v:rnd(70,200),s:rnd(0,99)|0}),(c,p,t)=>{const y=(p.y+p.v*t)%800-80,set='2+2=5 0101 WASTE 49';c.font='12px monospace';for(let k=0;k<6;k++){c.globalAlpha=.5*(1-k/6);c.fillText(set[(p.s+k+(t*9|0))%set.length],p.x*16+4,y-k*14)}}],
  waves:[i=>({o:i*.42}),(c,p,t)=>{const k=((t-.9-p.o)%2.1)/1.6;if(t<.9+p.o||k>1)return;c.globalAlpha=(1-k)*.8;c.lineWidth=3;c.beginPath();c.arc(268,310,20+k*230,-.9,.9);c.stroke();c.beginPath();c.arc(268,310,20+k*230,TAU/2-.9,TAU/2+.9);c.stroke()}],
  splash:[i=>({x:i%2?95:285,at:i%2?2.5:.55,vx:rnd(-110,110),vy:rnd(-340,-120),r:rnd(1.5,4)}),(c,p,t)=>{const k=t-p.at;if(k<0||k>1.1)return;c.globalAlpha=1-k/1.1;c.beginPath();c.arc(p.x+p.vx*k,470+p.vy*k+420*k*k,p.r,0,TAU);c.fill()}],
  static:[()=>({}),(c,p)=>{c.globalAlpha=rnd(.1,.5);c.fillRect(rnd(0,360),rnd(0,640),rnd(2,14),1.5)}]
};
/* rotating beams, drawn with the sky */
const beams=(c,x,y,n,speed,t,a)=>{c.save();c.translate(x,y);c.rotate(t*speed);c.globalAlpha=a;for(let i=0;i<n;i++){c.rotate(TAU/n);c.beginPath();c.moveTo(0,0);c.lineTo(620,-55);c.lineTo(620,55);c.fill()}c.restore()};
const flash=(c,t,times)=>{for(const at of times){const k=t-at;if(k>0&&k<.45){c.globalAlpha=(k<.08?.55:k<.16?.1:.4)*(1-k/.45);c.fillRect(-20,-20,400,680)}}};
const bolt=(c,t,at,x)=>{const k=t-at;if(k<0||k>.35)return;c.globalAlpha=1-k/.35;c.lineWidth=3;c.shadowBlur=16;c.shadowColor=c.strokeStyle;c.beginPath();let y=0,px=x;c.moveTo(px,y);for(let i=0;i<9;i++){px+=Math.sin(i*7.3+at*9)*26;y+=36;c.lineTo(px,y)}c.stroke();c.shadowBlur=0};
/* per theme: back[] and front[] of [kind, count, colour], plus sky(ctx, seconds, colours) */
const SHOW={
  gatsby:{sky:(c,t,v)=>{c.fillStyle=v.gold;beams(c,180,250,18,.12,t,.07);c.fillStyle='#4ee08f';beams(c,180,250,5,-.5,t,.08)},back:[['stars',70,'ink'],['fire',98,'gold'],['fire',56,'#4ee08f']],front:[['bubbles',26,'gold'],['flies',14,'#4ee08f']]},
  dracula:{sky:(c,t,v)=>{c.globalAlpha=.9;c.fillStyle='#e9d9c4';c.beginPath();c.arc(270,130,44,0,TAU);c.fill();c.fillStyle=v.bg;c.beginPath();c.arc(252,120,40,0,TAU);c.fill();c.strokeStyle=v.ink;bolt(c,t,.5,80);bolt(c,t,2.9,290);c.fillStyle=v.ink;flash(c,t,[.5,2.9]);
    c.globalAlpha=1;c.fillStyle='#050203';c.fill(new Path2D('M0 640V520h30v-50l14-30 14 30v30h30v-90h12v-22h10v22h12v-22h10v22h12v-50l22-60 22 60v120h34v-40h14v-28l12-24 12 24v68h40v-30h26v30h34v80z'));
    c.fillStyle='#ff3348';for(const[x,y,d]of[[136,478,1.4],[268,532,2.2],[52,552,3]])if(t>d&&Math.sin(t*3+d*5)>-.85){c.shadowColor='#ff3348';c.shadowBlur=10;c.fillRect(x,y,7,3);c.fillRect(x+13,y,7,3);c.shadowBlur=0}},back:[['stars',40,'ink']],front:[['fog',14,'gold'],['rise',24,'#ff3348']]},
  moby:{sky:(c,t,v)=>{c.strokeStyle=c.fillStyle='#cfeaf5';bolt(c,t,.35,290);bolt(c,t,2.4,60);flash(c,t,[.35,2.4])},back:[['rain',90,'#8fb8c8']],front:[['rain',45,'#bfe3ee'],['splash',80,'#dff3fa'],['fog',10,'#bfe3ee']]},
  austen:{sky:(c,t,v)=>{c.fillStyle=v.gold;beams(c,180,300,14,.09,t,.08)},back:[['petals',46,'second'],['flies',16,'gold']],front:[['petals',26,'second']]},
  hemingway:{sky:(c,t,v)=>{c.fillStyle='#e8913c';beams(c,260,180,16,.14,t,.11);c.strokeStyle=v.ink;c.lineWidth=2;c.globalAlpha=.8;for(let i=0;i<4;i++){const x=(t*(40+i*14)+i*120)%460-50,y=90+i*34+Math.sin(t*2+i)*10,f=Math.sin(t*9+i*2)*5;c.beginPath();c.moveTo(x-13,y-f);c.quadraticCurveTo(x-6,y-6,x,y);c.quadraticCurveTo(x+6,y-6,x+13,y-f);c.stroke()}},back:[],front:[['splash',130,'#bfe0e6'],['flies',10,'gold']]},
  bond:{sky:(c,t,v)=>{c.fillStyle='#fff';for(const[x,s]of[[20,0],[340,2]]){c.save();c.translate(x,-30);c.rotate((x<180?-1:1)*(.45+Math.sin(t*1.3+s)*.35));c.globalAlpha=.07;c.beginPath();c.moveTo(0,0);c.lineTo(-90,760);c.lineTo(90,760);c.fill();c.restore()}
    c.save();c.translate(180,190);c.rotate(Math.max(0,5-t)**2*.35);for(let i=0;i<24;i++){c.fillStyle=i%2?'#0d0d0d':v.second;c.globalAlpha=.85;c.beginPath();c.moveTo(0,0);c.arc(0,0,96,i*TAU/24,(i+1)*TAU/24);c.fill()}c.globalAlpha=1;c.lineWidth=7;c.strokeStyle=v.gold;c.beginPath();c.arc(0,0,98,0,TAU);c.stroke();c.fillStyle=v.bg;c.beginPath();c.arc(0,0,42,0,TAU);c.fill();c.fillStyle=v.gold;beams(c,0,0,4,0,0,.9*0);c.fillRect(-42,-3,84,6);c.fillRect(-3,-42,6,84);c.restore();
    c.fillStyle='#fff';c.beginPath();const a=t*7*Math.max(.15,1-t/5);c.arc(180+Math.cos(a)*74,190+Math.sin(a)*74,6,0,TAU);c.fill()},back:[['stars',40,'gold']],front:[['fire',84,'gold'],['flies',12,'ink']]},
  murakami:{sky:(c,t,v)=>{c.strokeStyle=v.gold;for(let i=0;i<4;i++){const k=(t*.45+i/4)%1;c.globalAlpha=(1-k)*.5;c.lineWidth=1.5;c.beginPath();c.ellipse(180,500,10+k*190,3+k*40,0,0,TAU);c.stroke()}
    c.fillStyle='#8fb6e8';for(let i=0;i<9;i++){const x=(i*47+t*26*(i%2?1:-1)+720)%440-40,y=60+((i*83+t*90)%360),s=i%2?1:-1;c.save();c.translate(x,y);c.rotate(Math.sin(t*4+i)*.25);c.scale(s,1);c.globalAlpha=.75;c.beginPath();c.ellipse(0,0,12,5,0,0,TAU);c.moveTo(-10,0);c.lineTo(-20,-6);c.lineTo(-20,6);c.fill();c.restore()}},back:[['stars',80,'ink'],['shoot',6,'ink']],front:[['flies',22,'gold'],['rain',30,'#8fb6e8']]},
  meridian:{sky:()=>{},back:[],front:[['rise',90,'#ffb04a'],['fog',16,'#d96a30'],['shoot',5,'#ffe3b0']]},
  orwell:{sky:(c,t,v)=>{c.fillStyle=v.gold;for(const[x,s]of[[0,0],[360,2.2]]){c.save();c.translate(x,640);c.rotate((x?-1:1)*(.55+Math.sin(t*1.6+s)*.45));c.globalAlpha=.13;c.beginPath();c.moveTo(0,0);c.lineTo(-55,-800);c.lineTo(55,-800);c.fill();c.restore()}
    for(const[x,y,r,d]of[[64,92,20,.5],[292,120,26,.9],[180,62,15,1.3],[50,500,24,1.7],[306,474,18,2.1],[190,540,22,2.5]]){const o=Math.min(1,Math.max(0,(t-d)*5))*(Math.sin(t*2.3+d*9)>.96?.1:1);if(!o)continue;c.save();c.translate(x,y);c.globalAlpha=.85;c.fillStyle='#f4f2ec';c.beginPath();c.ellipse(0,0,r,r*.55*o,0,0,TAU);c.fill();c.clip();const dx=Math.max(-1,Math.min(1,(180-x)/120+Math.sin(t*2)*.4))*r*.35;c.fillStyle=v.gold;c.beginPath();c.arc(dx,(290-y)/90,r*.42,0,TAU);c.fill();c.fillStyle='#111';c.beginPath();c.arc(dx,(290-y)/90,r*.2,0,TAU);c.fill();c.restore()}},back:[['type',26,'gold']],front:[['static',70,'ink']]},
  lot49:{sky:(c,t,v)=>{c.strokeStyle=v.gold;c.lineWidth=1.5;c.globalAlpha=.25;for(let i=0;i<6;i++){c.save();c.translate(195,310);c.rotate(t*(i%2?.5:-.35)+i);c.beginPath();c.arc(0,0,70+i*42,0,4.4);c.stroke();c.restore()}},back:[['type',18,'second'],['waves',5,'gold']],front:[['petals',18,'ink'],['flies',12,'gold']]},
  noise:{sky:(c,t,v)=>{c.fillStyle=v.second;beams(c,180,120,2,4.2,t,.22);c.fillStyle=v.gold;for(let y=(t*180)%80-80;y<640;y+=80){c.globalAlpha=.06;c.fillRect(0,y,360,26)}},back:[['fog',18,'#8fa8a2'],['waves',0,'gold']],front:[['static',140,'ink'],['rise',30,'second'],['fog',8,'#6f8a84']]}
};
function stage(o,key){
  const show=SHOW[key]||SHOW.gatsby,css=getComputedStyle(document.documentElement);
  const v=Object.fromEntries(['bg','ink','gold','glow','second'].map(n=>[n,css.getPropertyValue('--'+n).trim()||css.getPropertyValue('--gold').trim()]));
  const layers=['back','front'].map(side=>{
    const cv=el('canvas',side);cv.setAttribute('aria-hidden','true');side==='back'?o.prepend(cv):o.querySelector('svg').after(cv);
    const dpr=Math.min(2,devicePixelRatio||1),w=innerWidth,h=innerHeight,k=Math.max(w/360,h/640);
    cv.width=w*dpr;cv.height=h*dpr;const c=cv.getContext('2d');
    c.setTransform(dpr*k,0,0,dpr*k,dpr*(w-360*k)/2,dpr*(h-640*k)/2);
    const sets=show[side].map(([kind,n,col])=>({draw:KIND[kind][1],col:v[col]||col,list:Array.from({length:n},(_,i)=>KIND[kind][0](i))}));
    return{side,c,sets};
  });
  const frame=t=>{for(const{side,c,sets}of layers){
    c.save();c.setTransform(1,0,0,1,0,0);c.clearRect(0,0,c.canvas.width,c.canvas.height);c.restore();
    if(side==='back'){c.save();show.sky(c,t,v);c.restore()}
    for(const s of sets)for(const p of s.list){c.fillStyle=c.strokeStyle=s.col;s.draw(c,p,t)}
    c.globalAlpha=1;
  }};
  if(calm()){frame(2.2);return}
  const t0=performance.now(),tick=now=>{if(!o.isConnected)return;frame(Math.max(0,(now-t0)/1000));requestAnimationFrame(tick)};
  frame(0);requestAnimationFrame(tick);
}

let eggOff=null;
function egg(){
  if(eggOff)return eggOff();
  const key=family(),e=EGGS[key]||EGGS.gatsby,o=el('div','egg');
  o.setAttribute('role','status');
  o.innerHTML=`<svg viewBox="0 0 360 640" preserveAspectRatio="xMidYMid slice" aria-hidden="true">${e.art}</svg><p aria-label="${e.line}">${e.line.split(' ').map(w=>'<span>'+[...w].map(c=>'<b>'+c+'</b>').join('')+'</span>').join(' ')}</p>`;
  document.body.append(o);
  stage(o,key);
  const q=(sel,k,opt)=>o.querySelectorAll(sel).forEach((n,i)=>{n.style.transformOrigin=n.matches('.pc')?'0 0':'center';n.style.transformBox=n.matches('.pc')?'view-box':'fill-box';if(n.matches('.pc'))n.style.transformOrigin='0 0';n.animate(typeof k==='function'?k(i):k,typeof opt==='function'?opt(i):opt)});
  let timer;
  eggOff=()=>{clearTimeout(timer);eggOff=null;o.animate([{opacity:1},{opacity:0}],{duration:250,fill:'forwards'}).onfinish=()=>o.remove()};
  o.onclick=()=>eggOff?.();
  if(!calm()){o.animate([{opacity:0},{opacity:1}],{duration:250});e.play(q);o.querySelectorAll('p b').forEach((n,i)=>n.animate([{opacity:0,transform:'translateY(18px) rotate(12deg) scale(1.7)',filter:'blur(6px)'},{opacity:1,transform:'none',filter:'blur(0)'}],{duration:620,delay:900+i*38,easing:EASE,fill:'backwards'}));
    o.querySelector('svg').animate([{transform:'scale(1.14) translateY(14px)'},{transform:'scale(1) translateY(0)',offset:.4},{transform:'scale(1.05) translateY(-8px)'}],{duration:6500,easing:'ease-out',fill:'both'})}
  else o.querySelectorAll('.pc,.cloud').forEach(n=>n.style.opacity=.9);
  timer=setTimeout(()=>eggOff?.(),6500);
}
for(const t of[$('crest'),document.querySelector('header .fan')]){
  t.setAttribute('role','button');t.setAttribute('tabindex','0');t.setAttribute('aria-label','A surprise');
  t.onclick=egg;t.onkeydown=k=>{if(k.key==='Enter'||k.key===' '){k.preventDefault();egg()}};
}
