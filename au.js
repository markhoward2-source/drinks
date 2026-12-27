/* The two Australian looks: Melways (a street directory, drawn from scratch: no real map, logo or cover)
   and Lola in the Mirror (our own art and words; nothing quoted from the novel). Adds to the registries the other files define. */
(()=>{
const rnd=(i,k)=>sr(i,k);
function path(c,pts,col,w,dash){c.strokeStyle=col;c.lineWidth=w;c.lineCap=c.lineJoin='round';c.setLineDash(dash||[]);c.beginPath();pts.forEach(([x,y],i)=>i?c.lineTo(x,y):c.moveTo(x,y));c.stroke();c.setLineDash([])}
/* a patch of directory paper: parks, water, streets cased like a printed map */
function mapPatch(c,x,y,w,h,seed,drift=0){
  c.save();c.beginPath();c.rect(x,y,w,h);c.clip();c.fillStyle='#f6f0da';c.fillRect(x,y,w,h);
  for(let i=0;i<9;i++){c.fillStyle='#bfdd9a';c.beginPath();c.roundRect(x+rnd(i,seed)*w-20,y+rnd(i,seed+1)*h-10,26+rnd(i,seed+2)*44,20+rnd(i,seed+3)*34,7);c.fill()}
  c.strokeStyle='#8cc7e6';c.lineWidth=13;c.lineCap='round';c.beginPath();c.moveTo(x-20,y+h*.72);c.bezierCurveTo(x+w*.3,y+h*.5,x+w*.55,y+h*.95,x+w+20,y+h*.62);c.stroke();
  const step=30;
  for(let gx=x-step+((drift%step)+step)%step,i=0;gx<x+w+step;gx+=step,i++){path(c,[[gx,y],[gx+(rnd(i,seed+4)-.5)*14,y+h]],'#8d8a72',4.2);path(c,[[gx,y],[gx+(rnd(i,seed+4)-.5)*14,y+h]],'#fff',2.4)}
  for(let gy=y+14,i=0;gy<y+h;gy+=step,i++){path(c,[[x,gy],[x+w,gy+(rnd(i,seed+5)-.5)*14]],'#8d8a72',4.2);path(c,[[x,gy],[x+w,gy+(rnd(i,seed+5)-.5)*14]],'#fff',2.4)}
  for(const[pts,col]of[[[[x,y+h*.36],[x+w*.45,y+h*.32],[x+w,y+h*.44]],'#f0a019'],[[[x+w*.64,y],[x+w*.56,y+h*.5],[x+w*.6,y+h]],'#e4512f']]){path(c,pts,'#7a5a18',8.5);path(c,pts,col,6)}
  c.restore();
}
/* a little rattler tram, side on */
function tram(c,x,y,s,t){
  c.save();c.translate(x,y);c.scale(s,s);
  c.fillStyle='rgba(0,0,0,.28)';c.beginPath();c.ellipse(0,19,56,5,0,0,TAU);c.fill();
  line(c,'#3a3a32',1.6,-6,-22,10,-38);line(c,'#3a3a32',1.6,10,-38,22,-38);
  c.fillStyle=vgrad(c,-22,16,'#2f7d4f','#17492d');c.beginPath();c.roundRect(-52,-20,104,36,11);c.fill();
  c.fillStyle='#f2e7bd';c.beginPath();c.roundRect(-52,-24,104,8,4);c.fill();
  for(let i=0;i<6;i++){c.fillStyle=vgrad(c,-13,2,'#d9f1f5','#6f9aa8');c.beginPath();c.roundRect(-45+i*15.4,-13,12,15,2.5);c.fill();if(i%2){disc(c,-39+i*15.4,-5,3,'#33291f');c.fillStyle='#33291f';c.fillRect(-42+i*15.4,-2,6,4)}}
  line(c,'#f2e7bd',2,-52,7,52,7);disc(c,49,11,2.6,'#ffe9a0');
  for(const x of[-32,32]){disc(c,x,16,6,'#1b1b18');disc(c,x,16,2.2,'#9a9a90');line(c,'#9a9a90',.8,x-4*Math.cos(t*7),16-4*Math.sin(t*7),x+4*Math.cos(t*7),16+4*Math.sin(t*7))}
  c.restore();
}
/* the orange van: four flat tyres, going nowhere */
function van(c,x,y,s,lamp){
  c.save();c.translate(x,y);c.scale(s,s);
  c.fillStyle='rgba(0,0,0,.42)';c.beginPath();c.ellipse(0,31,92,7,0,0,TAU);c.fill();
  const body=new Path2D('M-80 22V-22Q-80 -38 -62 -39H34Q48 -39 58 -24L70 -4Q82 0 82 10V22Z');
  c.fillStyle=vgrad(c,-39,24,'#ffab52','#ee7a22','#a94d10');c.fill(body);
  c.save();c.clip(body);for(let i=0;i<26;i++){c.fillStyle=`rgba(110,45,10,${.14+rnd(i,4)*.3})`;c.beginPath();c.ellipse(-80+rnd(i,1)*160,4+rnd(i,2)*20,1+rnd(i,3)*5,1+rnd(i,5)*3,0,0,TAU);c.fill()}c.restore();
  c.strokeStyle='#5a2808';c.lineWidth=1.6;c.stroke(body);
  for(const[a,w]of[[-70,32],[-33,32],[4,30]]){c.fillStyle=lamp&&a===-33?vgrad(c,-30,-8,'#ffe9a8','#f0a040'):vgrad(c,-30,-8,'#38505c','#131c22');c.beginPath();c.roundRect(a,-31,w,21,4);c.fill();line(c,'rgba(255,255,255,.35)',1.4,a+5,-27,a+12,-27)}
  poly(c,'#2a3c46',[[39,-31],[50,-28],[64,-6],[39,-6]]);
  line(c,'#7a3608',1.2,-35,-8,-35,20);line(c,'#7a3608',1.2,2,-8,2,20);line(c,'#f8e8c8',3,-80,4,80,4);
  disc(c,79,10,3.2,'#ffe9a0');c.fillStyle='#4a3a2a';c.fillRect(-84,16,8,7);c.fillRect(76,16,10,7);
  for(const x of[-50,48]){c.fillStyle='#131313';c.beginPath();c.moveTo(x-17,29);c.quadraticCurveTo(x-20,6,x,8);c.quadraticCurveTo(x+20,6,x+17,29);c.quadraticCurveTo(x,32,x-17,29);c.fill();disc(c,x,21,7,'#8d8f8a');disc(c,x,21,2.4,'#34362f')}
  c.restore();
}
/* an oval mirror; inside() draws what it shows */
function mirror(c,x,y,rx,ry,inside){
  c.save();
  c.fillStyle=hgrad(c,x-rx-8,x+rx+8,'#6a4a1c','#e8c06a','#8a6428','#f0d48a','#5a3c14');c.beginPath();c.ellipse(x,y,rx+8,ry+8,0,0,TAU);c.fill();
  for(let i=0;i<22;i++){const a=i/22*TAU;disc(c,x+Math.cos(a)*(rx+4),y+Math.sin(a)*(ry+4),1.8,'#4a3010')}
  c.beginPath();c.ellipse(x,y,rx,ry,0,0,TAU);c.clip();c.fillStyle=vgrad(c,y-ry,y+ry,'#b9d3da','#4b6a78','#1f313c');c.fillRect(x-rx,y-ry,rx*2,ry*2);
  inside?.();
  poly(c,'rgba(255,255,255,.16)',[[x-rx*.9,y+ry*.1],[x+rx*.1,y-ry],[x+rx*.4,y-ry],[x-rx*.75,y+ry*.45]]);
  c.restore();
}
/* a face in profile, drawn as one ink line that arrives over time */
const FACE=[[14,-58],[-6,-56],[-20,-44],[-24,-28],[-22,-16],[-32,2],[-22,7],[-22,15],[-27,20],[-21,24],[-24,31],[-17,34],[-19,46],[-8,52],[6,50],[10,70]];
const HAIR=[[10,-60],[32,-52],[42,-32],[38,-6],[46,18],[34,40],[44,62]];
function ink(c,x,y,s,u,col){
  const part=(pts,a,b)=>{const k=sclamp((u-a)/(b-a));if(!k)return;const n=(pts.length-1)*k,m=Math.floor(n),out=pts.slice(0,m+1);if(m<pts.length-1){const f=n-m;out.push([pts[m][0]+(pts[m+1][0]-pts[m][0])*f,pts[m][1]+(pts[m+1][1]-pts[m][1])*f])}path(c,out.map(([a,b])=>[x+a*s,y+b*s]),col,2.6*s)};
  part(FACE,0,.55);part(HAIR,.35,.85);
  if(u>.7){path(c,[[x-18*s,y-20*s],[x-10*s,y-23*s],[x-3*s,y-20*s]],col,2.2*s);disc(c,x-10*s,y-16*s,2.4*s,col)}
}
function riverside(c,t,h){
  c.fillStyle=vgrad(c,-60,h,'#070d18','#14283a','#3a4a52');c.fillRect(-200,-200,760,h+200);twinkle(c,t,50,h*.5,'#e8f0ff',.8);
  halo(c,286,h*.22,70,'230,240,255',.4);disc(c,286,h*.22,18,'#eef2e4');disc(c,280,h*.22-4,4,'#d4d9c8');
  /* city across the water */
  for(let i=0;i<26;i++){const x=i*24-120,bh=18+rnd(i,7)*58,y=h*.62;c.fillStyle='#0c1620';c.fillRect(x,y-bh,20,bh);for(let k=0;k<6;k++)if(rnd(i*7+k,9)>.55){c.fillStyle='rgba(255,205,120,.75)';c.fillRect(x+3+(k%3)*5,y-bh+6+Math.floor(k/3)*9,2.4,3.4)}}
}
function river(c,t,y,h){
  c.fillStyle=vgrad(c,y,y+h,'#5a4a32','#32291c');c.fillRect(-200,y,760,h);
  for(let i=0;i<46;i++){const yy=y+4+rnd(i,2)*(h-8),x=sfrac(rnd(i,3)+t*(.02+rnd(i,4)*.04))*520-80;line(c,i%5?'rgba(190,165,120,.3)':'rgba(240,244,228,.55)',1.4,x,yy+Math.sin(t*2+i),x+8+rnd(i,5)*22,yy+Math.sin(t*2+i))}
}
function scrap(c,y){
  c.fillStyle=vgrad(c,y-10,640,'#3a2c20','#120d09');c.beginPath();c.moveTo(-200,y);for(let x=-200;x<=560;x+=30)c.lineTo(x,y+Math.sin(x*.07)*5);c.lineTo(560,900);c.lineTo(-200,900);c.fill();
  for(let i=0;i<60;i++){const x=rnd(i,11)*440-40,yy=y+12+rnd(i,12)*150,k=i%4;if(k===0){c.strokeStyle='#0c0a08';c.lineWidth=5;c.beginPath();c.arc(x,yy,7+rnd(i,13)*6,0,TAU);c.stroke()}else line(c,['#7a4a2a','#8d8a80','#4a6a6a'][k-1],2+rnd(i,14)*3,x,yy,x+(rnd(i,15)-.5)*34,yy+(rnd(i,16)-.5)*10)}
}

/* ---------- Easter egg scenes ---------- */
const ROUTE=[[48,452],[108,448],[112,392],[172,388],[178,318],[246,314],[250,246],[300,238]];
function melScene(c,t){
  c.fillStyle='#e9e1c2';c.fillRect(-200,-200,760,1040);
  mapPatch(c,-60,-60,480,760,3,t*3);
  c.fillStyle='rgba(120,100,50,.1)';c.fillRect(178,-60,4,760);
  c.font='700 13px sans-serif';c.textAlign='center';c.textBaseline='middle';
  'ABCDEFG'.split('').forEach((l,i)=>{const x=36+i*48;c.fillStyle='rgba(255,250,234,.92)';c.beginPath();c.arc(x,86,11,0,TAU);c.fill();c.fillStyle='#1b6a9a';c.fillText(l,x,87)});
  for(let i=0;i<9;i++){const y=130+i*48;c.fillStyle='rgba(255,250,234,.92)';c.beginPath();c.arc(46,y,11,0,TAU);c.fill();c.fillStyle='#1b6a9a';c.fillText(String(i+1),46,y+1)}
  const u=sease((t-.5)/3.4),n=(ROUTE.length-1)*u,m=Math.floor(n),pts=ROUTE.slice(0,m+1);
  let head=ROUTE[m];if(m<ROUTE.length-1){const f=n-m;head=[ROUTE[m][0]+(ROUTE[m+1][0]-ROUTE[m][0])*f,ROUTE[m][1]+(ROUTE[m+1][1]-ROUTE[m][1])*f];pts.push(head)}
  path(c,pts,'#fff',9);path(c,pts,'#c22a1c',5,[11,7]);
  disc(c,head[0],head[1],9,'#1b6a9a');disc(c,head[0],head[1],3.5,'#fff');
  if(u>.99){const k=sback((t-3.9)*2);c.save();c.translate(300,238);c.scale(k,k);c.fillStyle='#c22a1c';c.beginPath();c.moveTo(0,0);c.bezierCurveTo(-24,-26,-18,-48,0,-48);c.bezierCurveTo(18,-48,24,-26,0,0);c.fill();disc(c,0,-32,8,'#fff');c.restore()}
  c.save();c.translate(302,152);c.rotate(Math.sin(t*1.3)*.25*Math.exp(-t*.3));disc(c,0,0,24,'#fffaea');poly(c,'#c22a1c',[[0,-20],[6,0],[-6,0]]);poly(c,'#1c2420',[[0,20],[6,0],[-6,0]]);disc(c,0,0,3,'#e9a21b');c.fillStyle='#1c2420';c.font='700 10px sans-serif';c.fillText('N',0,-27);c.restore();
  tram(c,-90+((t*86)%540),496,.95,t);
  /* the page turns as the egg opens */
  const turn=1-sease(t/.9);if(turn>0){c.fillStyle=hgrad(c,360*turn-40,360*turn+6,'#d8cfa8','#fffaea');c.fillRect(-200,-200,200+360*turn,1040);line(c,'rgba(0,0,0,.25)',3,360*turn,-200,360*turn,840)}
}
function lolaScene(c,t){
  riverside(c,t,420);river(c,t,262,120);scrap(c,378);
  van(c,136,386,1,t>1.2&&!(t<1.7&&Math.floor(t*14)%2));
  if(t>1.4)halo(c,104,364,58,'255,200,110',.28);
  line(c,'#3a2c18',5,262,424,246,450);line(c,'#3a2c18',5,292,424,308,450);
  mirror(c,276,352,46,70,()=>{ink(c,278,348,.82,sclamp((t-1.6)/3.4),'#fff8ea');if(t>5)halo(c,268,335,50,'255,230,180',.35*sclamp(t-5))});
  if(t>2)for(let i=0;i<14;i++){const k=sfrac(t*.18+rnd(i,3));disc(c,230+rnd(i,4)*100+Math.sin(t*2+i)*7,440-k*190,1.6,`rgba(255,215,140,${Math.sin(k*Math.PI)*.8})`)}
}
window.AU={mapPatch,tram,van,mirror,riverside,river,scrap,path};
EGGS.melway={line:'You are here. Probably.'};EGGS.lola={line:'Look again.'};
scene('melway',melScene,4.6);scene('lola',lolaScene,5.4);

/* ---------- the pour ---------- */
VESSEL.pot={pts:[[128,37],[134,38],[180,33],[226,29]],fill:146,ribs:1};
VESSEL.jar={pts:[[132,31],[146,31],[154,39],[222,38],[228,33]],fill:160,ribs:1};
BAR.melway={v:'pot',b:'bottle',o:{dark:'#4a2408',light:'#a8601c',label:'#fffaea',ink:'#c22a1c',word:'MAP 43',cap:'#c22a1c'}};
BAR.lola={v:'jar',b:'bottle',o:{dark:'#0e2a30',light:'#3a707a',label:'#f08a35',ink:'#1a0e04',cap:'#f1e9da'}};
ROOM.melway=(c,t)=>{
  c.fillStyle='#f3edd6';c.fillRect(0,0,PW,PH);mapPatch(c,0,0,PW,BARTOP,8,t*4);
  c.fillStyle='rgba(255,250,234,.45)';c.fillRect(0,0,PW,BARTOP);tram(c,-70+((t*44)%470),44,.62,t);
  c.fillStyle=vgrad(c,BARTOP,PH,'#8a5a2c','#3c240f');c.fillRect(0,BARTOP,PW,PH-BARTOP);line(c,'#e9a21b',3,0,BARTOP,PW,BARTOP);
};
ROOM.lola=(c,t)=>{
  c.save();c.scale(PW/360,PW/360);riverside(c,t,190);river(c,t,118,110);scrap(c,212);c.restore();
  van(c,62,196,.62,true);mirror(c,278,110,26,42,()=>ink(c,279,108,.48,sclamp(t/3),'#fff8ea'));
  line(c,'#3a2c18',3,268,156,258,BARTOP);line(c,'#3a2c18',3,288,156,298,BARTOP);
  c.fillStyle=vgrad(c,BARTOP,PH,'#6a4a2e','#22160c');c.fillRect(0,BARTOP,PW,PH-BARTOP);line(c,'#f08a35',2.5,0,BARTOP,PW,BARTOP);
};

/* ---------- particles, header drift ---------- */
BIT.melway=(c,i)=>{const s=4+sr(i,2)*3;if(i%3===0){c.fillStyle='#c22a1c';c.beginPath();c.moveTo(0,s);c.bezierCurveTo(-s*1.3,-s*.4,-s*.8,-s*1.5,0,-s*1.5);c.bezierCurveTo(s*.8,-s*1.5,s*1.3,-s*.4,0,s);c.fill();disc(c,0,-s*.7,s*.34,'#fff')}
  else{c.fillStyle=['#e9a21b','#1b6a9a','#3f8a4a'][i%3];c.beginPath();c.roundRect(-s,-s*.7,s*2,s*1.4,2);c.fill();line(c,'#fff',1.3,-s*.6,0,s*.6,0)}};
BIT.lola=(c,i)=>{const s=2+sr(i,2)*3;if(i%3===0){halo(c,0,0,s*3.4,'255,200,110',.6);disc(c,0,0,s*.6,'#ffe2a8')}else if(i%3===1){c.fillStyle='#f08a35';c.beginPath();c.moveTo(0,-s*2);c.quadraticCurveTo(s*1.4,s*.3,0,s);c.quadraticCurveTo(-s*1.4,s*.3,0,-s*2);c.fill()}
  else{c.strokeStyle='#bfe0e8';c.lineWidth=1.2;c.beginPath();c.ellipse(0,0,s,s*1.5,0,0,TAU);c.stroke()}};
DRIFT.melway=[22,7,4,.3];DRIFT.lola=[6,-13,11,.2];

/* ---------- empty screen, save seal, share card ---------- */
Object.assign(ART,{
  melway:{line:'No pub marked on this page.',fx:'',
    empty:P('M6 14l16-6 20 6 16-6v42l-16 6-20-6-16 6zM22 8v42M42 14v42')+P('M10 46c14 0 8-18 24-18s8 8 20 4',`stroke-dasharray="4 4"`),
    seal:seal96(P('M48 9L82 22V50Q75 75 48 87Q21 75 14 50V22Z',`fill="${G}"`)+P('M48 18L73 28V49Q68 68 48 78Q28 68 23 49V28Z',`fill="none" stroke="var(--on)" stroke-width="2"`)+`<text x="48" y="58" text-anchor="middle" font-family="Overpass,sans-serif" font-weight="800" font-size="22" fill="var(--on)">43</text>`),
    frame(x,W,H){boxes(x,W,H);x.lineWidth=1;x.globalAlpha=.35;for(let i=36+110;i<W-36;i+=110){x.beginPath();x.moveTo(i,36);x.lineTo(i,70);x.moveTo(i,H-70);x.lineTo(i,H-36);x.stroke()}x.globalAlpha=1;x.font='800 34px Overpass,sans-serif';x.fillStyle=x.strokeStyle;x.fillText('F7',70,96)}},
  lola:{line:'The jar is clean. The mirror waits.',fx:'',
    empty:'<ellipse cx="32" cy="27" rx="17" ry="23"/>'+P('M32 50v8M18 60h28M24 18q3-9 12-9'),
    seal:seal96(`<ellipse cx="48" cy="46" rx="24" ry="31" fill="none" stroke="${G}" stroke-width="5"/>`+P('M48 77v8M32 86h32',LINE)+P('M52 26q-14 2-14 16l-6 10 7 2v8q3 6 14 4',`fill="none" stroke="var(--ink)" stroke-width="2.5" stroke-linecap="round"`)),
    frame(x,W,H){x.lineWidth=4;x.beginPath();x.roundRect(40,40,W-80,H-80,[90,18,90,18]);x.stroke();x.lineWidth=1.5;x.beginPath();x.roundRect(58,58,W-116,H-116,[76,10,76,10]);x.stroke()}}
});
for(const k of['melway','lola'])if(document.documentElement.dataset.look===k){dress();dressLive();render();break}
})();
