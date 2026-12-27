/* The pour: one engine, drawn frame by frame. Each theme supplies a room, a vessel and a bottle.
   The liquid is always the drink's own colour. Uses the drawing helpers in scenes.js. */
const PW=320,PH=270,BARTOP=232;
/* vessel: half widths from rim to base of the bowl, [y, half]; fill is the level the drink settles at */
const VESSEL={
  coupe:{pts:[[132,58],[146,55],[160,42],[170,22],[174,4]],fill:142,stem:1,metal:0},
  goblet:{pts:[[112,40],[134,42],[156,34],[170,20],[176,6]],fill:124,stem:1,metal:'#b9bcc4'},
  tankard:{pts:[[118,36],[160,38],[200,40],[226,40]],fill:132,handle:1,metal:'#8e949a'},
  punch:{pts:[[160,48],[182,46],[198,34],[206,16]],fill:170,handle:1,foot:1},
  rocks:{pts:[[150,44],[190,40],[222,37]],fill:172,ice:2,mint:1},
  martini:{pts:[[126,60],[150,35],[174,4]],fill:136,stem:1,olive:1},
  highball:{pts:[[112,32],[170,30],[224,28]],fill:128,ice:4},
  tin:{pts:[[154,38],[190,37],[226,36]],fill:166,handle:1,metal:'#8d8a80'},
  tumbler:{pts:[[142,38],[190,34],[226,31]],fill:162,ruled:1},
  pilsner:{pts:[[108,36],[140,31],[180,23],[212,17]],fill:122,foot:1},
  cup:{pts:[[136,38],[180,33],[226,28]],fill:154,ribs:1}
};
function halfAt(v,y){const p=v.pts;if(y<=p[0][0])return p[0][1];for(let i=1;i<p.length;i++)if(y<=p[i][0]){const[a,b]=p[i-1],[c,d]=p[i];return b+(d-b)*(y-a)/(c-a)}return p[p.length-1][1]}
function bowlPath(c,v,cx,inset=0){const p=v.pts;c.beginPath();c.moveTo(cx-p[0][1]+inset,p[0][0]);for(const[y,h]of p)c.lineTo(cx-h+inset,y-(y===p[p.length-1][0]?inset:0));for(let i=p.length-1;i>=0;i--){const[y,h]=p[i];c.lineTo(cx+h-inset,y-(i===p.length-1?inset:0))}c.closePath()}

/* bottles, drawn with the mouth at 0,0 and the body hanging below it */
function bottleShape(c,kind,o){
  const glass=(a,b)=>hgrad(c,-28,28,a,b,a);
  if(kind==='shaker'){const s=hgrad(c,-24,24,'#6c747c','#f4f7f9','#aab2ba','#e6eaee','#545c64');c.fillStyle=s;c.beginPath();c.roundRect(-9,0,18,14,3);c.fill();poly(c,s,[[-13,13],[13,13],[24,36],[-24,36]]);poly(c,s,[[-24,36],[24,36],[18,112],[-18,112]]);line(c,'rgba(0,0,0,.35)',1.5,-24,36,24,36);line(c,'rgba(255,255,255,.8)',3,-12,44,-8,102);return}
  const body=()=>{c.beginPath();
    if(kind==='decanter'){c.moveTo(-7,0);c.lineTo(7,0);c.lineTo(7,34);c.quadraticCurveTo(34,52,32,86);c.quadraticCurveTo(30,112,0,112);c.quadraticCurveTo(-30,112,-32,86);c.quadraticCurveTo(-34,52,-7,34)}
    else if(kind==='jug'){c.moveTo(-8,0);c.lineTo(8,0);c.lineTo(9,18);c.quadraticCurveTo(30,30,28,56);c.lineTo(26,108);c.quadraticCurveTo(0,116,-26,108);c.lineTo(-28,56);c.quadraticCurveTo(-30,30,-9,18)}
    else if(kind==='canteen'){c.moveTo(-7,0);c.lineTo(7,0);c.lineTo(8,20);c.bezierCurveTo(48,28,48,104,0,106);c.bezierCurveTo(-48,104,-48,28,-8,20)}
    else{c.moveTo(-6,0);c.lineTo(6,0);c.lineTo(7,34);c.quadraticCurveTo(22,46,22,62);c.lineTo(22,126);c.quadraticCurveTo(22,132,16,132);c.lineTo(-16,132);c.quadraticCurveTo(-22,132,-22,126);c.lineTo(-22,62);c.quadraticCurveTo(-22,46,-7,34)}
    c.closePath()};
  body();c.fillStyle=glass(o.dark,o.light);c.fill();c.save();c.clip();
  if(o.facet)for(let i=-30;i<34;i+=10){line(c,'rgba(255,255,255,.45)',1,i,40,i+16,114);line(c,'rgba(255,255,255,.3)',1,i+16,40,i,114)}
  if(kind==='canteen'){c.strokeStyle='rgba(60,30,10,.6)';c.lineWidth=2;for(const r of[14,26]){c.beginPath();c.arc(0,66,r,0,TAU);c.stroke()}}
  if(o.label){c.fillStyle=o.label;c.fillRect(-30,68,60,34);line(c,o.ink,1.2,-30,72,30,72);line(c,o.ink,1.2,-30,98,30,98);
    if(o.bars)for(let i=-16,k=0;i<18;i+=3+k%3,k++){c.fillStyle=o.ink;c.fillRect(i,78,1+k%2,15)}
    else if(o.word){c.fillStyle=o.ink;c.font='700 9px Oswald,Georgia,serif';c.textAlign='center';c.fillText(o.word,0,89)}
    else{poly(c,o.ink,[[0,76],[8,85],[0,94],[-8,85]])}}
  line(c,'rgba(255,255,255,.5)',3.5,-14,54,-14,118);c.restore();
  body();c.strokeStyle='rgba(255,255,255,.28)';c.lineWidth=1;c.stroke();
  c.fillStyle=o.cap;c.fillRect(-8.5,-3,17,8);
}

