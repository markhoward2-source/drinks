/* The Crossing: ration water and horse across the waste. No guns, only distance. */
(()=>{
const rnd=(a,b)=>a+Math.floor(Math.random()*(b-a+1));
function land(c,t,scroll,dayT,night){
  const d=sclamp(dayT),sky=night?['#05030c','#14102a','#2a1c3a']:['#2a0d18','#8a2118','#e2632a','#f4b256'];
  c.fillStyle=vgrad(c,-200,320,...sky);c.fillRect(-200,-200,760,560);
  if(night){for(let i=0;i<90;i++){c.globalAlpha=.3+.7*Math.abs(Math.sin(t*.7+i));disc(c,sr(i,1)*560-100,sr(i,2)*300-40,.4+sr(i,3),'#f4ecd8')}c.globalAlpha=1;halo(c,80,150,60,'200,210,255',.4);disc(c,80,150,17,'#e8ecf8')}
  else{const sx=40+d*280,sy=250-Math.sin(.15+d*2.84)*140;halo(c,sx,sy,110,'255,150,60',.6);disc(c,sx,sy,30,'#ff6a2c');disc(c,sx,sy,22,'#ffb056')}
  const ridge=(base,amp,speed,col,seed)=>{c.fillStyle=col;c.beginPath();c.moveTo(-200,420);const off=scroll*speed;for(let x=-200;x<=560;x+=20){const u=Math.floor((x+off)/90),f=((x+off)%90+90)%90/90,h=sr(u,seed)*amp,n=sr(u+1,seed)*amp,m=f<.3?h:f>.7?n:h+(n-h)*(f-.3)/.4;c.lineTo(x,base-m)}c.lineTo(560,420);c.fill()};
  ridge(300,84,.2,night?'#1a1024':'#6a1f1a',3);ridge(330,46,.45,night?'#100a18':'#3a0f10',7);
  c.fillStyle=vgrad(c,318,640,night?'#23182a':'#a8552a',night?'#0e0a14':'#4a1e12',night?'#07050b':'#1c0a08');c.fillRect(-200,320,760,520);
  for(let i=0;i<50;i++){const x=sfrac(sr(i,5)-scroll*(.0012+.001*sr(i,6)))*520-80,y=334+sr(i,7)*120;disc(c,x,y,1+sr(i,8)*2,night?'rgba(200,190,230,.25)':'rgba(255,200,140,.35)')}
  for(let i=0;i<4;i++){const x=sfrac(sr(i,9)-scroll*.0016)*640-140,h=30+sr(i,10)*34,y=352+sr(i,11)*16,k='#140506';line(c,k,7,x,y,x,y-h);line(c,k,4.5,x,y-h*.45,x-11,y-h*.5);line(c,k,4.5,x-11,y-h*.5,x-11,y-h*.78);line(c,k,4.5,x,y-h*.3,x+10,y-h*.36);line(c,k,4.5,x+10,y-h*.36,x+10,y-h*.62)}
}
function rider(c,t,moving,night,tired){
  c.fillStyle='rgba(20,4,2,.45)';c.beginPath();c.ellipse(184,375,78,7,0,0,TAU);c.fill();
  c.save();c.translate(180,372);c.scale(1.05,1.05);c.translate(0,-72);
  const col=night?'#06040a':'#140604',phi=moving?t*(tired?1.5:2.3):.12;
  c.save();c.translate(1.9,-1.6);horseAndRider(c,t,phi,night?'#8e86b8':'#ffb060',night?'#8e86b8':'#ffb060');c.restore();horseAndRider(c,t,phi,col,col);c.restore();
}
function cross(a){
  const P=a.cfg;let gone=0,water=P.water,horse=10,day=1,busy=null,scroll=0,time=0,log='Day one. The wells marked on the strip may or may not be dry.',dayT=.12,dust=[];
  const wells=P.wells.map(([at,p])=>({at,full:Math.random()<p,seen:false}));
  const ACTS={
    ride:{name:'Ride',sub:'8 leagues · water 2 · horse 2',go:8,w:2,h:2},
    hard:{name:'Ride hard',sub:'13 leagues · water 3 · horse 4',go:13,w:3,h:4},
    rest:{name:'Rest',sub:'water 1 · horse +3',go:0,w:1,h:-3},
    dig:{name:'Dig for water',sub:'may find water · horse 1',go:0,w:0,h:1},
    night:{name:'Ride by night',sub:'7 leagues · water 1 · may stumble',go:7,w:1,h:2}};
  const act=k=>{
    if(busy)return;const A=ACTS[k];let note='';
    if(k==='dig'){const got=Math.random()<P.dig?rnd(3,6):0;water=Math.min(10,water+got);note=got?'Seep water under the sand: +'+got+'.':'You dig until dusk and find only dry grit.';a.sfx(got?'drip':'thud')}
    if(k==='night'&&Math.random()<.22){horse-=2;note='The horse stumbles in the dark.';a.sfx('thud')}
    water-=A.w;horse=Math.min(10,horse-A.h);
    const from=gone;gone+=A.go;
    for(const w of wells)if(!w.seen&&w.at>from&&w.at<=gone){w.seen=true;if(w.full){water=Math.min(10,Math.max(0,water)+5);note='A tinaja holding rainwater: +5.';a.sfx('bell')}else note='The well at league '+w.at+' is dry and stinking.'}
    if(!note&&Math.random()<P.storm){water-=1;note='A dust storm. You lose a day’s margin and some water.';a.sfx('whoosh')}
    busy={k,t:0,go:A.go};log=note||{ride:'A long day under a white sky.',hard:'You push the horse until it lathers.',rest:'You lie in the shade of the animal and sleep.',dig:note,night:'Cold stars, and the ground pale enough to read.'}[k];
  };
  const finish=()=>{
    busy=null;
    if(gone>=P.dist){const spare=(P.days-day)/P.days;a.win(horse>=4&&water>=3?3:horse+water>=5?2:1,P.done+' Day '+day+' of '+P.days+', horse '+Math.max(0,horse)+', water '+Math.max(0,water)+'.');return}
    if(water<=0){a.lose('The water gave out. Dig or make for a well before the skins run low: never start a day’s ride on your last mouthful.');return}
    if(horse<=0){a.lose('The horse lay down and would not rise. A day’s rest is cheaper than walking.');return}
    if(day>=P.days){a.lose('Too slow: the season has turned against you, '+Math.round(P.dist-gone)+' leagues short.');return}
    day++;
  };
  return{
    peek:()=>({gone,water,horse,day,busy,wells}),
    down(){},
    update(dt){
      time+=dt;
      if(busy){busy.t+=dt;dayT=.12+Math.min(1,busy.t/1.7)*.76;if(busy.go){scroll+=busy.go*14*dt;if(Math.random()<dt*14){dust.push({x:150+Math.random()*20,y:366+Math.random()*8,t:0})}if(Math.floor(busy.t*(busy.k==='hard'?5:3.4))!==Math.floor((busy.t-dt)*(busy.k==='hard'?5:3.4)))a.sfx('hoof')}if(busy.t>=1.7){finish();dayT=.12}}
      dust=dust.filter(d=>(d.t+=dt)<.9);for(const d of dust){d.x-=90*dt;d.y-=14*dt}
    },
    draw(c,t){
      const night=busy?.k==='night';land(c,t,scroll,dayT,night);
      for(const d of dust)disc(c,d.x,d.y,3+d.t*16,`rgba(255,190,130,${.3*(1-d.t/.9)})`);
      if(busy&&(busy.k==='rest'||busy.k==='dig')){c.save();c.globalAlpha=1;rider(c,0,false,night,false);c.restore();if(busy.k==='dig'){for(let i=0;i<14;i++){const q=sfrac(busy.t*1.6+sr(i,3));disc(c,250+(sr(i,4)-.5)*60*q,376-Math.sin(q*Math.PI)*34,2.4,'#c98a5a')}}else a.text('z z z',226,262-Math.sin(t*2)*4,{size:17,color:'#ffe2b8',weight:700})}
      else rider(c,t,!!busy,night,horse<4);
      /* the route strip */
      a.panel(14,52,332,52,{r:10,fill:'rgba(20,6,6,.88)'});const X=v=>30+Math.min(1,v/P.dist)*300;line(c,'rgba(255,210,160,.35)',3,30,78,330,78);line(c,'#ffb056',3,30,78,X(gone),78);
      for(const w of wells){const x=X(w.at);disc(c,x,78,5.5,w.seen?(w.full?'#6ab8d8':'#6a4a3a'):'#2a120c');c.strokeStyle='#8ad0ec';c.lineWidth=1.6;c.beginPath();c.arc(x,78,5.5,0,TAU);c.stroke()}
      poly(c,'#ffe2b8',[[X(gone)-6,64],[X(gone)+6,64],[X(gone),73]]);a.text(Math.round(Math.max(0,P.dist-gone))+' leagues to go · day '+day+' of '+P.days,180,95,{size:11,color:'#ffd8b0'});
      a.text('Water',20,423,{size:12,align:'left',weight:700,color:'#bfe4f4'});a.bar(70,416,270,14,water/10,water>3?'#3f93bd':'#d8483a',Math.max(0,water)+' / 10');
      a.text('Horse',20,445,{size:12,align:'left',weight:700,color:'#f4d6b0'});a.bar(70,438,270,14,horse/10,horse>3?'#b07a3a':'#d8483a',Math.max(0,horse)+' / 10');
      a.panel(14,460,332,44,{r:8,fill:'rgba(20,6,6,.8)',stroke:null});a.text(log,180,log.length>50?474:483,{size:12.5,color:'#ffe8cc',maxW:312,lh:1.3});
      const list=P.night?['ride','hard','rest','dig','night']:['ride','hard','rest','dig'];
      list.forEach((k,i)=>{const A=ACTS[k],wide=k==='night';a.btn(A.name,wide?14:14+(i%2)*169,512+Math.floor(i/2)*(P.night?38:48),wide?332:163,P.night?34:44,()=>act(k),{off:!!busy,sub:A.sub,size:13,sound:null,fill:'rgba(38,12,8,.94)'})});
    }
  };
}
ARCADE.add('meridian',{
  title:'The Crossing',sub:'A horse, a few skins of water, and a country that does not care.',
  colors:{accent:'#ff9a4a',ink:'#ffead2',dim:'#e0b08c',panel:'rgba(28,9,8,.94)',bg:'#14060a',on:'#2a0c04'},
  how:'Choose how to spend each day. Keep water and horse above nothing and reach the far side in time. Rings on the strip are wells.',
  winWord:'You made the far side',loseWord:'The desert keeps you',
  music:{file:'meridian',credit:"Lost Frontier",bpm:66,parts:[
    {seq:'e2 - - - - - - - b1 - - - - - - - c2 - - - - - - - d2 - - - b1 - - -',wave:'sawtooth',vol:.11,cut:300,len:1},
    {seq:'e3 . b3 . g3 . . . e3 . c4 . g3 . . . e3 . a3 . f#3 . . . d3 . a3 . f#3 . . .',wave:'triangle',vol:.14,cut:1600,len:2.2},
    {seq:'. . . . . . . . . . . . . . . . b4 - - - d5 - c5 b4 - - - - . . . . . . . . . . . . . . . . . . a4 - - g4 f#4 - e4 - - - . . . . . .',wave:'sine',vol:.08,vib:.014,attack:.2,len:1}],
    drums:'t...........t.......c...........'},
  notes:['Mezcal is distilled from agave whose hearts are usually roasted in earth pits, which gives the smoke.',
    'Pulque is not distilled at all: it is the sap of the agave, fermented, milky and faintly sour.',
    'Sotol comes from the desert spoon, a spiky plant of northern Mexico and Texas that is not an agave.',
    'Tequila is a kind of mezcal that must be made from blue agave in set regions of Mexico.',
    'Bacanora, a mezcal of Sonora, was banned for most of the twentieth century and made quietly anyway.'],
  levels:[
    {name:'To the river',brief:'A short road to learn what a day costs.',dist:34,days:9,water:10,dig:.85,storm:0,wells:[[18,1]],done:'Cottonwoods, and the sound of water.'},
    {name:'The salt flats',brief:'Farther, and one of the wells may be dry.',dist:52,days:12,water:10,dig:.75,storm:.08,wells:[[16,.8],[36,.7]],done:'The white ground ends at last.'},
    {name:'The sierra',brief:'Storms come off the mountains. Keep something in reserve.',dist:70,days:17,water:9,dig:.7,storm:.12,wells:[[20,.7],[42,.6],[60,.7]],done:'Pines, and cold air.'},
    {name:'Night riding',brief:'By night you spare the water, but the ground is treacherous.',dist:88,days:20,water:9,dig:.65,storm:.1,night:true,wells:[[24,.65],[50,.65],[74,.65]],done:'Dawn finds you at the presidio gate.'},
    {name:'The waste',brief:'The longest road. Little water under the sand and few wells to trust.',dist:120,days:27,water:10,dig:.62,storm:.11,night:true,wells:[[22,.7],[48,.6],[76,.6],[100,.65]],done:'You come out of it alive, which is not a small thing.'}],
  cover(c,t){land(c,t,t*26,.62,false);c.save();c.translate(0,190);rider(c,t,true,false,false);c.restore()},
  make:cross
});
})();
