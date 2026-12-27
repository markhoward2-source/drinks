/* Easter eggs: tap the emblem above the title. One per theme; tap again (anywhere) to close. Original artwork and lines.
   A new theme adds one entry: {line, art (SVG on a 360x640 stage), play(q) where q(selector, keyframes, options) animates}. */
const R=(n,f)=>Array.from({length:n},(_,i)=>f(i)).join('');
/* the illustrations live in art/ (drawn ahead of time); pic() places one on the 360x640 stage */
const pic=(n,x,y,w,h,cls='',more='')=>`<image href="art/${n}.webp" x="${x}" y="${y}" width="${w}" height="${h}" class="${cls}" ${more}/>`;
const at=(x,y,body,cls='')=>`<g transform="translate(${x} ${y})"><g class="${cls}">${body}</g></g>`;
const FIGS={whale:[0,330,420,285],marlin:[-20,305,370,200],cat:[-100,330,225,150],rider:[-20,340,165,115],eye:[10,180,340,230],iris:[118,228,124,124],horn:[40,230,310,220],cloud:[-70,110,500,380],seaA:[-80,500,520,140],seaB:[-80,534,520,110],seaC:[-80,568,520,80],wave1:[-80,450,520,190],wave2:[-80,500,520,140],wave3:[-80,548,520,100],sun:[30,30,300,300],wreath:[10,150,340,330],paper:[50,190,260,240],seal:[146,378,68,68],wall:[0,448,360,60],sunset:[60,180,240,240],desert:[-20,370,400,280],poster:[-140,10,640,640],shelf:[0,486,360,130],beacon:[120,48,120,104]};
const fig=(n,cls='',more='')=>pic('fig-'+n,...FIGS[n],cls,more);
const sea=(names,cls='sea')=>names.map(n=>fig(n,cls)).join('');
const letter=(y,size,text,more='')=>`<text x="180" y="${y}" text-anchor="middle" font-family="Corm,serif" font-size="${size}" fill="#27322b" ${more}>${text}</text>`;
const fade=[{opacity:0},{opacity:1,offset:.15},{opacity:1,offset:.85},{opacity:0}];