/* rooms. Each draws the whole background for time t */
const ROOM={
  gatsby(c,t,ivory){
    c.fillStyle=ivory?vgrad(c,0,PH,'#f6eedb','#e6d5ac'):vgrad(c,0,PH,'#04120f','#0c2a24');c.fillRect(0,0,PW,PH);
    c.save();c.translate(160,BARTOP);for(let i=0;i<25;i++){const a=-Math.PI+i*Math.PI/24;line(c,ivory?'rgba(150,115,40,.35)':'rgba(214,177,92,.28)',i%2?1:2.5,Math.cos(a)*58,Math.sin(a)*58,Math.cos(a)*330,Math.sin(a)*330)}
    for(const r of[58,66,150]){c.strokeStyle='rgba(214,177,92,.55)';c.lineWidth=1.2;c.beginPath();c.arc(0,0,r,Math.PI,TAU);c.stroke()}c.restore();
    halo(c,278,46,30+Math.sin(t*2.4)*5,'80,255,160',.8);disc(c,278,46,3,'#d9ffe8');
    for(let i=0;i<22;i++){const k=sfrac(sr(i,1)+t*(.05+sr(i,2)*.05)),x=sr(i,3)*PW,y=BARTOP-k*BARTOP;twinkle(c,t,1,1,'#fff');disc(c,x+Math.sin(t+i)*5,y,1+sr(i,4)*1.6,`rgba(240,205,120,${Math.sin(k*Math.PI)*.8})`)}
    c.fillStyle=vgrad(c,BARTOP,PH,'#1b1d22','#05060a');c.fillRect(0,BARTOP,PW,PH-BARTOP);line(c,'#d6b15c',2.5,0,BARTOP,PW,BARTOP);line(c,'rgba(214,177,92,.5)',1,0,BARTOP+6,PW,BARTOP+6);
  },
  dracula(c,t){
    c.fillStyle='#0b0710';c.fillRect(0,0,PW,PH);
    for(let r=0;r<9;r++)for(let i=-1;i<7;i++){c.fillStyle=`rgba(120,100,130,${.07+sr(r*9+i,1)*.09})`;c.fillRect(i*58+(r%2)*29,r*28,55,25)}
    const bolt=Math.max(0,1-Math.abs(t-2.5)*7)+Math.max(0,1-Math.abs(t-6.3)*7);
    c.save();c.beginPath();c.moveTo(28,190);c.lineTo(28,70);c.quadraticCurveTo(34,26,70,14);c.quadraticCurveTo(106,26,112,70);c.lineTo(112,190);c.closePath();c.clip();
    c.fillStyle=vgrad(c,0,190,'#1a1540','#4b2a63');c.fillRect(0,0,140,200);halo(c,84,58,44,'255,236,200',.45);disc(c,84,58,16,'#f4e4c4');
    for(let i=0;i<4;i++)liveBat(c,30+sfrac(t*.11+i*.27)*100,48+i*22+Math.sin(t*3+i)*9,.45,Math.sin(t*13+i*2),0);
    poly(c,'#0a0712',[[20,190],[28,150],[42,162],[52,122],[58,140],[68,108],[76,146],[92,132],[100,168],[120,156],[120,190]]);c.fillStyle=`rgba(220,215,255,${bolt*.7})`;c.fillRect(0,0,140,200);c.restore();
    c.strokeStyle='#5a4a63';c.lineWidth=7;c.beginPath();c.moveTo(28,190);c.lineTo(28,70);c.quadraticCurveTo(34,26,70,14);c.quadraticCurveTo(106,26,112,70);c.lineTo(112,190);c.stroke();line(c,'#5a4a63',3,70,16,70,190);
    halo(c,266,150,110,'255,150,50',.22+Math.sin(t*9)*.03);candleFlame(c,272,152,1.5,t);c.fillStyle=hgrad(c,262,282,'#c9b68a','#fff3d4','#a8956a');c.fillRect(263,160,18,BARTOP-162);for(const[x,h]of[[265,26],[276,15]]){c.fillRect(x-2,160,4,h);disc(c,x,160+h,2.5,'#f4e7c4')}
    c.fillStyle=vgrad(c,BARTOP,PH,'#3a1118','#12060a');c.fillRect(0,BARTOP,PW,PH-BARTOP);line(c,'#8a2233',2,0,BARTOP,PW,BARTOP);bolt&&(c.fillStyle=`rgba(200,200,255,${bolt*.22})`,c.fillRect(0,0,PW,PH));
  },
  moby(c,t){
    const roll=Math.sin(t*1.5)*.05;c.fillStyle='#3a2616';c.fillRect(0,0,PW,PH);
    for(let x=0;x<PW;x+=40){c.fillStyle=hgrad(c,x,x+40,'#4a301a','#62421f','#3d2715');c.fillRect(x,0,38,BARTOP)}
    c.save();c.beginPath();c.arc(76,86,52,0,TAU);c.clip();c.translate(76,86);c.rotate(roll*2.4);c.fillStyle=vgrad(c,-60,60,'#9fc0cf','#dbe4d8');c.fillRect(-80,-80,160,160);
    for(let k=0;k<3;k++){const y0=6+k*15;c.fillStyle=['#4d8196','#2f6178','#1b4257'][k];c.beginPath();c.moveTo(-80,80);for(let x=-80;x<=80;x+=6)c.lineTo(x,y0+Math.sin(x*.09+t*(2+k)+k*2)*(3+k*2));c.lineTo(80,80);c.fill()}
    poly(c,'#1b2a33',[[-30,10],[-6,10],[-10,16],[-27,16]]);poly(c,'#f4ecd8',[[-18,-18],[-18,8],[-4,8]]);c.restore();
    c.strokeStyle=hgrad(c,20,132,'#8a6a2a','#f1d68a','#7a5a1e');c.lineWidth=10;c.beginPath();c.arc(76,86,55,0,TAU);c.stroke();for(let i=0;i<8;i++)disc(c,76+Math.cos(i*TAU/8)*55,86+Math.sin(i*TAU/8)*55,2.4,'#4a3410');
    const sw=Math.sin(t*1.5+.6)*.22;c.save();c.translate(262,0);c.rotate(sw);line(c,'#1a120a',1.5,0,0,0,52);halo(c,0,70,92,'255,180,80',.34+Math.sin(t*11)*.025);c.fillStyle='#ffd27a';c.fillRect(-11,58,22,26);c.strokeStyle='#2a1c0c';c.lineWidth=3;c.strokeRect(-11,58,22,26);line(c,'#2a1c0c',2,0,58,0,84);poly(c,'#2a1c0c',[[-15,59],[15,59],[0,48]]);c.fillRect(-13,83,26,4);c.restore();
    c.fillStyle=vgrad(c,BARTOP,PH,'#7a5128','#2e1c0c');c.fillRect(0,BARTOP,PW,PH-BARTOP);line(c,'#b98a4a',2,0,BARTOP,PW,BARTOP);
  },
  austen(c,t){
    c.fillStyle='#e9e0c9';c.fillRect(0,0,PW,PH);for(let x=6;x<PW;x+=32){c.fillStyle='rgba(125,150,130,.16)';c.fillRect(x,0,13,BARTOP);for(let y=18;y<BARTOP;y+=34)for(let k=0;k<4;k++)disc(c,x+22+Math.cos(k*TAU/4)*3.4,y+Math.sin(k*TAU/4)*3.4,2.2,'rgba(178,100,110,.3)')}
    c.fillStyle=vgrad(c,20,176,'#bfdcee','#f7eed2');c.beginPath();c.roundRect(218,26,82,150,[41,41,2,2]);c.fill();c.fillStyle='rgba(110,140,90,.55)';c.beginPath();c.arc(236,176,28,Math.PI,TAU);c.arc(282,176,34,Math.PI,TAU);c.fill();
    c.strokeStyle='#fffaf0';c.lineWidth=5;c.beginPath();c.roundRect(218,26,82,150,[41,41,2,2]);c.stroke();line(c,'#fffaf0',3,259,28,259,176);line(c,'#fffaf0',3,218,100,300,100);
    for(const[x,s]of[[206,1],[312,-1]]){const sw=Math.sin(t*1.1+s)*5;poly(c,'#b2646e',[[x-s*6,14],[x+s*20,14],[x+s*(9+sw*.3),110],[x+s*(22+sw),188],[x-s*6,188]])}
    c.save();c.globalAlpha=.2;poly(c,'#fff4c0',[[222,40],[296,40],[190,PH],[60,PH]]);c.restore();
    c.fillStyle=vgrad(c,BARTOP,PH,'#fbf6ea','#d9ccb0');c.fillRect(0,BARTOP,PW,PH-BARTOP);for(let x=8;x<PW;x+=20)disc(c,x,BARTOP+4,10,'#fffdf6');
    for(let i=0;i<11;i++){const k=sfrac(sr(i,1)+t*(.09+sr(i,2)*.05)),x=sr(i,3)*PW+Math.sin(t*1.4+i)*18,y=-10+k*(PH-20);c.save();c.translate(x,y);c.rotate(t*1.3+i);c.scale(1,.4+Math.abs(Math.sin(t*2+i))*.6);c.fillStyle=i%2?'#d88a96':'#eab6bd';c.beginPath();c.ellipse(0,0,6,4,0,0,TAU);c.fill();c.restore()}
  },
  hemingway(c,t){
    c.fillStyle=vgrad(c,0,PH,'#f0c681','#d98a52');c.fillRect(0,0,PW,PH);
    c.fillStyle=vgrad(c,18,170,'#f7d79a','#f39a5a');c.fillRect(22,22,104,150);disc(c,74,104,26,'#ffe9ad');c.fillStyle='#3f7f80';c.fillRect(22,122,104,50);for(let i=0;i<9;i++){c.fillStyle='rgba(255,230,170,.7)';c.fillRect(56+Math.sin(t*2+i)*10+sr(i,1)*20,126+i*5,14-i,2)}
    for(const x of[2,126]){c.fillStyle='#2f6a5c';c.fillRect(x,16,22,162);for(let y=24;y<172;y+=11)line(c,'#1f4a40',3,x+3,y+5,x+19,y)}
    c.fillStyle='#8a5a30';c.fillRect(0,12,150,7);
    c.save();c.globalAlpha=.11;for(let i=0;i<7;i++)poly(c,'#fff2c8',[[150,20+i*30],[PW,70+i*30],[PW,84+i*30],[150,34+i*30]]);c.restore();
    c.save();c.translate(252,26);line(c,'#4a2a14',3,0,-30,0,0);const a=t*5;for(let i=0;i<4;i++){const an=a+i*TAU/4;c.save();c.scale(1,.3);c.rotate(an);c.fillStyle='#6a4020';c.beginPath();c.ellipse(34,0,30,9,0,0,TAU);c.fill();c.restore()}disc(c,0,0,7,'#c99a4a');c.restore();
    c.fillStyle=vgrad(c,BARTOP,PH,'#8a4f26','#3c1f0c');c.fillRect(0,BARTOP,PW,PH-BARTOP);line(c,'#c98a4a',3,0,BARTOP,PW,BARTOP);for(let i=0;i<6;i++)line(c,'rgba(0,0,0,.18)',1,0,BARTOP+8+i*6,PW,BARTOP+10+i*6);
  },
  bond(c,t){
    c.fillStyle=vgrad(c,0,PH,'#07080d','#161c2a');c.fillRect(0,0,PW,PH);
    for(let i=0;i<34;i++){const x=sr(i,1)*PW+Math.sin(t*.4+i)*8,y=sr(i,2)*190,r=5+sr(i,3)*17;const col=['255,200,110','120,190,255','255,120,110'][i%3];halo(c,x,y,r,col,.2+.13*Math.sin(t*1.5+i*2))}
    for(const[x,d]of[[40,0],[284,2]]){const sw=Math.sin(t+d)*16;c.save();c.globalAlpha=.1;poly(c,'#fff0c8',[[x,-10],[160+sw-50,BARTOP],[160+sw+50,BARTOP]]);c.restore()}
    c.fillStyle=vgrad(c,BARTOP,PH,'#146044','#05261a');c.fillRect(0,BARTOP,PW,PH-BARTOP);line(c,'#c9a04c',3,0,BARTOP,PW,BARTOP);
    for(const[x,col,n]of[[36,'#b3202f',7],[68,'#c9a04c',4],[272,'#1d6a86',5]])for(let i=0;i<n;i++)chip(c,x,BARTOP+4-i*5,col);
    playingCard(c,306,208,.22,1,'A','♠');
  },
  murakami(c,t){
    c.fillStyle=vgrad(c,0,PH,'#0b1030','#28356a');c.fillRect(0,0,PW,PH);twinkle(c,t,50,120,'#eef1ff');
    liveMoon(c,64,58,26,['#fff6cc','240,199,94'],'#d9a93e');liveMoon(c,252,86,13,['#e8fbe9','159,214,168'],'#6aa878');
    for(let i=0;i<10;i++){const x=i*34-6,h=30+sr(i,5)*56;c.fillStyle='#0c1234';c.fillRect(x,190-h,31,h+20);for(let k=0;k<h/10-1;k++)for(let j=0;j<3;j++)if(sr(i*30+k*3+j,7)<.3){c.fillStyle='rgba(255,208,130,.75)';c.fillRect(x+4+j*9,190-h+5+k*10,4,5)}}
    for(let i=0;i<34;i++){const y=sfrac(sr(i,1)+t*(.8+sr(i,2)*.4))*210-10,x=sr(i,3)*PW;line(c,'rgba(180,205,255,.3)',1,x,y,x-2,y+11)}
    line(c,'#8b98c8',5,0,8,PW,8);line(c,'#8b98c8',4,212,8,212,192);c.fillStyle='#19224a';c.fillRect(0,192,PW,40);
    c.save();c.translate(268,208);c.scale(1,.42);disc(c,0,0,40,'#0a0a10');for(const r of[34,28,22]){c.strokeStyle='rgba(255,255,255,.14)';c.lineWidth=1;c.beginPath();c.arc(0,0,r,0,TAU);c.stroke()}c.rotate(t*3.5);disc(c,0,0,13,'#c65a5a');c.fillStyle='#f3e3c0';c.fillRect(-9,-2,18,4);c.restore();line(c,'#d8dcea',2.5,310,190,282,206);
    nightCatSit(c,52,BARTOP,t);
    c.fillStyle=vgrad(c,BARTOP,PH,'#6a4632','#2a1a12');c.fillRect(0,BARTOP,PW,PH-BARTOP);line(c,'#b98a62',2,0,BARTOP,PW,BARTOP);
  },
  meridian(c,t){
    c.fillStyle=vgrad(c,0,BARTOP,'#2a0d18','#8a2118','#e2632a','#f4b256');c.fillRect(0,0,PW,PH);twinkle(c,t,24,50,'#ffdcb0');
    const sy=108+sease(t/4)*30;halo(c,82,sy,120,'255,120,50',.5);disc(c,82,sy,40,'#ff5a2a');for(let i=0;i<6;i++){c.fillStyle='rgba(226,99,42,.85)';c.fillRect(38,sy+8+i*7+Math.sin(t*3+i)*1.2,88,1+i*.6)}
    poly(c,'#6a1f1a',[[0,182],[24,150],[58,148],[74,170],[108,182],[190,178],[214,138],[262,136],[280,166],[PW,172],[PW,BARTOP],[0,BARTOP]]);
    poly(c,'#3a0f10',[[0,206],[60,188],[150,204],[240,186],[PW,200],[PW,BARTOP],[0,BARTOP]]);
    for(const[x,h]of[[288,62],[36,36]]){line(c,'#1c0708',8,x,206,x,206-h);line(c,'#1c0708',5,x,206-h*.5,x-13,206-h*.55);line(c,'#1c0708',5,x-13,206-h*.55,x-13,206-h*.8);line(c,'#1c0708',5,x,206-h*.38,x+12,206-h*.44);line(c,'#1c0708',5,x+12,206-h*.44,x+12,206-h*.66)}
    for(let i=0;i<2;i++){const a=t*.6+i*3,x=218+Math.cos(a)*38,y=62+Math.sin(a)*13,f=Math.sin(t*3+i)*3;line(c,'#24090a',2,x-9,y-f,x,y);line(c,'#24090a',2,x,y,x+9,y-f)}
    c.fillStyle=vgrad(c,BARTOP,PH,'#7a4a24','#2a1508');c.fillRect(0,BARTOP,PW,PH-BARTOP);line(c,'#d8944a',2,0,BARTOP,PW,BARTOP);
    for(let i=0;i<30;i++){const x=sfrac(sr(i,1)+t*(.08+sr(i,2)*.1))*360-20;disc(c,x,150+sr(i,3)*110,1+sr(i,4)*1.4,'rgba(255,205,140,.35)')}
  },
  orwell(c,t){
    c.fillStyle=vgrad(c,0,PH,'#d8d4c9','#a8a49a');c.fillRect(0,0,PW,PH);c.save();c.translate(70,88);for(let i=0;i<24;i++){c.rotate(TAU/24);if(i%2)poly(c,'rgba(168,19,26,.2)',[[0,0],[340,-30],[340,30]])}c.restore();
    c.fillStyle='#141414';c.fillRect(20,38,100,128);c.fillStyle='#ece9df';c.fillRect(26,44,88,116);
    const blink=1-.95*Math.max(0,1-Math.abs(t%3.6-3.2)/.12),look=sclamp((t-.4)/.8);c.save();c.translate(70,92);c.scale(1,Math.max(.05,blink));c.fillStyle='#fff';c.beginPath();c.moveTo(-36,0);c.quadraticCurveTo(0,-34,36,0);c.quadraticCurveTo(0,30,-36,0);c.fill();c.strokeStyle='#141414';c.lineWidth=3;c.stroke();c.clip();disc(c,look*12,look*5,14,'#a8131a');disc(c,look*13,look*6,6,'#111');disc(c,look*13+4,look*6-4,2,'#fff');c.restore();
    c.fillStyle='#a8131a';c.fillRect(30,132,80,20);c.fillStyle='#fff';c.font='700 11px Oswald,Impact,sans-serif';c.textAlign='center';c.fillText('IS WATCHING',70,146);
    const ax=180+Math.sin(t*1.3)*120;c.save();c.globalAlpha=.3;poly(c,'#fffbe0',[[300,-10],[ax-34,BARTOP],[ax+34,BARTOP]]);c.restore();
    c.fillStyle=vgrad(c,BARTOP,PH,'#57534a','#262420');c.fillRect(0,BARTOP,PW,PH-BARTOP);line(c,'#a8131a',3,0,BARTOP,PW,BARTOP);
  },
  lot49(c,t){
    c.fillStyle=vgrad(c,0,PH,'#3a1d5c','#8b2f7a','#d8563a','#f2b04a');c.fillRect(0,0,PW,PH);
    for(let r=250;r>30;r-=24){c.strokeStyle=['rgba(232,166,44,.22)','rgba(118,41,138,.26)','rgba(243,231,195,.15)'][(r/24|0)%3];c.lineWidth=11;c.beginPath();for(let i=0;i<=72;i++){const a=i/72*TAU,rr=r+Math.sin(a*8+t*2.2+r*.07)*5;c[i?'lineTo':'moveTo'](160+Math.cos(a)*rr,150+Math.sin(a)*rr*.8)}c.stroke()}
    const k=sease((t-.4)/2);c.save();c.shadowColor='#ffe39a';c.shadowBlur=14;postHorn(c,68,62,.66,k,'#ffd46a',6);c.shadowBlur=4;postHorn(c,68,62,.66,k,'#fff8df',2.4);c.restore();
    for(let i=0;i<4;i++){const q=sfrac(t*.16+i*.25);envelopeAt(c,340-q*380,30+i*16+Math.sin(q*9+i)*12+(i%2)*90*q,Math.sin(t*2+i)*.3,.75,Math.cos(t*3+i)*.3+.75)}
    c.fillStyle=vgrad(c,BARTOP,PH,'#e8cf9a','#a87c52');c.fillRect(0,BARTOP,PW,PH-BARTOP);c.fillStyle='#76298a';c.fillRect(0,BARTOP,PW,4);
  },
  noise(c,t){
    c.fillStyle='#eef3f1';c.fillRect(0,0,PW,PH);
    const cols=['#0d6d62','#c22f5c','#2b5d8a','#caa02c','#e8e8e0','#3a8a4a'];
    for(let row=0;row<4;row++){const y=50+row*48,off=(t*9*(row%2?1:-1))%24;for(let i=-2;i<16;i++){const x=i*24+off,v=sr(((i-Math.trunc(t*9*(row%2?1:-1)/24))%60+60)%60+row*61,3),h=22+v*16,col=cols[((i-Math.trunc(t*9*(row%2?1:-1)/24)+row*2)%6+6)%6];c.globalAlpha=.32;c.fillStyle=col;c.fillRect(x+3,y-h,18,h);c.fillStyle='#fff';c.fillRect(x+3,y-h*.6,18,h*.25);c.globalAlpha=1}c.fillStyle='#c4d2cf';c.fillRect(0,y,PW,5)}
    const flick=sr(Math.floor(t*11),4)<.06?.25:1;c.fillStyle=`rgba(255,255,255,${.95*flick})`;c.fillRect(70,6,180,8);halo(c,160,10,120,'255,255,255',.7*flick);
    if(t>3){const on=sclamp(t-3);halo(c,292,26,70,'225,60,110',on*(.35+.3*Math.sin(t*6)));disc(c,292,26,7,'#e0426f')}
    c.fillStyle=vgrad(c,BARTOP,PH,'#d7dfdd','#9fb0ad');c.fillRect(0,BARTOP,PW,PH-BARTOP);line(c,'#c22f5c',3,0,BARTOP,PW,BARTOP);
    for(let x=(-t*30)%26;x<PW;x+=26)line(c,'rgba(60,80,80,.25)',1,x,BARTOP+10,x,PH);
    for(let i=0;i<50;i++){const f=Math.floor(t*12);c.fillStyle=`rgba(40,60,60,${sr(i,f)*.16})`;c.fillRect(sr(i,f+1)*PW,sr(i,f+2)*PH,2+sr(i,3)*9,1.2)}
  }
};
/* a small sitting cat whose tail and eyes move */
function nightCatSit(c,x,y,t){
  const col='#e6e9f7';c.strokeStyle=col;c.lineCap='round';c.lineWidth=7;c.beginPath();c.moveTo(x+16,y-6);c.quadraticCurveTo(x+40,y-2,x+34+Math.sin(t*2.2)*5,y-30);c.stroke();
  c.fillStyle=col;c.beginPath();c.moveTo(x-17,y);c.quadraticCurveTo(x-22,y-40,x,y-42);c.quadraticCurveTo(x+24,y-38,x+19,y);c.fill();disc(c,x,y-50,15,col);poly(c,col,[[x-14,y-54],[x-12,y-74],[x-2,y-63]]);poly(c,col,[[x+14,y-54],[x+12,y-74],[x+2,y-63]]);
  const open=t%3.4>3.2?.15:1;for(const s of[-5.5,5.5]){c.fillStyle='#e8b83a';c.beginPath();c.ellipse(x+s,y-52,3.2,3.6*open,0,0,TAU);c.fill();c.fillStyle='#16182c';c.fillRect(x+s-.7,y-52-3*open,1.4,6*open)}
  poly(c,'#c65a7a',[[x-2,y-46],[x+2,y-46],[x,y-43]]);for(const s of[-1,1]){line(c,'#aab0cc',.8,x+s*5,y-45,x+s*22,y-48);line(c,'#aab0cc',.8,x+s*5,y-43,x+s*21,y-41)}
}

