/* Boats Against the Current: row across the bay toward the green light, in time with the band. */
(()=>{
const HZ=300,GREEN='93,255,170',TRACK=566,HIT=78,PX=112;
function scene(c,t,near,party){
  c.fillStyle=vgrad(c,-200,HZ,'#02040d','#071232','#12305a');c.fillRect(-200,-200,760,HZ+200);
  for(let i=0;i<80;i++){c.globalAlpha=.25+.6*Math.abs(Math.sin(t*.8+i*1.7));disc(c,sr(i,1)*520-80,sr(i,2)*250-40,.5+sr(i,3),'#f5ecd0')}c.globalAlpha=1;
  /* deco rays behind the moon */
  c.save();c.translate(304,142);c.strokeStyle='rgba(220,186,106,.16)';c.lineWidth=1.2;for(let i=0;i<24;i++){const g=i*TAU/24+t*.02,L=i%2?64:92;c.beginPath();c.moveTo(Math.cos(g)*34,Math.sin(g)*34);c.lineTo(Math.cos(g)*L,Math.sin(g)*L);c.stroke()}c.restore();
  halo(c,304,142,80,'255,236,180',.3);disc(c,304,142,23,'#f4e6b8');disc(c,314,136,20,'#0b1a41');
  /* East Egg across the bay: pediments, chimneys, lit windows */
  c.fillStyle='#050a18';c.beginPath();c.moveTo(-200,HZ);c.quadraticCurveTo(40,HZ-18,180,HZ-12);c.quadraticCurveTo(300,HZ-26,560,HZ-10);c.lineTo(560,HZ);c.fill();
  for(const[x,w,h]of[[150,54,24],[216,38,34],[264,70,28]]){c.fillStyle='#050a18';c.fillRect(x,HZ-14-h,w,h+4);poly(c,'#050a18',[[x-3,HZ-14-h],[x+w/2,HZ-26-h],[x+w+3,HZ-14-h]]);for(let i=0;i<Math.floor(w/11);i++)for(let j=0;j<2;j++){if(sr(x+i,j)<.35)continue;c.fillStyle=`rgba(255,212,130,${.55+.3*Math.sin(t*1.3+i+j*3+x)})`;c.fillRect(x+4+i*11,HZ-8-h+j*11,4,6)}}
  /* water */
  c.fillStyle=vgrad(c,HZ,640,'#0f2b50','#07152e','#02060f');c.fillRect(-200,HZ,760,640);
  for(let i=0;i<70;i++){const y=HZ+6+Math.pow(sr(i,5),1.3)*330,x=sfrac(sr(i,6)-t*.015*(1+sr(i,7)))*520-80;c.strokeStyle=`rgba(150,180,230,${.1+.14*sr(i,8)})`;c.lineWidth=1;c.beginPath();c.moveTo(x,y);c.lineTo(x+8+(y-HZ)*.07,y);c.stroke()}
  /* the dock and the light itself, growing as you close on it */
  const s=.7+near*.75,lx=318,pulse=.75+.25*Math.sin(t*2.6);
  c.save();c.translate(lx,HZ);c.scale(s,s);c.fillStyle='#02050c';c.fillRect(-26,-3,60,6);for(const x of[-22,-8,8,24])c.fillRect(x,0,3,14);c.fillRect(-20,-34,3,32);c.restore();
  const gx=lx-18.5*s,gy=HZ-36*s;halo(c,gx,gy,40+near*46,GREEN,.55*pulse);halo(c,gx,gy,12+near*8,GREEN,.95);disc(c,gx,gy,2.6+near*2,'#d8ffe9');
  for(let i=0;i<16;i++){const y=HZ+8+i*(7+near*5),w=(5+i*1.6)*s*(.6+.4*Math.sin(t*3+i*1.3));c.fillStyle=`rgba(${GREEN},${(.5-i*.028)*pulse})`;c.fillRect(gx-w/2+Math.sin(t*2+i)*3,y,w,1.6)}
  /* the party left behind on the West Egg lawn */
  if(party){c.fillStyle='#040814';c.beginPath();c.moveTo(-200,HZ+4);c.lineTo(-200,HZ-60);c.lineTo(20,HZ-52);c.lineTo(72,HZ+4);c.fill();
    c.strokeStyle='rgba(220,186,106,.5)';c.lineWidth=.7;c.beginPath();c.moveTo(-6,HZ-74);c.quadraticCurveTo(34,HZ-48,70,HZ-66);c.stroke();
    for(let i=0;i<8;i++){const u=i/7,x=-6+u*76,y=HZ-74+Math.sin(u*Math.PI)*16+u*8+4,col=['255,212,121','255,140,120','150,220,255'][i%3];halo(c,x,y,11,col,.55+.3*Math.sin(t*4+i));disc(c,x,y,2.2,'#fff4d0')}
    for(let i=0;i<26;i++){const q=sfrac(t*.09+sr(i,12)),x=sr(i,13)*120-20+Math.sin(t*2+i)*7;c.fillStyle=['#dcba6a','#f4eedf','#e88c78'][i%3];c.globalAlpha=1-q;c.fillRect(x,HZ-90+q*110,2.4,2.4)}c.globalAlpha=1}
}
/* rowboat seen side on; the rower faces aft. pull 0..1 is the stroke. */
function boat(c,x,y,t,pull,s=1){
  c.save();c.translate(x,y);c.scale(s,s);c.rotate(Math.sin(t*1.6)*.02-pull*.025);
  const cyc=1-pull,lean=(cyc-.5)*26,suit='#efe6cf',shade='#c9bfa6',skin='#e0b08a',hip=[-6,-14],sh=[-6+lean*-1,-48],hx=sh[0]-1,hy=sh[1]-15;
  const grip=[-30+pull*26,-30],oarTip=[30-pull*66,20+Math.sin(pull*Math.PI)*8];
  const oar=(col,w,dy)=>{c.strokeStyle=col;c.lineWidth=w;c.lineCap='round';c.beginPath();c.moveTo(grip[0],grip[1]+dy);c.lineTo(oarTip[0],oarTip[1]+dy);c.stroke();const a=Math.atan2(oarTip[1]-grip[1],oarTip[0]-grip[0]);c.save();c.translate(oarTip[0],oarTip[1]+dy);c.rotate(a);c.fillStyle=col;c.beginPath();c.ellipse(5,0,13,4.2,0,0,TAU);c.fill();c.restore()};
  oar('#5a4630',2.6,-3);
  limb(c,shade,[hip[0],hip[1]],[-28,-30],[-40,-8],11,8,6);
  limb(c,shade,sh,[(sh[0]+grip[0])/2+4,sh[1]+22],[grip[0]+3,grip[1]-3],8,6,4);
  c.fillStyle=suit;c.beginPath();c.moveTo(hip[0]-9,hip[1]+3);c.quadraticCurveTo(sh[0]-13,sh[1]+10,sh[0]-7,sh[1]-4);c.quadraticCurveTo(sh[0]+2,sh[1]-9,sh[0]+9,sh[1]);c.quadraticCurveTo(hip[0]+13,hip[1]-14,hip[0]+9,hip[1]+3);c.closePath();c.fill();
  poly(c,'#e8a7a0',[[sh[0]-5,sh[1]-4],[sh[0]-1,sh[1]+12],[sh[0]+1,sh[1]-5]]);
  disc(c,hx,hy,8,skin);c.fillStyle='#d9a94e';c.beginPath();c.arc(hx,hy-1,8.4,Math.PI*.92,Math.PI*2.18);c.quadraticCurveTo(hx+1,hy-4,hx-8,hy-3);c.fill();
  limb(c,suit,[hip[0]+2,hip[1]],[-22,-31],[-35,-6],12,8.5,6.5);disc(c,-37,-5,3.8,'#3a2a20');
  oar('#b98d52',3.4,0);
  limb(c,suit,[sh[0]+1,sh[1]+3],[(sh[0]+grip[0])/2+8,sh[1]+24],[grip[0]+5,grip[1]+1],9,6.5,4.6);hand(c,skin,grip[0]+1,grip[1],Math.PI*.98,.7,'grip',-1);
  const g=c.createLinearGradient(0,-10,0,18);g.addColorStop(0,'#6b4a2c');g.addColorStop(1,'#140b06');c.fillStyle=g;
  c.beginPath();c.moveTo(-68,-12);c.quadraticCurveTo(0,-3,74,-20);c.quadraticCurveTo(56,16,10,18);c.lineTo(-44,17);c.quadraticCurveTo(-66,8,-68,-12);c.fill();
  c.strokeStyle='#dcba6a';c.lineWidth=1.8;c.beginPath();c.moveTo(-68,-12);c.quadraticCurveTo(0,-3,74,-20);c.stroke();
  c.lineWidth=.8;c.beginPath();c.moveTo(-60,0);c.quadraticCurveTo(0,8,64,-6);c.stroke();
  c.restore();
}
function row(a){
  const P=a.cfg,notes=[];
  for(let b=0;b<P.bars;b++)for(const o of P.pat[b%P.pat.length]){const f=o%1;notes.push({at:4+b*4+o+(f===.5?.13:0),state:0})}
  const bpm=P.music.bpm,end=4+P.bars*4+1;
  let prog=0,hits=0,score=0,combo=0,stroke=-9,time=0,say='',sayAt=-9,wake=[],boatX=94,misses=0;
  const gain=1/(notes.length*.8),beatNow=()=>a.beats();
  const judge=(word,col)=>{say=word;sayAt=time;judge.col=col};
  return{
    peek:()=>({notes,prog}),
    down(){
      const b=beatNow(),win=.2*bpm/60;let best=null;
      for(const n of notes)if(!n.state&&Math.abs(n.at-b)<win&&(!best||Math.abs(n.at-b)<Math.abs(best.at-b)))best=n;
      stroke=time;a.sfx('oar');
      if(!best){combo=0;prog=Math.max(0,prog-gain*.5);judge('Splash','#ff9d95');return}
      const off=Math.abs(best.at-b)*60/bpm,perfect=off<.09;best.state=1;hits++;combo++;score+=perfect?1:.75;prog+=gain*(perfect?1.08:.9);judge(perfect?'Perfect':'Good',perfect?'#7dffba':'#f4e6b8');wake.push({t:0})},
    update(dt){
      time+=dt;const b=beatNow();
      for(const n of notes)if(!n.state&&b-n.at>.2*bpm/60){n.state=2;combo=0;misses++;prog=Math.max(0,prog-gain*.7);judge('Missed','#ff9d95')}
      if(b>4)prog=Math.max(0,prog-P.current*dt);
      wake=wake.filter(w=>(w.t+=dt)<1.4);boatX+=(94+Math.min(1,prog)*146-boatX)*Math.min(1,dt*3);
      if(prog>=1||b>end){
        const acc=score/Math.max(1,hits+misses);
        if(prog>=.92)a.win(acc>.9?3:acc>.75?2:1,'You reach for it, and for once it is there. '+Math.round(acc*100)+' per cent in time.');
        else a.lose('The current carried you back with the light still out of reach. Tap as each pearl crosses the gold ring.');
      }
    },
    draw(c,t){
      const b=beatNow(),k=Math.min(1,prog),since=time-stroke,pull=since<.42?Math.sin(Math.min(1,since/.42)*Math.PI/2):Math.max(0,1-(since-.42)*2.6);
      scene(c,t,k,true);
      for(const w of wake){c.strokeStyle=`rgba(190,215,255,${.55*(1-w.t/1.4)})`;c.lineWidth=1.2;c.beginPath();c.ellipse(boatX-20-w.t*50,416,10+w.t*34,2.5+w.t*6,0,0,TAU);c.stroke()}
      c.save();c.globalAlpha=.25;c.translate(0,832);c.scale(1,-1);boat(c,boatX,416,t,pull,1.25);c.restore();
      boat(c,boatX,412+Math.sin(t*1.9)*2,t,pull,1.25);
      if(P.fog){for(let i=0;i<9;i++){const x=sfrac(sr(i,21)+t*(.012+.008*sr(i,22)))*620-130;halo(c,x,330+sr(i,23)*170,80,'190,200,225',.16)}}
      a.bar(20,54,320,9,k,'#4fd895');a.text(k<1?Math.round((1-k)*100)+' yards of dark water left':'There',180,76,{size:12,color:'#bfe9d2'});
      if(combo>2)a.text(combo+' in a row',180,96,{size:13,color:'#dcba6a',weight:600});
      /* the band's beat: pearls run into the gold ring */
      a.panel(14,TRACK-34,332,68,{fill:'rgba(3,7,18,.82)',stroke:'rgba(220,186,106,.55)',r:34});
      c.strokeStyle='rgba(220,186,106,.25)';c.lineWidth=1;c.beginPath();c.moveTo(HIT,TRACK);c.lineTo(336,TRACK);c.stroke();
      const beatGlow=Math.max(0,1-sfrac(b)*3);
      halo(c,HIT,TRACK,34+beatGlow*10,'220,186,106',.25+beatGlow*.3);c.strokeStyle='#dcba6a';c.lineWidth=3;c.beginPath();c.arc(HIT,TRACK,20+beatGlow*2,0,TAU);c.stroke();c.lineWidth=1;c.beginPath();c.arc(HIT,TRACK,26,0,TAU);c.stroke();
      for(const n of notes){if(n.state===1)continue;const x=HIT+(n.at-b)*PX*.62;if(x<34||x>336)continue;c.globalAlpha=n.state===2?.25:P.fog?sclamp((x-150)/80)+.06:1;halo(c,x,TRACK,20,GREEN,.5);disc(c,x,TRACK,11,'#d9ffe9');disc(c,x-3,TRACK-3,3.4,'#fff');c.globalAlpha=1}
      if(b<4)a.text(b<0?'Listen':'Ready… '+(4-Math.floor(Math.max(0,b))),180,210,{size:26,kind:'display',color:'#f4e6b8'});
      if(time-sayAt<.6)a.text(say,HIT+14,TRACK-52-(time-sayAt)*18,{size:15,weight:600,color:judge.col,alpha:1-(time-sayAt)/.6});
      a.text('Tap anywhere as each pearl reaches the ring',180,620,{size:12,color:'#9fb0d0'});
    }
  };
}
ARCADE.add('gatsby',{
  title:'Boats Against the Current',sub:'The green light is just across the bay. Keep stroke with the band.',
  colors:{accent:'#dcba6a',ink:'#f4eedf',dim:'#b9b6a6',panel:'rgba(6,10,24,.92)',bg:'#02040d'},
  how:'Tap anywhere each time a pearl reaches the gold ring. Every good stroke brings the light closer; the current takes it back.',
  winWord:'So we beat on',loseWord:'Borne back',
  music:{file:'gatsby84',credit:"Dispersion Relation",bpm:84,swing:.26,parts:[
    {seq:'c2 . g2 . a1 . e2 . d2 . a2 . g1 . d2 .',wave:'triangle',vol:.3,cut:800,len:1.5},
    {seq:'. . e4+g4+c5 . . . e4+g4+c5 . . . f4+a4+c5 . . . f4+b4+d5 .',wave:'triangle',vol:.06,cut:2400,len:.7},
    {seq:'e5 - g5 . a5 g5 e5 . c5 - e5 . d5 - - . f5 - a5 . c6 a5 f5 . g5 f5 d5 b4 c5 - - . g5 e5 c5 . a4 c5 e5 . d5 . f#5 a5 g5 - - . e5 - d5 c5 b4 . d5 . c5 - - - . . g4 a4',wave:'square',vol:.055,cut:1900,len:.85}],
    drums:'k.h.s.h.k.h.s.hh'},
  notes:['On a hot afternoon Tom comes in carrying gin rickeys clicking with ice: gin, lime and soda.',
    'Gatsby’s bar serves champagne in glasses bigger than finger bowls. Champagne gets its bubbles from a second fermentation in the bottle.',
    'At the Plaza, Daisy offers to make mint juleps: bourbon, sugar and fresh mint over crushed ice.',
    'Showing Daisy his house, Gatsby pours Chartreuse from a cupboard: a herbal liqueur still made to a recipe held by Carthusian monks.',
    'A highball is a spirit lengthened with something fizzy in a tall glass. It was the everyday drink of the Jazz Age.'],
  levels:[
    {name:'Across the bay',brief:'A calm night. Find the beat and pull steadily.',music:{bpm:84,file:'gatsby84'},bars:11,pat:[[0,1,2,3]],current:.004},
    {name:'The party behind you',brief:'The orchestra has quickened and the current is picking up.',music:{bpm:104,file:'gatsby104'},bars:13,pat:[[0,1,2,3],[0,1,2,2.5,3]],current:.008},
    {name:'Jazz time',brief:'Syncopation. Not every stroke lands on the beat: listen for the push.',music:{bpm:100,file:'gatsby100'},bars:13,pat:[[0,1.5,2,3],[0,1,2.5,3.5]],current:.009},
    {name:'Fog of memory',brief:'Mist rolls in and the pearls fade before they reach you. Keep the time in your head.',music:{bpm:96,file:'gatsby96'},bars:13,fog:true,pat:[[0,1,2,3],[0,1,2,3],[0,2,3]],current:.009},
    {name:'Against the current',brief:'Fast water, fast band. The orgastic future recedes, so row harder.',music:{bpm:116,file:'gatsby116'},bars:16,pat:[[0,1,2,3],[0,.5,1,2,3],[0,1,2,2.5,3],[0,1.5,2,3,3.5]],current:.012}],
  cover(c,t){scene(c,t,.35,true);boat(c,110,548+Math.sin(t*1.7)*2,t,(Math.sin(t*2.4)+1)/2,1.2)},
  make:row
});
})();