const EGGS={
  gatsby:{line:'The green light is on.',
    art:()=>`<circle class="halo" cx="180" cy="245" r="120" fill="var(--glow)" opacity=".16"/>${document.documentElement.dataset.look==='ivory'?pic('champagne',0,150,360,270,'hero'):pic('gatsby',0,110,360,270,'hero')}${R(5,i=>`<path class="sea" d="M${-60+i%2*20} ${452+i*22}q20-8 40 0${'t40 0'.repeat(12)}" fill="none" stroke="var(--gold)" opacity="${.7-i*.11}" stroke-width="2"/>`)}${R(18,i=>`<circle class="fizz" cx="${(i*67)%340+10}" cy="660" r="${2+i%3}" fill="none" stroke="var(--gold)" stroke-width="1.5"/>`)}`,
    play:q=>{q('.halo',[{transform:'scale(.5)',opacity:0},{transform:'scale(1.3)',opacity:.24},{transform:'scale(.9)',opacity:.1}],{duration:1600,iterations:4});q('.hero',[{transform:'scale(.6)',opacity:0},{transform:'scale(1.04)',opacity:1,offset:.14},{transform:'scale(1)',offset:.22},{transform:'scale(1.06)'}],{duration:6500,easing:'ease-out',fill:'both'});
      q('.sea',[{transform:'translateX(0)'},{transform:'translateX(-40px)'}],i=>({duration:1800+i*200,iterations:5}));q('.fizz',[{transform:'translateY(0)'},{transform:'translateY(-720px)'}],i=>({duration:2200+(i%5)*300,delay:(i%8)*180,fill:'forwards'}))}},
  dracula:{line:'Do come in. We were expecting you.',
    art:()=>pic('dracula',-72,104,504,378,'keep')+R(22,i=>at(226,330,pic('fig-bat',-30,-14.4,60,21.6),'bat')),
    play:q=>{q('.keep',[{transform:'translateY(90px) scale(1.1)',opacity:0},{transform:'none',opacity:1,offset:.3},{transform:'scale(1.08)',opacity:1}],{duration:6500,easing:'ease-out',fill:'both'});
      q('.bat',i=>{const a=i*2.4,r=150+(i%5)*40;return[{transform:'scale(.1)',opacity:0},{opacity:1,offset:.15},{transform:`translate(${Math.cos(a)*r*.6-40}px,${Math.sin(a)*r*.6-60}px) scale(${.8+i%3*.4}) rotate(${i%2?14:-14}deg)`,offset:.5},{transform:`translate(${Math.cos(a+.9)*r*1.5-60}px,${Math.sin(a+.9)*r*1.3-100}px) scale(${1+i%3*.5}) rotate(${i%2?-12:12}deg)`,opacity:0}]},i=>({duration:3400,delay:700+(i%11)*190,fill:'both',easing:'ease-out'}))}},
  moby:{line:'There she blows!',
    art:()=>`<g class="whale">${fig('whale')}</g>${R(16,i=>at(122,318,`<path d="M0-${7+i%3*3}C3-3 5 0 5 3A5 5 0 01-5 3C-5 0-3-3 0-${7+i%3*3}Z" fill="#dff3fa"/>`,'spray'))}${sea(['seaA','seaB','seaC'])}`,
    play:q=>{q('.whale',[{transform:'translateY(200px) rotate(10deg)'},{transform:'translateY(-170px) rotate(-7deg)',offset:.42},{transform:'translateY(-145px) rotate(-2deg)',offset:.68},{transform:'translateY(220px) rotate(9deg)'}],{duration:3200,easing:'ease-in-out',iterations:2,fill:'both'});
      q('.sea',[{transform:'translateX(-30px)'},{transform:'translateX(30px)'},{transform:'translateX(-30px)'}],i=>({duration:2600+i*500,iterations:3,easing:'ease-in-out'}));q('.spray',i=>[{transform:'translate(0,0)',opacity:0},{opacity:1,offset:.2},{transform:`translate(${(i-8)*13}px,${-150-(i%4)*34}px)`,opacity:1,offset:.6},{transform:`translate(${(i-8)*22}px,${-40}px)`,opacity:0}],i=>({duration:1300,delay:1000+(i%6)*90,iterations:3,fill:'backwards'}))}},
  austen:{line:'You are warmly invited to stay for one more.',
    art:()=>`${fig('wreath','wreath')}<g class="letter">${fig('paper')}${letter(256,25,'Dear Mark,','font-style="italic"')}${letter(298,20,'The kettle may wait.')}${letter(324,20,'The decanter will not.')}<text x="270" y="366" text-anchor="end" font-family="Corm,serif" font-style="italic" font-size="19" fill="#27322b">Yours ardently</text></g>${fig('seal','wax')}${R(26,i=>at((i*83)%360,-20,pic('fig-petal',-9,-7.5,18,15),'petal3'))}`,
    play:q=>{q('.wreath',[{transform:'scale(.7) rotate(-50deg)',opacity:0},{transform:'scale(1) rotate(0)',opacity:1,offset:.28},{transform:'scale(1.03) rotate(14deg)',opacity:1}],{duration:6500,easing:'ease-out',fill:'both'});
      q('.letter',[{transform:'scaleY(.04)',opacity:0},{opacity:1,offset:.3},{transform:'scaleY(1)',opacity:1}],{duration:900,delay:250,easing:'cubic-bezier(.2,.9,.3,1.1)',fill:'both'});q('.wax',[{transform:'scale(2.4) rotate(-30deg)',opacity:0},{transform:'scale(1) rotate(0)',opacity:1}],{duration:420,delay:1200,fill:'both'});
      q('.petal3',i=>[{transform:'translate(0,0) rotate(0)'},{transform:`translate(${i%2?-50:50}px,700px) rotate(400deg)`}],i=>({duration:2800+(i%5)*400,delay:(i%9)*170,iterations:3,fill:'backwards'}))}},
  hemingway:{line:'The big one did not get away.',
    art:()=>`${fig('sun','rise2')}${fig('wave1','sea')}<g class="fish"><g transform="translate(180 405) scale(.84) translate(-180 -405)">${fig('marlin')}</g></g>${sea(['wave2','wave3'])}`,
    play:q=>{q('.rise2',[{transform:'translateY(150px)'},{transform:'translateY(0)'}],{duration:2600,easing:'cubic-bezier(.2,.8,.3,1)',fill:'both'});
      q('.fish',[{transform:'translate(150px,270px) rotate(46deg)'},{transform:'translate(20px,-100px) rotate(6deg)',offset:.45},{transform:'translate(-30px,-108px) rotate(-8deg)',offset:.55},{transform:'translate(-200px,270px) rotate(-52deg)'}],{duration:2900,delay:300,iterations:2,easing:'linear',fill:'both'});
      q('.sea',[{transform:'translateX(-36px)'},{transform:'translateX(30px)'},{transform:'translateX(-36px)'}],i=>({duration:2400+i*450,iterations:3,easing:'ease-in-out'}))}},
  bond:{line:'Royal flush. The house is buying.',
    art:()=>['10','J','Q','K','A'].map(c=>at(180,490,pic('fig-card'+c,-41,-190,82,138),'pc')).join('')+R(20,i=>at((i*71)%340+10,-30,pic('fig-chip'+(i%2?'Red':'Gold'),-18,-18,36,36),'chip')),
    play:q=>{q('.pc',i=>[{transform:'rotate(0) translateY(320px)'},{transform:'rotate(0) translateY(0)',offset:.45},{transform:`rotate(${(i-2)*19}deg) translateY(0)`}],{duration:1100,delay:300,easing:'cubic-bezier(.3,.8,.3,1)',fill:'both'});q('.chip',[{transform:'translateY(0) rotate(0)'},{transform:'translateY(700px) rotate(420deg)'}],i=>({duration:1500+(i%4)*220,delay:1100+(i%9)*140,easing:'ease-in',iterations:3,fill:'backwards'}))}},
  murakami:{line:'Excuse me. Have you seen a cat?',
    art:()=>`${at(96,150,pic('fig-moonGold',-48,-48,96,96),'moon1')}${at(262,196,pic('fig-moonGreen',-27,-27,54,54),'moon3')}${fig('wall')}<g class="cat">${fig('cat')}</g>${R(8,i=>`<text class="note" x="${48+i*36}" y="330" font-size="${20+i%3*6}" fill="var(--gold)">${i%2?'♪':'♫'}</text>`)}`,
    play:q=>{q('.cat',[{transform:'translateX(-60px)'},{transform:'translateX(168px)',offset:.38},{transform:'translateX(168px)',offset:.66},{transform:'translateX(470px)'}],{duration:6000,fill:'both'});
      q('.moon1',[{transform:'translateY(60px)',opacity:0},{transform:'none',opacity:1}],{duration:1600,easing:'ease-out',fill:'both'});q('.moon3',[{transform:'translateY(-40px)',opacity:0},{transform:'none',opacity:1}],{duration:2200,fill:'both'});q('.note',[{transform:'translateY(40px)',opacity:0},{opacity:1,offset:.3},{transform:'translateY(-150px)',opacity:0}],i=>({duration:1800,delay:2000+i*210,iterations:2,fill:'both'}))}},
  meridian:{line:'Night comes fast out here.',
    art:()=>`<rect class="sky" width="360" height="640" fill="#8c2812"/>${fig('sunset','sun2')}${R(5,i=>at(180,200,pic('fig-vulture',-22,-6.6,44,13.2),'bird'))}${fig('desert')}<g class="rider">${fig('rider')}</g>`,
    play:q=>{q('.sun2',[{transform:'translateY(-80px)'},{transform:'translateY(190px)'}],{duration:6300,easing:'ease-in',fill:'both'});q('.sky',[{opacity:1},{opacity:1,offset:.45},{opacity:.12}],{duration:6300,fill:'both'});
      q('.rider',[{transform:'translateX(-20px)'},{transform:'translateX(240px)'}],{duration:6500,fill:'both'});q('.rider image',[{transform:'translateY(0)'},{transform:'translateY(-4px)'},{transform:'translateY(0)'}],{duration:420,iterations:15});q('.bird',i=>R2(i),i=>({duration:5600+i*200,fill:'both'}))}},
  orwell:{line:'Your choice of drink has been noted.',
    art:()=>`${fig('poster','wheel2')}<circle cx="180" cy="290" r="168" fill="#e9e7e0" stroke="#151515" stroke-width="9"/><rect class="beam" x="0" y="0" width="360" height="6" fill="#a8131a" opacity="0"/><g class="bigeye">${fig('eye')}<g class="iris">${fig('iris')}</g></g>`,
    play:q=>{q('.wheel2',[{transform:'rotate(0)'},{transform:'rotate(40deg)'}],{duration:6500,fill:'both'});q('.bigeye',[{transform:'scaleY(.02)'},{transform:'scaleY(1)',offset:.15},{transform:'scaleY(1)',offset:.8},{transform:'scaleY(.04)',offset:.87},{transform:'scaleY(1)',offset:.93},{transform:'scaleY(.02)'}],{duration:3300,iterations:2,fill:'both'});
      q('.iris',[{transform:'translateX(0)'},{transform:'translateX(-46px)',offset:.25},{transform:'translateX(-46px)',offset:.45},{transform:'translateX(46px)',offset:.65},{transform:'translateX(0)'}],{duration:3300,iterations:2});q('.beam',[{transform:'translateY(-90px)',opacity:.6},{transform:'translateY(640px)',opacity:.6}],{duration:1400,delay:600,iterations:4})}},
  lot49:{line:'You have mail. There is no sender.',
    art:()=>R(16,i=>at((i*97)%320+20,-40,pic('fig-envelope',-26,-19.5,52,40.6),'mail'))+pic('lot49',8,152,344,258,'horn'),
    play:q=>{q('.horn',[{transform:'scale(.3) rotate(-160deg)',opacity:0},{transform:'scale(1.06) rotate(8deg)',opacity:1,offset:.18},{transform:'scale(1) rotate(0)',offset:.28},{transform:'scale(1.03) rotate(-7deg)',offset:.5},{transform:'scale(.99) rotate(6deg)',offset:.75},{transform:'scale(1) rotate(0)'}],{duration:6500,easing:'ease-in-out',fill:'both'});
      q('.mail',i=>[{transform:'translate(0,0) rotate(0)'},{transform:`translate(${i%2?-60:60}px,740px) rotate(${i%2?-260:300}deg)`}],i=>({duration:3000+(i%5)*350,delay:(i%9)*230,iterations:2,fill:'backwards'}))}},
  noise:{line:'This is not a drill. Stay in and have one.',
    art:()=>`<g class="siren">${fig('beacon')}</g><g class="cloud">${fig('cloud')}</g>${R(46,i=>`<rect class="bit" x="${(i*53)%356}" y="${(i*131)%470}" width="${4+i%3*4}" height="3" fill="${i%3?'var(--gold)':'var(--second)'}"/>`)}${fig('shelf','stock')}`,
    play:q=>{q('.cloud',[{transform:'translateX(-480px) scale(.8)'},{transform:'translateX(0) scale(1)',offset:.45},{transform:'translateX(20px) scale(1.06)',offset:.7},{transform:'translateX(470px) scale(1.1)'}],{duration:6400,easing:'ease-in-out',fill:'both'});q('.siren',[{opacity:1},{opacity:.35},{opacity:1}],{duration:600,iterations:11});q('.stock',[{transform:'translateY(150px)'},{transform:'translateY(0)'}],{duration:900,easing:'cubic-bezier(.2,.9,.3,1.1)',fill:'both'});q('.bit',[{opacity:0},{opacity:.9},{opacity:0}],i=>({duration:260+(i%5)*90,delay:(i%11)*60,iterations:18,fill:'both'}))}}
};
/* birds wheel about the setting sun */
function R2(i){const r=50+i*22,s=i%2?1:-1;return Array.from({length:9},(_,k)=>{const a=s*k/8*Math.PI*2+i*1.7;return{transform:`translate(${Math.cos(a)*r*1.5}px,${Math.sin(a)*r*.5+i*12}px) scale(${.6+i*.14})`}})}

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
const IMG={};
const egArt=n=>IMG[n]||(IMG[n]=Object.assign(new Image(),{src:'art/'+n+'.webp'}));
/* draw a painted piece centred on x,y, once it has loaded */
const egStamp=(c,n,x,y,w,h,rot=0,flip=1)=>{const i=egArt(n);if(!i.complete||!i.naturalWidth)return;c.save();c.translate(x,y);c.rotate(rot);c.scale(flip,1);c.drawImage(i,-w/2,-h/2,w,h);c.restore()};
const SHOW={
  gatsby:{sky:(c,t,v)=>{c.fillStyle=v.gold;beams(c,180,250,18,.12,t,.07);c.fillStyle='#4ee08f';beams(c,180,250,5,-.5,t,.08)},back:[['stars',70,'ink'],['fire',98,'gold'],['fire',56,'#4ee08f']],front:[['bubbles',26,'gold'],['flies',14,'#4ee08f']]},
  dracula:{sky:(c,t,v)=>{c.strokeStyle=v.ink;bolt(c,t,.5,80);bolt(c,t,2.9,290);c.fillStyle=v.ink;flash(c,t,[.5,2.9])},back:[['stars',40,'ink']],front:[['fog',14,'gold'],['rise',24,'#ff3348']]},
  moby:{sky:(c,t,v)=>{c.strokeStyle=c.fillStyle='#cfeaf5';bolt(c,t,.35,290);bolt(c,t,2.4,60);flash(c,t,[.35,2.4])},back:[['rain',90,'#8fb8c8']],front:[['rain',45,'#bfe3ee'],['splash',80,'#dff3fa'],['fog',10,'#bfe3ee']]},
  austen:{sky:(c,t,v)=>{c.fillStyle=v.gold;beams(c,180,300,14,.09,t,.08)},back:[['petals',46,'second'],['flies',16,'gold']],front:[['petals',26,'second']]},
  hemingway:{sky:(c,t,v)=>{c.fillStyle='#e8913c';beams(c,260,180,16,.14,t,.11);c.strokeStyle=v.ink;c.lineWidth=2;c.globalAlpha=.8;for(let i=0;i<4;i++){const x=(t*(40+i*14)+i*120)%460-50,y=90+i*34+Math.sin(t*2+i)*10,f=Math.sin(t*9+i*2)*5;c.beginPath();c.moveTo(x-13,y-f);c.quadraticCurveTo(x-6,y-6,x,y);c.quadraticCurveTo(x+6,y-6,x+13,y-f);c.stroke()}},back:[],front:[['splash',130,'#bfe0e6'],['flies',10,'gold']]},
  bond:{sky:(c,t,v)=>{c.fillStyle='#fff';for(const[x,s]of[[20,0],[340,2]]){c.save();c.translate(x,-30);c.rotate((x<180?-1:1)*(.45+Math.sin(t*1.3+s)*.35));c.globalAlpha=.07;c.beginPath();c.moveTo(0,0);c.lineTo(-90,760);c.lineTo(90,760);c.fill();c.restore()}
    egStamp(c,'fig-wheel',180,190,230,230,Math.max(0,5-t)**2*.35);const a=t*7*Math.max(.15,1-t/5);c.fillStyle='#fff';c.shadowColor='#fff';c.shadowBlur=8;c.beginPath();c.arc(180+Math.cos(a)*78,190+Math.sin(a)*78,5.5,0,TAU);c.fill()},back:[['stars',40,'gold']],front:[['fire',84,'gold'],['flies',12,'ink']]},
  murakami:{sky:(c,t,v)=>{c.strokeStyle=v.gold;for(let i=0;i<4;i++){const k=(t*.45+i/4)%1;c.globalAlpha=(1-k)*.5;c.lineWidth=1.5;c.beginPath();c.ellipse(180,500,10+k*190,3+k*40,0,0,TAU);c.stroke()}
    for(let i=0;i<9;i++){const d=i%2?1:-1,x=(i*47+t*26*d+720)%440-40,y=60+((i*83+t*90)%360);egStamp(c,'fig-fish',x,y,44,28,Math.sin(t*4+i)*.25,d)}},back:[['stars',80,'ink'],['shoot',6,'ink']],front:[['flies',22,'gold'],['rain',30,'#8fb6e8']]},
  meridian:{sky:()=>{},back:[],front:[['rise',90,'#ffb04a'],['fog',16,'#d96a30'],['shoot',5,'#ffe3b0']]},
  orwell:{sky:(c,t,v)=>{c.fillStyle=v.gold;for(const[x,s]of[[0,0],[360,2.2]]){c.save();c.translate(x,640);c.rotate((x?-1:1)*(.55+Math.sin(t*1.6+s)*.45));c.globalAlpha=.13;c.beginPath();c.moveTo(0,0);c.lineTo(-55,-800);c.lineTo(55,-800);c.fill();c.restore()}
    c.globalAlpha=1;for(const[x,y,r,d]of[[58,82,22,.5],[298,104,28,.9],[180,60,17,1.3],[52,512,26,1.7],[308,488,20,2.1],[190,548,24,2.5]]){const o=Math.min(1,Math.max(0,(t-d)*5))*(Math.sin(t*2.3+d*9)>.96?.1:1);if(!o)continue;c.save();c.translate(x,y);c.scale(1,o);egStamp(c,'fig-spy',0,0,r*2.4,r*1.55);c.restore()}},back:[['type',26,'gold']],front:[['static',70,'ink']]},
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
  if(calm()){const still=()=>frame(show.still||2.2);still();setTimeout(still,400);return}
  const t0=performance.now(),tick=now=>{if(!o.isConnected)return;frame(Math.max(0,(now-t0)/1000));requestAnimationFrame(tick)};
  frame(0);requestAnimationFrame(tick);
}