/* which vessel and bottle each theme pours with */
const BAR={
  gatsby:{v:'coupe',b:'bottle',o:{dark:'#0d2a1c',light:'#2f6a48',label:'#efe3bd',ink:'#8a6a1e',cap:'#d6b15c'}},
  dracula:{v:'goblet',b:'bottle',o:{dark:'#12060a',light:'#43131f',label:'#d9cbb0',ink:'#6a0f1c',cap:'#8a0f22'}},
  moby:{v:'tankard',b:'jug',o:{dark:'#6a4a2c',light:'#c9a474',label:'#e9dcc0',ink:'#2a3a4a',cap:'#3a2614'}},
  austen:{v:'punch',b:'decanter',o:{dark:'rgba(90,128,145,.75)',light:'rgba(196,222,232,.9)',facet:1,cap:'#dfeaee'}},
  hemingway:{v:'rocks',b:'bottle',o:{dark:'#3a220e',light:'#8a5a26',label:'#f2e6c8',ink:'#20504a',cap:'#c99a4a'}},
  bond:{v:'martini',b:'shaker',o:{}},
  murakami:{v:'highball',b:'bottle',o:{dark:'#14233a',light:'#3d6a90',label:'#f3ead2',ink:'#c65a5a',cap:'#d8dcea'}},
  meridian:{v:'tin',b:'canteen',o:{dark:'#4a2a12',light:'#9a6530',cap:'#2a1608'}},
  orwell:{v:'tumbler',b:'bottle',o:{dark:'#3a3a34',light:'#8c8c80',label:'#ece9df',ink:'#a8131a',word:'VICTORY',cap:'#a8131a'}},
  lot49:{v:'pilsner',b:'bottle',o:{dark:'#3a1446',light:'#8a3a9a',label:'#ffd46a',ink:'#3a1446',cap:'#f2b04a'}},
  noise:{v:'cup',b:'bottle',o:{dark:'#0a4a44',light:'#2f9a8a',label:'#fff',ink:'#111',bars:1,cap:'#c22f5c'}}
};

