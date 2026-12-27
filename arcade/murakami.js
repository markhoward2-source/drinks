/* The Missing Cat: listen your way across a night garden where the echoes cannot all be trusted. */
(()=>{
const SPOTS=[['Well',62,262],['Fridge',182,240],['Phone box',300,256],['Bench',76,362],['Cardboard box',184,350],['Piano',294,366],['Shed',66,470],['Old tree',186,462],['Bin',304,474]];
function prop(c,i,t){
  const l=(a,b,d,e,f,w=2)=>line(c,a,w,b,d,e,f),R=(col,x,y,w,h,r=3)=>{c.fillStyle=col;c.beginPath();c.roundRect(x,y,w,h,r);c.fill()};
  if(i===0){R('#3a4060',-28,-6,56,32,4);for(let k=0;k<6;k++)l('rgba(10,12,30,.6)',-28+k*11+(k%2)*3,-6,-28+k*11+(k%2)*3,26,1);l('rgba(10,12,30,.6)',-28,10,28,10,1);c.fillStyle='#05060f';c.beginPath();c.ellipse(0,-6,28,7,0,0,TAU);c.fill();c.strokeStyle='#8890b8';c.lineWidth=2;c.stroke();l('#8890b8',-25,-8,-25,-40,3);l('#8890b8',25,-8,25,-40,3);poly(c,'#57486a',[[-32,-38],[0,-54],[32,-38]]);l('#c9c2a0',0,-40,0,-14,1)}
  else if(i===1){R('#cfd6e4',-22,-44,44,72,7);l('#8e98b0',-22,-18,22,-18,2);R('#8e98b0',12,-38,3,14,1);R('#8e98b0',12,-12,3,20,1);R('#aab2c8',-18,28,6,4,1);R('#aab2c8',12,28,6,4,1)}
  else if(i===2){R('#1f6a52',-20,-48,40,76,4);R('#0e2a26',-15,-40,30,46,2);l('#3fa07e',0,-40,0,6,1.4);l('#3fa07e',-15,-20,15,-20,1.4);R('#e8e2c8',-12,-46,24,5,1);halo(c,0,-18,24,'255,230,160',.35)}
  else if(i===3){for(const y of[-14,-3])R('#8a6a4a',-32,y,64,8,2);R('#a2805a',-34,8,68,8,2);for(const x of[-28,28]){l('#3a2c22',x,14,x-3,28,4);l('#3a2c22',x,-16,x,10,3)}}
  else if(i===4){poly(c,'#b08a5a',[[-26,-10],[26,-10],[24,28],[-24,28]]);poly(c,'#c9a472',[[-26,-10],[-36,-22],[-4,-18],[0,-10]]);poly(c,'#97764c',[[26,-10],[36,-20],[6,-17],[0,-10]]);R('#d8c8a0',-5,-8,10,36,0)}
  else if(i===5){R('#15131c',-32,-20,64,36,4);R('#242030',-35,-26,70,9,2);R('#f4f0e4',-28,0,56,9,1);for(let k=0;k<14;k++)if(k%7!==2&&k%7!==6)R('#111',-25+k*4,0,2.4,5,0);for(const x of[-27,24])R('#15131c',x,16,4,14,1)}
  else if(i===6){R('#40466e',-30,-22,60,50,2);poly(c,'#2a2f52',[[-36,-20],[0,-48],[36,-20]]);for(let k=-2;k<3;k++)l('rgba(10,12,30,.45)',k*12,-22,k*12,28,1);R('#171a34',-12,-2,24,30,2);disc(c,7,14,1.8,'#e8c870')}
  else if(i===7){poly(c,'#2a2036',[[-7,30],[-4,-6],[4,-6],[8,30]]);for(const[x,y,r]of[[-18,-16,17],[16,-18,19],[0,-34,22],[-2,-12,18]])disc(c,x+Math.sin(t*.8+x)*1.2,y,r,'#17324a');for(let k=0;k<14;k++)disc(c,-28+sr(k,3)*56,-46+sr(k,4)*44,1.6,'rgba(150,200,210,.35)');c.fillStyle='#05080f';c.beginPath();c.ellipse(0,10,5,7,0,0,TAU);c.fill()}
  else{poly(c,'#6a7290',[[-18,-14],[18,-14],[15,28],[-15,28]]);R('#8a92b0',-22,-22,44,8,3);R('#8a92b0',-7,-27,14,6,2);for(const x of[-8,0,8])l('rgba(20,22,45,.5)',x,-10,x*.85,24,1.6)}
}
function night(c,t,moons){
  c.fillStyle=vgrad(c,-200,640,'#070b24','#1a2456','#0a0e22');c.fillRect(-200,-200,760,1040);
  for(let i=0;i<70;i++){c.globalAlpha=.3+.6*Math.abs(Math.sin(t+i));disc(c,sr(i,1)*520-80,sr(i,2)*190-20,.5+sr(i,3),'#eef1ff')}c.globalAlpha=1;
  halo(c,282,152,70,'240,199,94',.45);disc(c,282,152,23,'#fff0bc');disc(c,274,146,6,'#e8cf82');
  if(moons>1){halo(c,232,128,42,'159,214,168',.5);disc(c,232,128,11,'#d4f4d8');disc(c,229,126,3,'#9fd6a8')}
  c.fillStyle='#0c1234';for(let i=0;i<13;i++){const x=i*44-100,h=24+sr(i,5)*46;c.fillRect(x,208-h,40,h);for(let k=0;k<6;k++)if(sr(i*9+k,7)<.3){c.fillStyle='rgba(255,208,130,.7)';c.fillRect(x+6+(k%3)*11,214-h+(k>2?12:0),5,6);c.fillStyle='#0c1234'}}
  c.fillStyle='#121a3e';c.fillRect(-200,206,760,640);for(let x=-200;x<560;x+=16){c.fillStyle='#1c2750';c.fillRect(x,188,10,22)}line(c,'#2a366a',3,-200,194,560,194);
  for(let i=0;i<90;i++){const x=sr(i,11)*460-50,y=214+sr(i,12)*370;line(c,'rgba(110,160,160,.25)',1,x,y,x+Math.sin(t+i)*2,y-5-sr(i,13)*5)}
}
function cat(c,x,y,t,s){c.save();c.translate(x,y);c.scale(s,s);nightCatSit(c,0,0,t);c.restore()}
function search(a){
  const P=a.cfg,rnd=n=>Math.random()*n|0;
  let where=rnd(9),fake=-1,found=0,looks=P.looks,time=0,pulse=.6,ear={x:180,y:540},down=null,opened=[],say='Drag to listen. Tap a hiding place to look.',sayT=4,joy=-9,joyAt=where,rings=[],fakePulse=1.4;
  const move=()=>{let n;do n=rnd(9);while(n===where);where=n;if(P.echo){do fake=rnd(9);while(fake===where)}};
  if(P.echo){do fake=rnd(9);while(fake===where)}
  const near=i=>Math.max(0,1-Math.hypot(ear.x-SPOTS[i][1],ear.y-SPOTS[i][2])/300);
  const talk=(s,d=2.2)=>{say=s;sayT=d};
  return{
    peek:()=>({where,found,looks}),
    down(x,y){down={x,y,at:time,far:0};ear={x,y}},
    move(x,y){if(down){down.far=Math.max(down.far,Math.hypot(x-down.x,y-down.y));ear={x,y}}},
    up(x,y){
      if(!down)return;const tap=down.far<14&&time-down.at<.4;down=null;if(!tap||time-joy<1.2)return;
      const i=SPOTS.findIndex(s=>Math.abs(x-s[1])<52&&Math.abs(y-s[2])<50);if(i<0)return;
      if(i===where){found++;joy=time;joyAt=i;a.sfx('good');a.meow(1);opened=[];
        if(found>=P.finds){const spare=looks/P.looks;talk('There you are.',9)}else{talk('Found him! And he has slipped away again.');move()}}
      else{looks--;opened.push({i,at:time});a.sfx(i===0?'drip':'door');
        talk(i===fake?'Only an echo. That one was from the other moon.':['Nothing down there but dark.','Cold, and no cat.','Someone has left, not long ago.','Not here.'][rnd(4)]);
        if(looks<=0){a.lose('The night is over and the cat has not come home. Listen longer before you look: the rings are largest nearest to him.');return}
        if(P.restless&&Math.random()<.5){move();talk('You heard something scamper.')}}
    },
    update(dt){
      time+=dt;sayT-=dt;pulse-=dt;fakePulse-=dt;
      if(pulse<=0){const v=near(where);pulse=1.35;rings.push({x:ear.x,y:ear.y,v,t:0,real:true});a.meow(v)}
      if(fake>=0&&fakePulse<=0){const v=near(fake);fakePulse=1.9;rings.push({x:ear.x,y:ear.y,v:v*.9,t:0,real:false});if(v>.6)a.sfx('drip')}
      if(P.wander&&time%P.wander<dt&&time>2){move();talk('He has moved.')}
      rings=rings.filter(r=>(r.t+=dt)<1);opened=opened.filter(o=>time-o.at<1.2);
      if(found>=P.finds&&time-joy>1.6){a.win(looks>=P.looks*.7?3:looks>=P.looks*.4?2:1,P.done);return}
      if(P.time&&time>=P.time&&found<P.finds)a.lose('Morning comes and he is still out there.');
    },
    draw(c,t){
      night(c,t,P.echo?2:1);
      SPOTS.forEach(([name,x,y],i)=>{const o=opened.find(o=>o.i===i),wob=o?Math.sin((time-o.at)*30)*4*(1.2-(time-o.at)):0;
        c.fillStyle='rgba(0,0,0,.35)';c.beginPath();c.ellipse(x,y+30,38,6,0,0,TAU);c.fill();
        c.save();c.translate(x+wob,y);prop(c,i,t);c.restore();a.text(name,x,y+43,{size:11,color:'#aab4dc'})});
      if(P.dark){const g=c.createRadialGradient(ear.x,ear.y,40,ear.x,ear.y,190);g.addColorStop(0,'rgba(3,4,14,0)');g.addColorStop(1,'rgba(3,4,14,.93)');c.fillStyle=g;c.fillRect(-200,110,760,460)}
      const k=time-joy;if(k<1.6){const[,x,y]=SPOTS[joyAt],up=sback(Math.min(1,k*2.4));halo(c,x,y-30,60,'255,240,190',.5*(1-k/1.6));cat(c,x,y+26,t,.82*up)}
      if(P.fish)for(let i=0;i<P.fish;i++){const q=sfrac(t*(.22+sr(i,31)*.12)+sr(i,32)),x=sr(i,33)*360+Math.sin(q*9+i)*14,y=110+q*470;c.save();c.translate(x,y);c.rotate(1.2+Math.sin(t*5+i)*.5);c.fillStyle='rgba(180,210,235,.9)';c.beginPath();c.ellipse(0,0,13,5,0,0,TAU);c.fill();poly(c,'rgba(180,210,235,.9)',[[11,0],[20,-6],[20,6]]);disc(c,-7,-1,1.3,'#0a0e22');c.restore()}
      for(const r of rings){const rad=12+r.t*(20+r.v*70),col=r.real?'255,214,120':'150,230,170';c.strokeStyle=`rgba(${col},${(1-r.t)*(.25+r.v*.75)})`;c.lineWidth=1+r.v*3.5;c.beginPath();c.arc(r.x,r.y,rad,0,TAU);c.stroke();
        if(r.v>.25)a.text(r.v>.75?'MEOW':r.v>.5?'Meow':'mew',r.x+(r.real?0:14),r.y-rad-8,{size:9+r.v*13,weight:700,color:`rgb(${col})`,alpha:1-r.t})}
      c.strokeStyle='rgba(238,241,255,.7)';c.lineWidth=1.4;c.beginPath();c.arc(ear.x,ear.y,11,0,TAU);c.stroke();disc(c,ear.x,ear.y,2.6,'#eef1ff');
      a.panel(16,54,160,30,{r:15,stroke:null});a.text('Found '+found+' / '+P.finds,96,70,{size:13,weight:600});a.panel(184,54,160,30,{r:15,stroke:null});a.text('Looks left '+looks,264,70,{size:13,weight:600,color:looks>1?'#eef1ff':'#ff9d95'});
      if(P.time)a.bar(20,92,320,7,1-time/P.time,'#9fd6a8');
      if(sayT>0)a.text(say,180,590,{size:14,color:'#fff0bc',maxW:320,alpha:Math.min(1,sayT*2)});
      a.text('Gold rings are the cat. Bigger means nearer.',180,626,{size:11,color:'#8e9ac8'});
    }
  };
}
ARCADE.add('murakami',{
  title:'The Missing Cat',sub:'He has not been home in days. The alley behind the house is very quiet, almost.',
  colors:{accent:'#f0c75e',ink:'#eef1ff',dim:'#aab4dc',panel:'rgba(10,14,36,.93)',bg:'#070b24',on:'#171204'},
  how:'Drag your finger to listen: the rings and the meow grow as you get nearer. Lift, then tap the hiding place to look inside.',
  winWord:'Home again',loseWord:'Still missing',
  music:{file:'murakami',credit:"Night in Venice",bpm:70,swing:.2,parts:[
    {seq:'f2 - - - c3 - - - e2 - - - b2 - - - d2 - - - a2 - - - g2 - - - c3 - - -',wave:'triangle',vol:.18,cut:600,len:1},
    {seq:'a4+c5+e5 - - - - - - - g4+b4+d5 - - - - - - - f4+a4+c5 - - - - - - - f4+b4+e5 - - - - - - -',wave:'sine',vol:.035,attack:.3,len:1},
    {seq:'. . e5 - . . . . . . . . d5 - b4 - . . . . c5 . a4 - . . . . . . . . . . g5 - e5 - . . . . . . . . . . a4 . c5 . e5 - - - . . . . . . . .',wave:'sine',vol:.09,len:1.4}],
    drums:'..h...h...h...h.'},
  notes:['Before he wrote novels, Murakami ran a jazz bar in Tokyo called Peter Cat.',
    'In the book a fortune-teller’s keepsake turns out to be a gift box for Cutty Sark whisky, with nothing inside it.',
    'A Japanese highball is whisky and plenty of very cold soda over hard ice, stirred as little as possible.',
    'Umeshu is made by steeping green ume fruit and sugar in a spirit or sake. It is sweet, sour and usually served on ice.',
    'Japanese whisky grew from Scotch methods: Masataka Taketsuru studied distilling in Scotland and brought them home.'],
  levels:[
    {name:'The alley',brief:'A quiet evening. He is close by, somewhere.',finds:1,looks:4,done:'He winds around your ankles as though nothing happened.'},
    {name:'Restless',brief:'Find him twice. A wrong guess may send him somewhere else.',finds:2,looks:6,restless:true,done:'Twice found. He permits you to carry him.'},
    {name:'Two moons',brief:'A second moon has risen, small and green. Some of what you hear now comes from there.',finds:2,looks:6,echo:true,restless:true,done:'You told the echo from the animal.'},
    {name:'Down the well',brief:'No light but what is near your hand. Trust your ears.',finds:2,looks:5,echo:true,dark:true,done:'You climb back up with him inside your coat.'},
    {name:'When fish fall',brief:'Sardines are falling from the sky and he cannot sit still. Find him three times before morning.',finds:3,looks:7,echo:true,restless:true,fish:16,wander:11,time:75,done:'He comes home, smelling strongly of sardine.'}],
  cover(c,t){night(c,t,2);cat(c,180,604,t,1.2)},
  make:search
});
})();