let eggOff=null;
function egg(){
  if(eggOff)return eggOff();
  const key=family(),e=EGGS[key]||EGGS.gatsby,o=el('div','egg');
  o.setAttribute('role','status');
  o.innerHTML=`<svg viewBox="0 0 360 640" preserveAspectRatio="xMidYMid slice" aria-hidden="true">${e.art()}</svg><p aria-label="${e.line}">${e.line.split(' ').map(w=>'<span>'+[...w].map(c=>'<b>'+c+'</b>').join('')+'</span>').join(' ')}</p>`;
  document.body.append(o);
  stage(o,key);
  const q=(sel,k,opt)=>o.querySelectorAll(sel).forEach((n,i)=>{n.style.transformOrigin=n.matches('.pc')?'0 0':'center';n.style.transformBox=n.matches('.pc')?'view-box':'fill-box';if(n.matches('.pc'))n.style.transformOrigin='0 0';n.animate(typeof k==='function'?k(i):k,typeof opt==='function'?opt(i):opt)});
  let timer;
  eggOff=()=>{clearTimeout(timer);eggOff=null;o.classList.add('closing');o.animate([{opacity:1},{opacity:0}],{duration:250,fill:'forwards'}).onfinish=()=>o.remove()};
  o.onclick=()=>eggOff?.();
  if(!calm()){o.animate([{opacity:0},{opacity:1}],{duration:250});e.play(q);o.querySelectorAll('p b').forEach((n,i)=>n.animate([{opacity:0,transform:'translateY(18px) rotate(12deg) scale(1.7)',filter:'blur(6px)'},{opacity:1,transform:'none',filter:'blur(0)'}],{duration:620,delay:900+i*38,easing:EASE,fill:'backwards'}));
    o.querySelector('svg').animate([{transform:'scale(1.14) translateY(14px)'},{transform:'scale(1) translateY(0)',offset:.4},{transform:'scale(1.05) translateY(-8px)'}],{duration:6500,easing:'ease-out',fill:'both'})}
  else o.querySelectorAll('.pc,.cloud').forEach(n=>n.style.opacity=.9);
  /* a game waits behind each scene: the egg stays up long enough to choose it */
  if(typeof ARCADE!=='undefined'&&ARCADE.has(key)){
    o.classList.add('playable');const b=el('button','eggplay','Play');b.type='button';
    b.onclick=k=>{k.stopPropagation();SND.wake();eggOff?.();ARCADE.open(key)};o.append(b);
  }
  timer=setTimeout(()=>eggOff?.(),o.classList.contains('playable')?20000:6500);
}
for(const t of[$('crest'),document.querySelector('header .fan')]){
  t.setAttribute('role','button');t.setAttribute('tabindex','0');t.setAttribute('aria-label','A surprise');
  t.onclick=egg;t.onkeydown=k=>{if(k.key==='Enter'||k.key===' '){k.preventDefault();egg()}};
}