const rgba=(hex,a)=>{const n=parseInt(hex.slice(1),16);return `rgba(${n>>16},${n>>8&255},${n&255},${a})`};
function pourFrame(c,t,look,category,dry){
  const fam=look==='noir'||look==='ivory'?'gatsby':look,bar=BAR[fam]||BAR.gatsby,v=VESSEL[bar.v],cx=160;
  const colour=LIQUID[category]||'#d9a441',clear=/Gin|Vodka/.test(category),beer=/Beer|Cider/.test(category),fizzy=beer||category==='Sparkling';
  (ROOM[fam]||ROOM.gatsby)(c,t,look==='ivory');
  const base=v.pts[v.pts.length-1][0],rim=v.pts[0][0],rw=v.pts[0][1];
  /* everything on the counter is lowered so the lowest point of the glass rests on it: a stem or foot ends at BARTOP+3.5 by itself, a flat base at its own last point */
  const stands=v.stem||v.foot,low=stands?BARTOP+(v.stem?3.5:-2):base,sit=BARTOP+9-low;
  const sw=stands?34:v.pts[v.pts.length-1][1]+9;
  c.fillStyle='rgba(0,0,0,.45)';c.beginPath();c.ellipse(cx,BARTOP+9,sw,4.5,0,0,TAU);c.fill();c.translate(0,sit);
  /* stem, foot and handle sit behind the bowl */
  const metal=v.metal?hgrad(c,cx-40,cx+40,'#4e545a',v.metal,'#f1f4f6',v.metal,'#43484e'):null,pale=look==='ivory'||/austen|noise|orwell|hemingway|melway/.test(fam),edge=metal||(pale?'rgba(45,72,82,.72)':'rgba(235,248,250,.85)');
  if(v.stem){c.strokeStyle=edge;c.lineWidth=metal?8:4;c.beginPath();c.moveTo(cx,base);c.lineTo(cx,BARTOP-3);c.stroke();if(metal)disc(c,cx,(base+BARTOP)/2,8,metal);c.fillStyle=metal||'rgba(235,248,250,.35)';c.beginPath();c.ellipse(cx,BARTOP-2,30,5.5,0,0,TAU);c.fill();c.lineWidth=1.5;c.stroke()}
  if(v.foot){c.fillStyle=pale?'rgba(110,142,156,.55)':'rgba(235,248,250,.4)';c.beginPath();c.moveTo(cx-10,base);c.lineTo(cx+10,base);c.lineTo(cx+24,BARTOP-2);c.lineTo(cx-24,BARTOP-2);c.fill();c.strokeStyle=edge;c.lineWidth=1.5;c.stroke()}
  if(v.handle){const y0=rim+(base-rim)*.16,y1=rim+(base-rim)*.74,x=cx+halfAt(v,y0)-2;c.strokeStyle=edge;c.lineWidth=metal?9:6;c.beginPath();c.moveTo(x,y0);c.bezierCurveTo(x+34,y0-6,x+32,y1+10,cx+halfAt(v,y1)-2,y1);c.stroke()}
  if(metal){bowlPath(c,v,cx);c.fillStyle=metal;c.fill()}else{bowlPath(c,v,cx);c.fillStyle='rgba(225,245,250,.10)';c.fill()}
  /* the level: the stream runs from 0.85s to 2.6s */
  const fill=dry?0:sease((t-.95)/1.75),lvl=base-(base-v.fill)*fill,slosh=(t<2.7?sclamp((t-.95)*3):Math.exp(-(t-2.7)*1.7))*4.5*(1-(v.metal?.3:0)),half=halfAt(v,lvl);
  const surf=x=>lvl+Math.sin((x-cx)*.11+t*9)*slosh*.6+(x-cx)/Math.max(8,half)*Math.sin(t*5.2)*slosh*.55+(fam==='moby'?(x-cx)*Math.sin(t*1.5)*.05:0);
  /* a metal vessel is shown cut away, so the drink can be seen rising */
  if(v.metal){c.save();bowlPath(c,v,cx,6);c.clip();c.fillStyle=hgrad(c,cx-38,cx+38,'#35312f','#76706a','#8d867e','#5a5550','#2b2826');c.fillRect(0,0,PW,PH);
    c.fillStyle=vgrad(c,rim,base,'rgba(0,0,0,.45)','rgba(0,0,0,0)','rgba(0,0,0,.12)');c.fillRect(0,0,PW,PH);line(c,'rgba(255,255,255,.28)',3,cx-halfAt(v,rim+22)+13,rim+20,cx-halfAt(v,base-16)+13,base-16);c.restore()}
  if(fill>0){
    c.save();bowlPath(c,v,cx,v.metal?6:3);c.clip();
    c.beginPath();c.moveTo(cx-80,base+6);for(let x=cx-80;x<=cx+80;x+=5)c.lineTo(x,surf(x));c.lineTo(cx+80,base+6);c.closePath();
    c.fillStyle=clear?rgba(colour,.62):colour;c.fill();c.save();c.clip();c.fillStyle=vgrad(c,v.fill,base,'rgba(255,255,255,.22)','rgba(0,0,0,0)','rgba(0,0,0,.45)');c.fillRect(cx-80,v.fill-12,160,base-v.fill+24);
    halo(c,cx-half*.3,lvl+(base-lvl)*.45,half*.9,'255,240,200',.22);
    for(let i=0;i<(fizzy?34:9);i++){const k=sfrac(sr(i,1)+t*(.3+sr(i,2)*.45)),x=cx+(sr(i,3)-.5)*half*1.5+Math.sin(t*3+i)*2,y=base-(base-lvl)*k;c.strokeStyle=`rgba(255,255,255,${fizzy?.8:.35})`;c.lineWidth=.9;c.beginPath();c.arc(x,y,.8+sr(i,4)*1.9,0,TAU);c.stroke()}
    if(t>.95&&t<2.75)for(let i=0;i<16;i++){const k=sfrac(sr(i,5)+t*1.9),x=cx+(sr(i,6)-.5)*30*(.4+k),y=surf(cx)+Math.sin(k*Math.PI)*(12+sr(i,7)*22);disc(c,x,y,1+sr(i,8)*2,'rgba(255,255,255,.55)')}
    c.restore();
    c.strokeStyle='rgba(255,255,255,.75)';c.lineWidth=1.6;c.beginPath();for(let x=cx-half+4;x<=cx+half-4;x+=4)c.lineTo(x,surf(x));c.stroke();
    if(!beer){c.fillStyle='rgba(255,255,255,.2)';c.beginPath();c.ellipse(cx,lvl+1,half-4,Math.min(6,half*.12),0,0,TAU);c.fill()}
    c.restore();
  }
  /* ice drops in and bobs */
  for(let i=0;i<(dry?0:v.ice||0);i++){const k=sclamp((t-.35-i*.17)/.45);if(!k)continue;const s=v.ice>2?17:22,dx=v.ice>2?(i%2?8:-8):(i?13:-13),rest=base-14-(v.ice>2?i*15:0),floatY=Math.min(rest,lvl+s*.2+i*(v.ice>2?16:3)),y=(floatY+Math.sin(t*3+i*2)*1.6)*k*k+(rim-90)*(1-k*k);
    c.save();c.translate(cx+dx,y);c.rotate((1-k)*3+(i-1)*.22+Math.sin(t*2+i)*.05);c.fillStyle='rgba(255,255,255,.3)';c.strokeStyle='rgba(255,255,255,.85)';c.lineWidth=1.4;c.beginPath();c.roundRect(-s/2,-s/2,s,s,5);c.fill();c.stroke();line(c,'rgba(255,255,255,.7)',1.2,-s/2+4,-s/2+4,s/2-7,-s/2+4);c.restore()}
  /* foam builds on a beer */
  if(beer&&fill>0.05){const h=sclamp((t-1.4)/1.6)*16;c.save();bowlPath(c,v,cx,2);c.rect(cx-80,rim-40,160,40);c.clip();for(let i=0;i<46;i++){const x=cx+(sr(i,9)-.5)*half*2,y=surf(x)-sr(i,10)*h+2;disc(c,x,y,2.5+sr(i,11)*4*sclamp(h/10),i%3?'#fbf1d6':'#fff8e8')}c.restore()}
  /* the glass itself: outline, rim, reflections */
  if(!v.metal){bowlPath(c,v,cx);c.strokeStyle=edge;c.lineWidth=1.8;c.stroke()}else{bowlPath(c,v,cx);c.strokeStyle='rgba(0,0,0,.45)';c.lineWidth=1.2;c.stroke();bowlPath(c,v,cx,6);c.strokeStyle='rgba(255,255,255,.55)';c.stroke()}
  c.strokeStyle='rgba(255,255,255,.55)';c.lineWidth=4;c.lineCap='round';c.beginPath();c.moveTo(cx-rw+9,rim+8);for(let y=rim+8;y<rim+(base-rim)*.68;y+=6)c.lineTo(cx-halfAt(v,y)+9,y);c.stroke();
  c.strokeStyle='rgba(255,255,255,.25)';c.lineWidth=2;c.beginPath();for(let y=rim+14;y<rim+(base-rim)*.55;y+=6)c.lineTo(cx+halfAt(v,y)-7,y);c.stroke();
  c.strokeStyle=metal||(pale?'rgba(45,72,82,.8)':'rgba(255,255,255,.95)');c.lineWidth=v.metal?4:2;c.beginPath();c.ellipse(cx,rim,rw,Math.min(7,rw*.13),0,0,TAU);c.stroke();
  if(v.ruled)for(let i=1;i<4;i++){const y=rim+(base-rim)*i/4;line(c,'rgba(20,20,20,.7)',1.4,cx-halfAt(v,y),y,cx-halfAt(v,y)+12,y)}
  if(v.ribs)for(const f of[.3,.42,.62,.74]){const y=rim+(base-rim)*f;line(c,'rgba(120,150,150,.55)',2,cx-halfAt(v,y),y,cx+halfAt(v,y),y)}
  /* garnishes */
  if(v.olive&&!dry){const k=sback((t-2.7)/.55);if(t>2.7){const x=cx-6,y=150-(1-k)*90;line(c,'#d6b15c',2,x+40,y-52,x-2,y+2);disc(c,x+4,y-5,8,'#6f8a2c');disc(c,x+1,y-8,2.5,'#c2313c')}}
  if(v.mint&&!dry){const k=sback((t-2.7)/.55);if(t>2.7){c.save();c.translate(cx+20,v.fill+4);c.scale(k,k);c.rotate(Math.sin(t*2)*.04);line(c,'#3f6a2c',3,0,0,14,-34);for(const[x,y,a]of[[14,-36,-.6],[6,-27,-2.2],[18,-26,.5],[12,-44,-1.5]]){c.save();c.translate(x,y);c.rotate(a);c.fillStyle='#5a9a3e';c.beginPath();c.ellipse(8,0,11,6,0,0,TAU);c.fill();line(c,'#2f5a22',1,0,0,16,0);c.restore()}c.restore()}}
  /* the bottle comes in, tips, pours, and leaves */
  if(!dry){
  const come=sout(t/.6),go=sease((t-2.65)/.75);
  const mx=cx+16+(1-come)*170+go*190,my=rim-38-(1-come)*30-go*46;
  const ang=-.5-1.45*sease((t-.45)/.5)+1.3*sease((t-2.5)/.45);
  /* stream: its head falls first, its tail follows when the bottle lifts */
  const head=sclamp((t-.78)/.22),tail=sclamp((t-2.55)/.22);
  if(head>0&&tail<1){const ex=cx-2,ey=surf(cx)+3,ax=cx+16,ay=rim-38,q=u=>{const w=1-u;return[w*w*ax+2*w*u*(cx-1)+u*u*ex,w*w*ay+2*w*u*(ay+2)+u*u*ey]};
    const draw=(col,width,wob)=>{c.strokeStyle=col;c.lineCap='round';let prev=q(tail);for(let i=1;i<=26;i++){const u=tail+(head-tail)*i/26,p=q(u);p[0]+=Math.sin(u*19-t*26)*wob*u;c.lineWidth=width*(1-.45*u)+Math.sin(u*14-t*31)*.6;c.beginPath();c.moveTo(...prev);c.lineTo(...p);c.stroke();prev=p}};
    draw(clear?rgba(colour,.85):colour,8,1.2);draw('rgba(255,255,255,.55)',2,1.2);
    if(head>=1)for(let i=0;i<10;i++){const k=sfrac(sr(i,12)+t*3.2),d=sr(i,13)>.5?1:-1;disc(c,ex+d*k*(8+sr(i,14)*18),ey-Math.sin(k*Math.PI)*(6+sr(i,15)*12),1.8*(1-k)+.4,clear?'rgba(255,255,255,.8)':colour)}}
  if(go<1){c.save();c.translate(mx,my);c.rotate(ang);bottleShape(c,bar.b,bar.o);c.restore()}
  }
  /* a last drop, then a glint as it settles */
  if(dry){const s=Math.max(0,Math.sin(t*1.7))**10*9;if(s>.3){const gx=cx+rw-6,gy=rim-2;line(c,'#fff',1.4,gx-s,gy,gx+s,gy);line(c,'#fff',1.4,gx,gy-s,gx,gy+s);halo(c,gx,gy,s*2,'255,250,220',.8)}}
  else if(t>3.5){const s=Math.max(0,Math.sin((t-3.5)*3))*(t<4.6?1:0)*9+(t>4.6?Math.max(0,Math.sin(t*2.1))**8*7:0),gx=cx+rw-6,gy=rim-2;if(s>0){line(c,'#fff',1.4,gx-s,gy,gx+s,gy);line(c,'#fff',1.4,gx,gy-s,gx,gy+s);halo(c,gx,gy,s*2,'255,250,220',.8)}}
}

let pourRun=0;
function fillGlass(category){
  $('glass')?.remove();
  const cv=document.createElement('canvas');cv.id='glass';cv.setAttribute('aria-hidden','true');$('pname').before(cv);
  const dpr=Math.min(2,window.devicePixelRatio||1);cv.width=PW*dpr;cv.height=PH*dpr;
  const c=cv.getContext('2d');c.scale(dpr,dpr);
  const look=document.documentElement.dataset.look,run=++pourRun,still=calm();
  const draw=t=>{c.save();c.lineCap='butt';pourFrame(c,t,look,category);c.restore()};
  if(still){draw(5);setTimeout(()=>run===pourRun&&draw(5),400);return}
  let start;const step=now=>{if(run!==pourRun||!cv.isConnected||!$('pourbox').open)return;start??=now;const t=(now-start)/1000;draw(t);if(t<30)requestAnimationFrame(step)};
  draw(0);requestAnimationFrame(step);
  ['pname','pmeta','phouse','precipe'].forEach((id,i)=>$(id)?.animate([{opacity:0,transform:'translateY(10px)'},{opacity:1,transform:'none'}],{duration:480,delay:1900+i*90,easing:EASE,fill:'backwards'}));
}
