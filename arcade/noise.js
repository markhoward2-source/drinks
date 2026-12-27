/* The Airborne Event: drive the station wagon out ahead of the cloud; the newest bulletin is the one that counts. */
(()=>{
const LANES=[104,180,256],NAMES=['LEFT','CENTRE','RIGHT'],rnd=n=>Math.random()*n|0;
function road(c,t,scroll,far){
  c.fillStyle=far?'#cdd9d4':'#dbe5e0';c.fillRect(-200,-200,760,1040);
  for(let i=0;i<26;i++){const side=i%2,x=side?310+sr(i,1)*70:-20+sr(i,1)*70,y=((sr(i,2)*900+scroll)%900)-150,k=sr(i,3);if(k<.5){disc(c,x,y,9+k*14,'#7aa58c');disc(c,x-3,y-4,5+k*8,'#93bca2')}else{c.fillStyle=['#e8e2d0','#d8b8b0','#b8c8d8'][i%3];c.fillRect(x-14,y-18,28,36);c.fillStyle='#7a8a90';c.fillRect(x-14,y-18,28,6)}}
  c.fillStyle='#56646a';c.fillRect(62,-200,236,1040);c.fillStyle='#e8ece8';c.fillRect(62,-200,4,1040);c.fillRect(294,-200,4,1040);
  for(const x of[142,218])for(let y=(scroll%46)-200;y<700;y+=46){c.fillStyle='rgba(240,244,238,.75)';c.fillRect(x-2,y,4,24)}
}
function car(c,x,y,col,wagon,tilt,t){
  c.save();c.translate(x,y);c.rotate(tilt);const R=(f,a,b,w,h,r)=>{c.fillStyle=f;c.beginPath();c.roundRect(a,b,w,h,r);c.fill()};
  R('rgba(0,0,0,.28)',-21,-32,46,76,12);for(const[a,b]of[[-24,-28],[18,-28],[-24,20],[18,20]])R('#14181a',a,b,6,16,2);
  R(col,-21,-37,42,74,11);R('#1d2c34',-16,-18,32,13,4);
  if(wagon){R('rgba(255,255,255,.5)',-15,-2,30,30,4);for(const a of[-10,0,10])line(c,'#6a5a40',1.6,a,0,a,26);R('#c9a46a',-11,4,13,12,2);R('#8a6a9a',1,10,10,13,3);R('#1d2c34',-15,29,30,5,2);for(const s of[-1,1])line(c,'#8a5a30',4,s*19,-8,s*19,30)}else R('#1d2c34',-15,13,30,11,4);
  R('#fff6c8',-18,-36,8,4,1);R('#fff6c8',10,-36,8,4,1);R('#d8384a',-18,33,8,4,1);R('#d8384a',10,33,8,4,1);c.restore();
}
function cloud(c,t,y,stage){
  const cols=stage===0?['#b9bcc4','#9a9da8','#d0d0d8']:stage===1?['#3a3640','#22202a','#565060']:['#2a1c30','#140e1a','#5a2a4a'];
  c.fillStyle=cols[1];c.fillRect(-200,y+50,760,500);
  for(let i=0;i<34;i++){const x=-40+(i*37)%440+Math.sin(t*.9+i)*9,yy=y+sr(i,4)*64+Math.sin(t*1.3+i*2)*6,r=22+sr(i,5)*30;disc(c,x,yy,r,cols[i%3])}
  if(stage===2){halo(c,120,y+60,90,'200,60,110',.3+.15*Math.sin(t*3));halo(c,268,y+80,70,'120,200,120',.22)}
}
function drive(a){
  const P=a.cfg;let lane=1,x=LANES[1],gap=1,dist=0,time=0,scroll=0,cars=[],nextCar=1,gate=null,nextGate=3,hit=0,radio='Stay tuned.',radioT=2,stage=0,obeyed=0,missed=0,drag=null;
  const say=(s,d=4)=>{radio=s;radioT=d;a.sfx('click')};
  const shift=d=>{const n=Math.max(0,Math.min(2,lane+d));if(n!==lane){lane=n;a.sfx('whoosh')}};
  return{
    peek:()=>({lane,cars,gate,gap,dist}),
    down(px,py){drag={x:px,done:false}},
    move(px){if(drag&&!drag.done&&Math.abs(px-drag.x)>30){shift(Math.sign(px-drag.x));drag.done=true}},
    up(px){if(drag&&!drag.done)shift(px<x-12?-1:px>x+12?1:0);drag=null},
    update(dt){
      time+=dt;radioT-=dt;hit=Math.max(0,hit-dt);
      const speed=P.speed*(hit>0?.45:1);scroll+=speed*dt;dist+=speed*dt;x+=(LANES[lane]-x)*Math.min(1,dt*12);
      const s=Math.min(2,Math.floor(dist/P.dist*3));if(s>stage){stage=s;say(['','BULLETIN: it is now called a black billowing cloud.','BULLETIN: officials now say AIRBORNE TOXIC EVENT.'][s],3.5);a.sfx('siren')}
      gap=Math.min(1,gap+dt*.012-(hit>0?dt*.1:0));
      nextCar-=dt;if(nextCar<=0){const l=rnd(3);if(!cars.some(k=>k.y<60&&k.l!==l&&k.y>-140))cars.push({l,y:-90,v:speed*(.35+Math.random()*.2),col:['#c22f5c','#0d6d62','#2b5d8a','#caa02c','#e8e8e0'][rnd(5)]});nextCar=P.traffic*(.8+Math.random()*.6)}
      for(const k of cars){k.y+=(speed-k.v)*dt;if(!k.gone&&Math.abs(k.y-452)<64&&Math.abs(LANES[k.l]-x)<38){k.gone=true;hit=1.1;gap-=.16;a.sfx('thud')}}
      cars=cars.filter(k=>k.y<760);
      nextGate-=dt;
      if(!gate&&nextGate<=0&&dist<P.dist-speed*4){gate={y:-120,l:rnd(3),revised:false,done:false};say('RADIO: evacuees, take the '+NAMES[gate.l]+' lane at the checkpoint.')}
      if(gate){gate.y+=speed*dt;
        if(!gate.revised&&gate.y>P.reviseAt&&Math.random()<P.revise){const old=gate.l;gate.l=(gate.l+1+rnd(2))%3;say('CORRECTION: not the '+NAMES[old]+' lane. Use the '+NAMES[gate.l]+' lane.');a.sfx('bad')}
        if(gate.y>P.reviseAt)gate.revised=true;
        if(!gate.done&&gate.y>=452){gate.done=true;if(lane===gate.l){obeyed++;gap=Math.min(1,gap+.08);a.sfx('good')}else{missed++;gap-=.24;say('Wrong lane. You lose time at the roadblock.',2);a.sfx('horn')}}
        if(gate.y>700){gate=null;nextGate=P.every}}
      if(gap<=0){a.lose('The cloud rolled over the station wagon. Watch for corrections: only the newest bulletin counts.');return}
      if(dist>=P.dist){a.win(missed===0&&gap>.7?3:gap>.35?2:1,P.done+(obeyed?' Checkpoints passed cleanly: '+obeyed+'.':''))}
    },
    draw(c,t){
      road(c,t,scroll,stage>0);
      if(gate){const gy=gate.y;c.fillStyle='rgba(20,28,32,.85)';c.fillRect(56,gy-34,248,10);for(let i=0;i<3;i++){c.fillStyle='#14201f';c.fillRect(LANES[i]-30,gy-52,60,22);a.text(NAMES[i],LANES[i],gy-40,{size:9,weight:700,color:'#e8ece8'});for(let k=0;k<6;k++){c.fillStyle=k%2?'#c22f5c':'#f4f4ee';c.fillRect(LANES[i]-33+k*11,gy-4,11,7)}}}
      for(const k of cars)car(c,LANES[k.l],k.y,k.col,false,k.gone?Math.sin(t*22)*.18:0,t);
      car(c,x,452,'#3f7f6a',true,(LANES[lane]-x)*.004+(hit>0?Math.sin(t*26)*.14:0),t);
      cloud(c,t,484+gap*116,stage);
      if(hit>0){c.fillStyle=`rgba(194,47,92,${hit*.22})`;c.fillRect(-200,-200,760,1040)}
      c.fillStyle='rgba(238,246,243,.92)';c.beginPath();c.roundRect(12,45,336,68,12);c.fill();a.bar(20,52,320,10,dist/P.dist,'#0d6d62');a.text('To the scout camp',180,73,{size:11,color:'#12312e',weight:700});
      a.bar(20,82,320,10,gap,gap>.35?'#56646a':'#c22f5c');a.text('Distance from the cloud',180,103,{size:11,color:'#12312e',weight:700});
      if(radioT>0){const fix=radio.startsWith('CORRECTION');a.panel(20,114,320,52,{fill:fix?'rgba(194,47,92,.97)':'rgba(14,36,34,.95)',stroke:'#fff',r:6});a.text(radio,180,radio.length>44?131:141,{size:13.5,weight:700,color:'#fff',maxW:300})}
      a.text('Swipe or tap left and right to change lanes',180,626,{size:12,color:'#fff',weight:600});
    }
  };
}
ARCADE.add('noise',{
  title:'The Airborne Event',sub:'A tank car has ruptured. The radio knows what to do, then knows something else.',
  colors:{accent:'#c22f5c',ink:'#12312e',dim:'#4a6662',panel:'rgba(240,246,243,.97)',line:'rgba(20,60,55,.3)',bg:'#dbe5e0',on:'#fff',bad:'#9c1f45'},
  veil:'rgba(235,242,239,.82)',
  how:'Swipe left or right to change lanes. Dodge the traffic, and be in the lane the latest bulletin names when you reach each checkpoint.',
  winWord:'Out of range',loseWord:'Exposed',
  music:{file:'noise',credit:"Industrial Cinematic",bpm:128,parts:[
    {seq:'a2 a2 . a2 . a2 . a2 a2 a2 . a2 . a2 . a2 f2 f2 . f2 . f2 . f2 g2 g2 . g2 . g2 . g2',wave:'square',vol:.09,cut:600,len:.7},
    {seq:'e5 . . . e5 . . . . . . . . . . . f5 . . . f5 . . . . . . . . . . . . . . . . . . . a4 . c5 . e5 . . . . . . . . . . . . . . .',wave:'sine',vol:.08,len:.6},
    {seq:'a3+c4 - - - - - - - - - - - - - - - f3+a3 - - - - - - - g3+b3 - - - - - - -',wave:'sawtooth',vol:.03,cut:900,attack:.3,len:1}],
    drums:'k.h.s.h.k.hks.h.'},
  notes:['In Australia one standard drink is 10 grams of pure alcohol, whatever the glass looks like.',
    'To find the grams in a drink, multiply millilitres by the alcohol percentage, then by 0.789.',
    'American “proof” is simply twice the percentage: an 80 proof spirit is 40 per cent alcohol.',
    'A full-strength beer in a 375 ml can at 4.8 per cent holds about 1.4 standard drinks.',
    'A 750 ml bottle of wine at 13 per cent holds nearly eight standard drinks.'],
  levels:[
    {name:'A feathery plume',brief:'Probably nothing. Still, the family is in the station wagon.',dist:5200,speed:210,traffic:1.5,every:4,revise:0,reviseAt:240,done:'You watch the plume from a safe distance.'},
    {name:'Sirens',brief:'Evacuate, says the siren. Checkpoints name the lane they want.',dist:6500,speed:240,traffic:1.3,every:3,revise:.25,reviseAt:120,done:'The sirens fade behind you.'},
    {name:'Corrections',brief:'The bulletins have begun correcting themselves.',dist:7800,speed:265,traffic:1.15,every:2.4,revise:.6,reviseAt:160,done:'You followed the last word, which was the right one.'},
    {name:'Night traffic',brief:'Everyone is on the road at once.',dist:9200,speed:285,traffic:.85,every:2.2,revise:.55,reviseAt:200,done:'Camp lights ahead, and volunteers with clipboards.'},
    {name:'The event',brief:'Black, billowing and faster than announced. Trust only the newest voice.',dist:11000,speed:315,traffic:.8,every:1.8,revise:.75,reviseAt:240,done:'Out from under it. The radio has moved on to sunsets.'}],
  cover(c,t){road(c,t,t*120,false);car(c,180,560,'#3f7f6a',true,Math.sin(t*2)*.03,t);cloud(c,t,610,2)},
  make:drive
});
})();
