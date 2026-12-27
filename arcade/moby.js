/* The Three-Day Chase: steer the whaleboat, dodge the White Whale, strike when he surfaces. */
(()=>{
const rnd=(a,b)=>a+Math.random()*(b-a),PAPER='#e8e2cf';
function sea(c,t,storm){
  c.fillStyle=storm?vgrad(c,-200,840,'#10222b','#0a1820','#050c12'):vgrad(c,-200,840,'#1b4a58','#123442','#0a202c');c.fillRect(-200,-200,760,1040);
  c.lineCap='round';
  /* woodcut swell: rows of short carved arcs */
  for(let row=0;row<30;row++){const y=-60+row*28;for(let i=0;i<8;i++){const x=sfrac(sr(row,i)+t*(storm?.05:.018)*(row%2?1:.7))*520-80,w=9+sr(i,row+40)*16,a=(storm?.22:.13)+.08*Math.sin(t*1.4+row+i*2);
    c.strokeStyle=`rgba(216,228,214,${a})`;c.lineWidth=1.3;c.beginPath();c.moveTo(x-w,y+4);c.quadraticCurveTo(x,y-5,x+w,y+4);c.stroke();c.lineWidth=.7;c.beginPath();c.moveTo(x-w*.6,y+9);c.quadraticCurveTo(x,y+2,x+w*.6,y+9);c.stroke()}}
  if(storm){c.strokeStyle='rgba(200,220,235,.22)';c.lineWidth=1;for(let i=0;i<60;i++){const x=sfrac(sr(i,51)+t*.22)*520-80,y=sfrac(sr(i,52)+t*1.1)*760-60;c.beginPath();c.moveTo(x,y);c.lineTo(x-7,y+17);c.stroke()}}
}
/* the White Whale seen from above, facing right, about 200 long */
function whale(c,t,harpoons,alpha){
  c.save();c.globalAlpha*=alpha;const sw=Math.sin(t*3.2);
  c.fillStyle='#dcd8c8';c.beginPath();c.moveTo(-62,-10);c.quadraticCurveTo(-86,-6+sw*7,-96,-30+sw*13);c.quadraticCurveTo(-100,-4+sw*12,-88,sw*11);c.quadraticCurveTo(-100,8+sw*12,-96,32+sw*13);c.quadraticCurveTo(-84,8+sw*7,-62,10);c.fill();
  for(const d of[-1,1]){c.fillStyle='#cfcab8';c.beginPath();c.moveTo(20,d*26);c.quadraticCurveTo(8,d*(52+sw*3),-20,d*(50+sw*4));c.quadraticCurveTo(-4,d*40,0,d*26);c.fill()}
  const g=c.createLinearGradient(0,-34,0,34);g.addColorStop(0,'#b9b5a6');g.addColorStop(.3,'#f1ede0');g.addColorStop(.62,'#fbf8ee');g.addColorStop(1,'#a7a395');
  c.fillStyle=g;c.beginPath();c.moveTo(-66,-9+sw*4);c.bezierCurveTo(-40,-24,0,-36,58,-31);c.bezierCurveTo(100,-28,106,28,58,31);c.bezierCurveTo(0,36,-40,24,-66,9+sw*4);c.closePath();c.fill();
  c.strokeStyle='rgba(110,104,88,.55)';c.lineWidth=.9;for(let i=0;i<8;i++){const x=40+i*6.4;c.beginPath();c.moveTo(x,-22+sr(i,3)*8);c.quadraticCurveTo(x-6,0,x+sr(i,4)*4,20-sr(i,5)*8);c.stroke()}
  for(let i=0;i<9;i++){const x=-44+sr(i,7)*80,y=-20+sr(i,8)*40;line(c,'rgba(110,104,88,.45)',.8,x,y,x+10+sr(i,9)*12,y+sr(i,10)*6-3)}
  disc(c,52,-23,2.2,'#22201a');disc(c,52,23,2.2,'#22201a');disc(c,76,0,3,'#8d897a');
  for(let i=0;i<harpoons;i++){const x=-24+i*22,y=(i%2?1:-1)*(8+i*2),d=i%2?1:-1;line(c,'#6a4a2a',2.4,x,y,x-24,y+d*30);disc(c,x,y,2.4,'#7a1c14');c.strokeStyle='#c9b48a';c.lineWidth=.8;c.beginPath();c.moveTo(x-24,y+d*30);c.quadraticCurveTo(x-60,y+d*42,x-86,y+d*26+sw*6);c.stroke()}
  c.restore();
}
function whaleboat(c,x,y,ang,t,rowing,hurt){
  c.save();c.translate(x,y);c.rotate(ang);
  const beat=rowing?Math.sin(t*7):.1;
  for(let i=0;i<4;i++){const ox=-16+i*9.5,d=i%2?1:-1,sw=beat*.45*d;c.save();c.translate(ox,d*9);c.rotate(sw);line(c,'#c8a26a',1.6,0,-d*4,-3,d*23);c.fillStyle='#d9b77c';c.beginPath();c.ellipse(-3.4,d*25,2.2,5,.12*d,0,TAU);c.fill();c.restore()}
  c.fillStyle='#2b170c';c.beginPath();c.moveTo(36,0);c.quadraticCurveTo(12,-16,-22,-11);c.quadraticCurveTo(-34,0,-22,11);c.quadraticCurveTo(12,16,36,0);c.fill();
  c.fillStyle=hurt?'#a8503a':'#8a5a34';c.beginPath();c.moveTo(30,0);c.quadraticCurveTo(10,-11,-20,-7.5);c.quadraticCurveTo(-27,0,-20,7.5);c.quadraticCurveTo(10,11,30,0);c.fill();
  for(let i=-2;i<3;i++)line(c,'#4a2a16',1.6,i*9.5,-9,i*9.5,9);
  for(let i=0;i<4;i++){const ox=-16+i*9.5-(rowing?beat*2:0),d=i%2?1:-1;disc(c,ox,-d*2.5,4,['#2f4a63','#7a3a2a','#3f5a45','#5a4a6a'][i]);disc(c,ox+.6,-d*2.5,2.4,'#d9a57a')}
  disc(c,-25,0,3.6,'#20242c');disc(c,24,0,4.6,'#1c2a38');disc(c,24.6,0,2.7,'#c99068');line(c,'#d8d2c0',1.6,14,-7,44,-3);poly(c,'#d8d2c0',[[44,-5.4],[51,-2.4],[43.6,-1]]);
  c.restore();
}
function ring(c,x,y,r,col,w=2){c.strokeStyle=col;c.lineWidth=w;c.beginPath();c.arc(x,y,r,0,TAU);c.stroke()}
function chase(a){
  const P=a.cfg,RANGE=96;
  const b={x:180,y:500,a:-Math.PI/2,tx:180,ty:500,inv:0},w={x:110,y:220,a:0,state:'deep',t:1.6,vx:0,vy:0,mark:null};
  let planks=P.planks,struck=0,time=0,shot=null,say='Watch the water',sayT=2.5,drops=[],spoutAt=0,held=false;
  const talk=(s,d=1.8)=>{say=s;sayT=d};
  const spray=(x,y,n,p)=>{for(let i=0;i<n;i++){const g=Math.random()*TAU,v=rnd(20,p);drops.push({x,y,vx:Math.cos(g)*v,vy:Math.sin(g)*v,t:0,life:rnd(.4,.9)})}};
  const hurt=why=>{if(b.inv>0)return;planks--;b.inv=1.8;a.sfx('thud');spray(b.x,b.y,30,150);talk(why);if(planks<=0)a.lose('The boat is stove and the crew are swimming. Keep clear of the pale rings: that is where he comes up.')};
  const clamp=(v,lo,hi)=>Math.max(lo,Math.min(hi,v));
  const steer=(x,y)=>{b.tx=clamp(x,26,334);b.ty=clamp(y,108,600)};
  return{
    peek:()=>({b,w,planks,struck,shot}),
    down(x,y){
      if(w.state==='up'&&!shot&&Math.hypot(x-w.x,y-w.y)<84){
        const d=Math.hypot(b.x-w.x,b.y-w.y);
        if(d<RANGE+34){shot={x:b.x,y:b.y,t:0,sx:b.x,sy:b.y};b.a=Math.atan2(w.y-b.y,w.x-b.x);a.sfx('whoosh');return}
        talk('Too far to throw. Pull closer!',1.4)}
      held=true;steer(x,y)},
    move(x,y){if(held)steer(x,y)},up(){held=false},
    update(dt){
      time+=dt;sayT-=dt;b.inv=Math.max(0,b.inv-dt);
      const dx=b.tx-b.x,dy=b.ty-b.y,d=Math.hypot(dx,dy);b.rowing=d>5;
      if(b.rowing){const want=Math.atan2(dy,dx);let diff=Math.atan2(Math.sin(want-b.a),Math.cos(want-b.a));b.a+=diff*Math.min(1,dt*7);const v=Math.min(P.speed,d*3);b.x+=Math.cos(b.a)*v*dt;b.y+=Math.sin(b.a)*v*dt}
      if(P.wind){b.x=clamp(b.x+Math.sin(time*.5)*P.wind*dt,26,334);b.y=clamp(b.y+Math.cos(time*.37)*P.wind*.6*dt,108,600)}
      w.t-=dt;
      if(w.state==='deep'){w.x+=w.vx*dt;w.y+=w.vy*dt;
        if(w.t<=0){const attack=Math.random()<P.attack;
          if(attack){w.state='mark';w.t=P.warn;w.x=b.x;w.y=b.y;w.a=rnd(0,TAU);talk('He is under you. Pull away!');a.sfx('drip')}
          else{w.state='rise';w.t=.8;w.x=rnd(80,280);w.y=rnd(220,440);if(Math.hypot(w.x-b.x,w.y-b.y)<120){w.x=b.x<180?270:90;w.y=b.y<300?430:190}}}}
      else if(w.state==='rise'){if(w.t<=0){w.state='up';w.t=P.up;w.a=Math.atan2(rnd(160,420)-w.y,rnd(60,300)-w.x);spoutAt=time;a.sfx('splash');talk('There she blows!',1.3)}}
      else if(w.state==='mark'){if(w.t<=0){w.state='breach';w.t=1.1;a.sfx('splash');spray(w.x,w.y,44,190);if(Math.hypot(w.x-b.x,w.y-b.y)<62)hurt('He breaches beneath the boat!')}}
      else if(w.state==='breach'){if(w.t<=0){w.state='deep';w.t=rnd(1,2);w.vx=rnd(-30,30);w.vy=rnd(-30,30)}}
      else if(w.state==='up'){
        const sp=P.swim;w.x+=Math.cos(w.a)*sp*dt;w.y+=Math.sin(w.a)*sp*dt;if(w.x<50||w.x>310){w.a=Math.PI-w.a;w.x=clamp(w.x,50,310)}if(w.y<140||w.y>480){w.a=-w.a;w.y=clamp(w.y,140,480)}
        if(Math.hypot(w.x-b.x,w.y-b.y)<46)hurt('His flank smashes the planking!');
        if(w.t<=0){if(Math.random()<P.charge){w.state='aim';w.t=P.warn;w.a=Math.atan2(b.y-w.y,b.x-w.x);talk('He turns on the boat!');a.sfx('horn')}else{w.state='dive';w.t=.7}}}
      else if(w.state==='aim'){if(w.t<=0){w.state='charge';w.t=1.5;a.sfx('whoosh')}}
      else if(w.state==='charge'){w.x+=Math.cos(w.a)*230*dt;w.y+=Math.sin(w.a)*230*dt;if(Math.random()<dt*40)spray(w.x,w.y,2,60);
        if(Math.hypot(w.x+Math.cos(w.a)*60-b.x,w.y+Math.sin(w.a)*60-b.y)<38)hurt('Rammed head on!');
        if(w.t<=0){w.state='dive';w.t=.7}}
      else if(w.state==='dive'){w.x+=Math.cos(w.a)*30*dt;w.y+=Math.sin(w.a)*30*dt;if(w.t<=0){w.state='deep';w.t=rnd(P.deep[0],P.deep[1]);w.vx=rnd(-25,25);w.vy=rnd(-25,25)}}
      if(shot){shot.t+=dt*3.2;const u=Math.min(1,shot.t);shot.x=shot.sx+(w.x-shot.sx)*u;shot.y=shot.sy+(w.y-shot.sy)*u;
        if(u>=1){shot=null;struck++;a.sfx('thud');spray(w.x,w.y,26,120);w.state='dive';w.t=.7;
          if(struck>=P.irons){const s=planks>=P.planks?3:planks>1?2:1;a.win(s,P.done);return}talk('A strike! '+(P.irons-struck)+' more iron'+(P.irons-struck>1?'s':''))}}
      drops=drops.filter(p=>(p.t+=dt)<p.life);for(const p of drops){p.x+=p.vx*dt;p.y+=p.vy*dt;p.vx*=.93;p.vy*=.93}
      if(time>=P.time)a.lose('Night falls and the chase is lost. Close in while he is on the surface and tap him to throw.');
    },
    draw(c,t){
      sea(c,t,!!P.wind);
      const near=Math.hypot(b.x-w.x,b.y-w.y)<RANGE+34;
      /* the whale: ghost below, solid on the surface */
      c.save();c.translate(w.x,w.y);c.rotate(w.a);
      if(w.state==='deep'){c.scale(.7,.7);whale(c,time,struck,.09)}
      else if(w.state==='rise'){const k=1-w.t/.8;c.scale(.7+.2*k,.7+.2*k);whale(c,time,struck,.12+.45*k)}
      else if(w.state==='mark'){const k=1-w.t/P.warn;c.scale(.5+.4*k,.5+.4*k);whale(c,time,struck,.14+.3*k)}
      else if(w.state==='breach'){const k=Math.sin((1-w.t/1.1)*Math.PI);c.scale(.8+.4*k,.8+.4*k);whale(c,time*2,struck,Math.min(1,k*1.8))}
      else if(w.state==='dive'){const k=w.t/.7;c.scale(.6+.3*k,.6+.3*k);whale(c,time,struck,k*.9)}
      else{c.scale(.9,.9);whale(c,time,struck,1)}
      c.restore();
      if(['up','charge','aim'].includes(w.state)){for(let i=0;i<14;i++){const u=sfrac(t*.8+i/14),x=w.x-Math.cos(w.a)*(80+u*80)+Math.sin(w.a)*(sr(i,2)-.5)*(30+u*70),y=w.y-Math.sin(w.a)*(80+u*80)-Math.cos(w.a)*(sr(i,2)-.5)*(30+u*70);disc(c,x,y,3*(1-u)+.6,`rgba(232,240,230,${.55*(1-u)})`)}
        const k=time-spoutAt;if(k<1.1)for(let i=0;i<22;i++){const g=w.a+Math.PI*.0+(sr(i,5)-.5)*1.3,r=sr(i,6)*46*Math.min(1,k*2.4);disc(c,w.x+Math.cos(w.a)*62+Math.cos(g)*r,w.y+Math.sin(w.a)*62+Math.sin(g)*r,1.5+sr(i,7)*2.6,`rgba(245,250,245,${.85*(1-k/1.1)})`)}}
      if(w.state==='mark'){const k=1-w.t/P.warn;ring(c,w.x,w.y,62,'rgba(255,236,190,.85)',2.4);ring(c,w.x,w.y,62*k,'rgba(255,120,90,.9)',3);for(let i=0;i<10;i++){const u=sfrac(t*1.4+sr(i,9));ring(c,w.x+(sr(i,10)-.5)*80,w.y+(sr(i,11)-.5)*70,1+u*4,`rgba(230,240,235,${1-u})`,1)}}
      if(w.state==='aim'){c.setLineDash([9,8]);c.lineDashOffset=-t*40;line(c,'rgba(255,130,100,.9)',3,w.x+Math.cos(w.a)*70,w.y+Math.sin(w.a)*70,w.x+Math.cos(w.a)*420,w.y+Math.sin(w.a)*420);c.setLineDash([])}
      if(w.state==='up'){ring(c,w.x,w.y,54+Math.sin(t*6)*3,near?'rgba(255,214,120,.95)':'rgba(232,226,207,.35)',near?3:1.2);if(near)a.text('Tap him!',w.x,w.y-70,{size:16,weight:700,color:'#ffd878'})}
      if(b.rowing&&!held){ring(c,b.tx,b.ty,7,'rgba(232,226,207,.45)',1.4)}
      c.setLineDash([3,7]);ring(c,b.x,b.y,RANGE,'rgba(232,226,207,.2)',1);c.setLineDash([]);
      if(b.inv<=0||Math.floor(t*10)%2)whaleboat(c,b.x,b.y,b.a,t,b.rowing,b.inv>0);
      if(shot){const g=Math.atan2(w.y-shot.sy,w.x-shot.sx);c.strokeStyle='rgba(216,210,192,.8)';c.lineWidth=1;line(c,'rgba(216,210,192,.8)',1,b.x,b.y,shot.x,shot.y);line(c,'#e9e3d0',2.6,shot.x-Math.cos(g)*22,shot.y-Math.sin(g)*22,shot.x,shot.y);disc(c,shot.x,shot.y,2.6,'#fff')}
      for(const p of drops){const k=1-p.t/p.life;disc(c,p.x,p.y,1+2.4*k,`rgba(240,248,242,${k})`)}
      if(P.wind&&Math.sin(t*.9)>.985){c.fillStyle='rgba(220,235,255,.1)';c.fillRect(-200,-200,760,1040)}
      /* daylight, irons, planks */
      a.bar(20,54,320,9,1-time/P.time,'#e3b85a');a.text('Daylight',180,75,{size:11,color:PAPER});
      a.panel(14,84,116,26,{r:13,stroke:null});a.text('Irons '+struck+' / '+P.irons,72,98,{size:12,color:PAPER,weight:600});
      a.panel(230,84,116,26,{r:13,stroke:null});a.text('Planks '+'▮'.repeat(Math.max(0,planks))+'▯'.repeat(P.planks-Math.max(0,planks)),288,98,{size:12,color:planks>1?PAPER:'#ff9d85',weight:600});
      if(sayT>0)a.text(say,180,132,{size:18,kind:'display',color:'#f6edd6',alpha:Math.min(1,sayT*2)});
      a.text('Drag to row. Tap the whale to throw.',180,622,{size:12,color:'#b9cabe'});
    }
  };
}
ARCADE.add('moby',{
  title:'The Three-Day Chase',sub:'Lower the boats. The White Whale has been sighted.',
  colors:{accent:'#e3c27a',ink:'#f1ecdc',dim:'#b9c6bd',panel:'rgba(8,22,30,.9)',bg:'#081820'},
  how:'Drag anywhere to row there. When he surfaces, pull within range and tap him to throw. Stay out of the rings and off his path.',
  winWord:'Fast fish!',loseWord:'Stove!',
  music:{file:'moby',credit:"Hiding Your Reality",bpm:104,swing:.3,parts:[
    {seq:'d2 . . a2 . . d2 . . a2 . . c2 . . g2 . . a1 . . e2 . .',wave:'triangle',vol:.3,cut:700,len:2},
    {seq:'d4 - f4 a4 - a4 a4 g4 f4 g4 - e4 c4 - e4 g4 - f4 e4 - c#4 d4 - - d5 - c5 a4 - a4 c5 a#4 a4 g4 - e4 f4 - d4 e4 - c#4 d4 - - - . .',wave:'sawtooth',vol:.075,cut:1500,len:.9},
    {seq:'d3+f3 - - - - - d3+f3 - - - - - c3+e3 - - - - - c#3+e3 - - - - -',wave:'sine',vol:.09,len:1}],
    drums:'k..s..k..s.s'},
  notes:['Grog is rum cut with water. The name comes from Admiral Vernon, nicknamed Old Grog for his grogram coat, who ordered the watering in 1740.',
    'On the quarter-deck Ahab has the harpooners turn their irons over and drink from the sockets, swearing death to the whale.',
    'Melville praises flip, served aboard an English whaler: beer and spirit, sweetened and heated, traditionally with a red-hot iron.',
    'He also marvels at the Dutch whalers’ stores, with beer and Hollands, the juniper spirit that English drinkers shortened to gin.',
    'At the Spouter-Inn the little bartender is nicknamed Jonah, pouring from a bar built inside a whale’s jaw.'],
  levels:[
    {name:'The first spout',brief:'A calm sea and a whale who has not yet noticed you. Put two irons in him.',irons:2,planks:3,speed:105,swim:22,up:4.5,deep:[1.2,2.2],attack:0,charge:0,warn:1.6,time:60,done:'Two irons fast. Now he knows you.'},
    {name:'The first day',brief:'He comes up beneath the boats. Watch for the pale ring on the water.',irons:3,planks:3,speed:110,swim:30,up:4,deep:[1.2,2.4],attack:.3,charge:0,warn:1.6,time:70,done:'The first day is yours, though Ahab’s boat is bitten in two.'},
    {name:'The squall',brief:'Wind and rain drag the boat about, and he has begun to charge.',irons:3,planks:3,speed:112,swim:34,up:3.8,deep:[1,2.2],attack:.25,charge:.35,warn:1.3,wind:22,time:75,done:'Fast again, through the thick of the weather.'},
    {name:'The second day',brief:'He leaps clean out of the sea. Quicker to surface, quicker to strike back.',irons:4,planks:3,speed:118,swim:40,up:3.4,deep:[.8,1.8],attack:.35,charge:.4,warn:1.15,time:80,done:'Four irons, and the lines a tangle about him.'},
    {name:'The third day',brief:'The last chase. He is wrathful, the light is going, and every mistake costs a plank.',irons:5,planks:3,speed:124,swim:46,up:3.2,deep:[.7,1.5],attack:.4,charge:.5,warn:1,wind:14,time:90,done:'You have done what Ahab could not, and lived to tell it.'}],
  cover(c,t){sea(c,t,false);c.save();c.translate(206,510);c.rotate(-.5+Math.sin(t*.4)*.06);c.scale(1.05,1.05);whale(c,t,2,.95);c.restore();whaleboat(c,70,606,-.6,t,true,false)},
  make:chase
});
})();
