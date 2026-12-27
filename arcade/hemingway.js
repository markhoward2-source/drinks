/* The Old Man's Line: fight a fish on a hand line, then bring it home past the sharks. */
(()=>{
const SEA=262;
const rnd=(a,b)=>a+Math.random()*(b-a);
function sky(c,t,night){
  c.fillStyle=night?vgrad(c,-200,SEA,'#04071a','#0d1838','#2b3b66'):vgrad(c,0,SEA,'#f3dfae','#f1b869','#e8814a');c.fillRect(-200,-200,760,SEA+200);
  if(night){for(let i=0;i<70;i++){c.globalAlpha=.3+.7*Math.abs(Math.sin(t*.9+i));disc(c,sr(i,1)*560-100,sr(i,2)*(SEA-30)-60,.6+sr(i,3)*1.2,'#e8efff')}c.globalAlpha=1;halo(c,292,170,100,'190,210,255',.45);disc(c,292,170,25,'#eef2ff');disc(c,283,165,6,'#cfd8ee');disc(c,301,177,4,'#d5ddf0')}
  else{c.save();c.translate(262,188);c.rotate(t*.07);for(let i=0;i<20;i++){c.rotate(TAU/20);poly(c,`rgba(255,236,180,${i%2?.12:.24})`,[[52,-6],[300,0],[52,6]])}c.restore();halo(c,262,188,120,'255,230,150',.7);disc(c,262,188,44,'#f9d27a');disc(c,262,188,36,'#f2a14e');
    for(const[y,len,v,o]of[[74,150,7,30],[128,104,11,260],[206,170,5,140]]){const x=sfrac((o+t*v)/640)*640-200;c.fillStyle='rgba(176,88,66,.4)';c.beginPath();c.moveTo(x,y);c.quadraticCurveTo(x+len*.3,y-20,x+len*.55,y-9);c.quadraticCurveTo(x+len*.8,y-17,x+len,y);c.closePath();c.fill()}}
  poly(c,night?'#0b1430':'#9a5a55',[[-200,SEA],[-80,236],[10,246],[60,238],[130,SEA]]);
  if(night)for(let i=0;i<7;i++){c.globalAlpha=.5+.4*Math.sin(t*3+i*2);disc(c,-30+i*17,250-(i%3)*3,1.4,'#ffd47a')}c.globalAlpha=1;
}
function water(c,t,night){
  c.fillStyle=night?vgrad(c,SEA,640,'#1b3563','#0a1b3c','#020610'):vgrad(c,SEA,640,'#3f8f97','#155a6c','#062a3a');c.fillRect(-200,SEA,760,640);
  for(let i=0;i<5;i++){const x=40+i*84+Math.sin(t*.5+i)*18;c.fillStyle=night?'rgba(150,180,255,.05)':'rgba(220,255,240,.08)';c.beginPath();c.moveTo(x,SEA);c.lineTo(x+26,SEA);c.lineTo(x+70+Math.sin(t*.7+i)*14,620);c.lineTo(x-10,620);c.fill()}
  for(let i=0;i<34;i++){const y=SEA+14+sr(i,8)*360,x=sfrac(sr(i,9)+t*.012*(1+sr(i,10)))*460-50;disc(c,x,y,.6+sr(i,11),night?'rgba(150,230,255,.35)':'rgba(220,245,235,.35)')}
}
const surface=(c,t,night)=>{c.lineCap='round';for(let i=0;i<46;i++){const x=sfrac(sr(i,31)+t*.02)*520-80,y=SEA+2+sr(i,32)*14;c.strokeStyle=night?'rgba(190,210,255,.35)':'rgba(255,238,200,.55)';c.lineWidth=1.1;c.beginPath();c.moveTo(x,y);c.lineTo(x+6+sr(i,33)*14,y);c.stroke()}
  c.strokeStyle=night?'#7f97d0':'#f7e2b2';c.lineWidth=2;c.beginPath();for(let x=-200;x<=560;x+=10)c.lineTo(x,SEA+Math.sin(x*.05+t*2)*2.2);c.stroke()};
/* skiff with the old man sitting braced in the stern; returns where his leading hand holds the line */
function skiff(c,x,t,pull,night){
  const y=SEA+Math.sin(t*1.7)*2.5,K=night?'#0b0d18':'#2a150f';c.save();c.translate(x,y);c.rotate(Math.sin(t*1.3)*.025+pull*.05);
  line(c,'#5a3a26',3,-40,-2,-30,-112);
  c.fillStyle=night?'rgba(160,170,200,.8)':'#f4e6c2';c.beginPath();c.moveTo(-31,-108);c.quadraticCurveTo(-78+Math.sin(t*2)*3,-72,-66,-30);c.quadraticCurveTo(-48,-38,-35,-36);c.closePath();c.fill();
  line(c,'rgba(120,90,60,.6)',.8,-33,-86,-58,-66);line(c,'rgba(120,90,60,.6)',.8,-35,-62,-64,-44);
  const lean=pull*9,hip=[-4,-18],sh=[4-lean,-50],skin='#9a5a38',shirt=night?'#3b3f58':'#d9c49a',trou=night?'#1c2036':'#5a3d2c';
  /* legs braced against the gunwale */
  limb(c,trou,hip,[17,-30],[31,-12],12,9,7);disc(c,33,-11,4,K);
  limb(c,trou,[hip[0]-3,hip[1]+2],[9,-24],[22,-9],11,8,6);
  /* torso */
  c.fillStyle=shirt;c.beginPath();c.moveTo(hip[0]-9,hip[1]+4);c.quadraticCurveTo(sh[0]-14,sh[1]+12,sh[0]-6,sh[1]-5);c.quadraticCurveTo(sh[0]+4,sh[1]-9,sh[0]+9,sh[1]+1);c.quadraticCurveTo(hip[0]+10,hip[1]-12,hip[0]+8,hip[1]+3);c.closePath();c.fill();
  /* head, beard, frayed straw hat */
  const hx=sh[0]+4,hy=sh[1]-15;disc(c,hx,hy,8,skin);c.fillStyle='#e8e2d4';c.beginPath();c.moveTo(hx+1,hy+2);c.quadraticCurveTo(hx+10,hy+4,hx+7,hy+9);c.quadraticCurveTo(hx+1,hy+10,hx-2,hy+5);c.fill();
  c.fillStyle='#c99a4a';c.beginPath();c.ellipse(hx,hy-4,15,3.6,-.1,0,TAU);c.fill();c.beginPath();c.ellipse(hx-1,hy-8,8,6,-.1,Math.PI,TAU);c.fill();line(c,'#6a4a24',1.4,hx-9,hy-6,hx+7,hy-8);
  /* arms reaching to the line */
  const h1=[31-lean*.6,-42+pull*3],h2=[21-lean*.6,-34+pull*3];
  limb(c,shirt,sh,[sh[0]+5,sh[1]+16],[(sh[0]+h2[0])/2+8,h2[1]+2],9,7,5);limb(c,skin,[(sh[0]+h2[0])/2+8,h2[1]+2],[h2[0]-2,h2[1]+1],h2,5,4.4,3.6);hand(c,skin,h2[0],h2[1],-.25,.62,'grip');
  limb(c,shirt,[sh[0]+2,sh[1]+2],[sh[0]+12,sh[1]+11],[sh[0]+19,sh[1]+9],9,7,5);limb(c,skin,[sh[0]+19,sh[1]+9],[h1[0]-4,h1[1]],h1,5,4.4,3.6);hand(c,skin,h1[0],h1[1],-.2,.62,'grip');
  /* hull */
  const hull=c.createLinearGradient(0,-12,0,16);hull.addColorStop(0,night?'#232844':'#8a4a2c');hull.addColorStop(1,K);
  c.fillStyle=hull;c.beginPath();c.moveTo(-58,-13);c.quadraticCurveTo(0,-5,62,-17);c.quadraticCurveTo(48,15,8,16);c.lineTo(-36,15);c.quadraticCurveTo(-55,8,-58,-13);c.fill();
  c.strokeStyle=night?'#8d9ac8':'#f0c57a';c.lineWidth=2.2;c.beginPath();c.moveTo(-58,-13);c.quadraticCurveTo(0,-5,62,-17);c.stroke();
  line(c,'rgba(255,220,160,.35)',1,-50,1,52,-4);line(c,'rgba(0,0,0,.3)',1,-44,8,40,6);
  c.restore();return[x+h1[0]+2,y+h1[1]-1];
}
/* the smaller fish, facing left, about 100 long */
function smallFish(c,kind,t){
  const tail=Math.sin(t*12)*7,dor=kind==='dorado',L=dor?62:50,H=dor?22:19;
  const g=c.createLinearGradient(0,-H,0,H);if(dor){g.addColorStop(0,'#14706a');g.addColorStop(.45,'#7fc24a');g.addColorStop(1,'#f7d64a')}else{g.addColorStop(0,'#16324e');g.addColorStop(.5,'#5d8ca8');g.addColorStop(1,'#e8eef0')}
  poly(c,dor?'#e2b53a':'#16324e',[[L-6,0],[L+22,-19+tail],[L+12,tail*.6],[L+22,19+tail]]);
  c.fillStyle=g;c.beginPath();c.moveTo(-L,dor?2:0);c.bezierCurveTo(-L,-H*(dor?1.5:.9),-L*.2,-H*1.15,L,-3);c.lineTo(L,3);c.bezierCurveTo(-L*.1,H*1.05,-L*.85,H*.7,-L,dor?2:0);c.fill();
  if(dor){c.fillStyle='#1c8a80';c.beginPath();c.moveTo(-L*.8,-H*.82);c.quadraticCurveTo(0,-H*1.75,L*.85,-6);c.quadraticCurveTo(0,-H*.95,-L*.8,-H*.82);c.fill();for(let i=0;i<14;i++)disc(c,-30+sr(i,44)*70,-6+sr(i,45)*16,1.3,'rgba(20,90,110,.75)')}
  else{poly(c,'#21486a',[[-12,-H*.8],[8,-H-13],[14,-H*.7]]);for(let i=0;i<6;i++)line(c,'rgba(20,45,70,.55)',2,-18+i*11,-13,-12+i*11,-2);for(let i=0;i<5;i++)poly(c,'#e8c24a',[[18+i*7,-9+i],[22+i*7,-14+i],[23+i*7,-8+i]])}
  poly(c,dor?'#c99a2a':'#21486a',[[-L*.45,5],[-L*.05,H*.95],[-L*.25,4]]);
  disc(c,-L+13,dor?-7:-3,4.4,'#f8efc4');disc(c,-L+12,dor?-7:-3,2.4,'#081018');line(c,'rgba(8,16,24,.6)',1,-L+1,dor?5:3,-L+12,dor?6:4);
}
/* a shark seen side on, facing left, about 110 long */
function shark(c,t,hurt){
  const s=Math.sin(t*10)*6,body=hurt?'#e8b0a0':'#56646e';
  poly(c,body,[[36,-4],[66,-26+s],[56,s*.5],[62,17+s],[36,4]]);
  c.fillStyle=body;c.beginPath();c.moveTo(-54,1);c.bezierCurveTo(-30,-20,10,-19,40,-4);c.lineTo(40,4);c.bezierCurveTo(10,18,-32,17,-54,1);c.fill();
  c.fillStyle='#d8dee0';c.beginPath();c.moveTo(-54,1);c.bezierCurveTo(-30,8,8,14,38,4);c.bezierCurveTo(8,19,-32,17,-54,1);c.fill();
  poly(c,body,[[-10,-14],[6,-36],[14,-12]]);poly(c,'#47545e',[[-18,7],[0,29],[-2,8]]);
  for(let i=0;i<3;i++)line(c,'rgba(20,28,36,.55)',1.2,-26+i*5,-6,-28+i*5,5);
  disc(c,-40,-4,2.6,'#0a0d10');c.fillStyle='#4a1a1a';c.beginPath();c.moveTo(-48,5);c.lineTo(-30,8);c.lineTo(-40,11);c.fill();
  for(let i=0;i<5;i++)poly(c,'#fff',[[-47+i*3.6,5+i*.5],[-45.4+i*3.6,9],[-43.8+i*3.6,5.4+i*.5]]);
}
const fishOf=(c,kind,t,bend)=>{if(kind==='marlin'){c.save();c.scale(.62,.62);marlin(c,bend,t);c.restore()}else smallFish(c,kind,t)};

function fight(a){
  const P=a.cfg,night=!!P.night;
  let dist=P.dist*.62,T=.4,hold=false,snapT=0,slackT=0,mode='swim',modeT=rnd(P.gap[0],P.gap[1]),time=0,fx=250,fy=400,face=-1,jumpAt=0,reelT=0,flash=0,splashAt=-9,splashX=250,strain=0;
  const tell={warn:P.jump?'He is gathering himself':'He is about to run',run:'He runs. Give him line!',jumpwarn:'He is coming up!',jump:'He jumps. Let go!'};
  return{
    down(){hold=true},up(){hold=false},peek:()=>({mode,T,dist}),
    update(dt){
      time+=dt;modeT-=dt;
      if(modeT<=0){
        if(mode==='swim'){const jump=P.jump&&Math.random()<P.jump;mode=jump?'jumpwarn':'warn';modeT=P.warn}
        else if(mode==='warn'){mode='run';modeT=rnd(P.run[0],P.run[1]);a.sfx('whoosh')}
        else if(mode==='jumpwarn'){mode='jump';modeT=1.15;jumpAt=time;splashAt=a.t;splashX=fx;a.sfx('splash')}
        else{if(mode==='jump'){splashAt=a.t;splashX=fx;a.sfx('splash')}mode='swim';modeT=rnd(P.gap[0],P.gap[1])}
      }
      const tired=1-.3*(1-dist/P.dist),running=mode==='run',jumping=mode==='jump';
      const target=hold?(jumping?1.3:running?1.2:.66+P.pull*.14*tired):(jumping?.3:running?.46:.14);
      T+=(target-T)*dt*(target>T?(running||jumping?P.bite:1.5):2.6);
      if(hold&&!running&&!jumping){dist-=P.reel*dt;reelT-=dt;if(reelT<=0){reelT=.11;a.sfx('reel')}}
      else if(running)dist+=P.pull*(hold?1.5:6)*tired*dt;
      else if(!hold)dist+=P.pull*1.2*dt;
      dist=Math.min(dist,P.dist);
      snapT=T>.9?snapT+dt:Math.max(0,snapT-dt*2);slackT=!hold&&T<.25&&mode==='swim'?slackT+dt:Math.max(0,slackT-dt*2);
      strain=Math.max(snapT/P.snap,0);
      if(snapT>P.snap){a.sfx('snap');a.lose('The line parted. Ease off the moment he runs: the bar turns red before it breaks.');return}
      if(slackT>P.slack){a.lose('The line hung slack and he shook the hook. Keep some weight on him between runs.');return}
      if(dist>=P.dist&&running){a.lose('He took every fathom you had. Hold lightly during a run only while the bar is safe.');return}
      if(dist<=3){const s=time<P.par?3:time<P.par*1.5?2:1;a.win(s,P.landed+' '+Math.round(time)+' seconds on the line.');return}
      /* where the fish is: further out means further right and deeper */
      const k=dist/P.dist,tx=150+k*165+Math.sin(time*(running?5:1.7))*(running?16:26),ty=308+k*190+Math.sin(time*2.3)*13+(mode==='warn'?18:0)+(mode==='jumpwarn'?-40:0);
      fx+=(tx-fx)*Math.min(1,dt*3);fy+=(ty-fy)*Math.min(1,dt*3);face=running?1:hold?-1:face;
    },
    draw(c,t){
      sky(c,t,night);water(c,t,night);
      let x=Math.min(fx,318),y=fy,ang=Math.sin(time*2)*.08;
      if(mode==='jump'){const k=sclamp((time-jumpAt)/1.15);x=Math.min(fx,300)-30*k;y=SEA+30-Math.sin(k*Math.PI)*150;ang=(k-.5)*1.7}
      surface(c,t,night);
      const h=skiff(c,62,t,T,night),mouth=P.fish==='marlin'?56:P.fish==='dorado'?60:48,mx=x+face*mouth*Math.cos(ang),my=y+face*mouth*Math.sin(ang);
      const sag=(1-T)*34,col=T>.9?'#ff5a48':T>.75?'#ffc24a':'#fff4d6';
      c.strokeStyle=col;c.lineWidth=T>.9?2:1.4;c.beginPath();c.moveTo(h[0],h[1]);
      const jit=T>.9?Math.sin(t*70)*2:0;c.quadraticCurveTo((h[0]+mx)/2+jit,(h[1]+my)/2+sag,mx,my);c.stroke();
      c.save();c.translate(x,y);c.rotate(ang);c.scale(-face,1);if(mode!=='jump')c.globalAlpha=sclamp(1-(y-330)/520);fishOf(c,P.fish,t,Math.sin(time*(mode==='run'?14:7))*.8);c.restore();
      splash(c,a.t,splashAt,splashX,SEA,46,.8,23);
      /* tension gauge and line out */
      a.bar(20,52,320,15,T,T>.9?'#e5483a':T>.75?'#e8a33a':T<.25?'#5a86b0':'#4fb386',T>.9?'ABOUT TO SNAP':T<.25?'SLACK':'LINE TENSION');
      a.bar(20,73,320,9,1-dist/P.dist,'#dcba6a');a.text(Math.round(dist)+' fathoms out',W2,95,{size:13,color:night?'#dfe6ff':'#3a1a0e',weight:600});
      if(tell[mode]){const hot=mode==='run'||mode==='jump';a.panel(52,110,256,32,{fill:hot?'rgba(150,32,22,.94)':'rgba(60,34,12,.92)',stroke:'#ffd489'});a.text(tell[mode],180,127,{size:15,weight:600,color:'#fff6e2'})}
      a.panel(80,588,200,40,{fill:hold?'rgba(220,186,106,.95)':'rgba(5,20,30,.75)',stroke:'#dcba6a',r:20});a.text(hold?'Reeling in':'Hold to reel',180,609,{size:15,weight:600,color:hold?'#1b1206':'#f4eedf'});
    }
  };
}
const W2=180;
function sharks(a){
  const P=a.cfg;
  let meat=100,time=0,next=1.6,list=[],spark=[],n=0;
  return{
    peek:()=>({list,meat}),
    down(x,y){for(const s of list){if(!s.gone&&Math.hypot(x-s.x,y-s.y)<52){s.hp--;s.hurt=.18;spark.push({x,y,t:0});a.sfx('thud');if(s.hp<=0){s.gone=true;s.vx=-s.dir*240;a.sfx('splash')}else s.x-=s.dir*34;return}}spark.push({x,y,t:0,miss:true});a.sfx('whoosh')},
    update(dt){
      time+=dt;next-=dt;
      if(next<=0&&time<P.time-3){n++;const dir=Math.random()<.5?1:-1,big=n%P.big===0;list.push({dir,x:dir>0?-70:430,y:rnd(330,520),ty:rnd(322,372),hp:big?3:1,big,speed:rnd(P.speed[0],P.speed[1])*(big?.7:1),hurt:0,bite:0});next=Math.max(.55,rnd(P.every[0],P.every[1])*(1-time/P.time*.35))}
      for(const s of list){s.hurt=Math.max(0,s.hurt-dt);
        if(s.gone){s.x+=s.vx*dt;s.y+=140*dt;continue}
        const tx=180-s.dir*-1*0+(-s.dir)*74,dx=tx-s.x,dy=s.ty-s.y,d=Math.hypot(dx,dy);
        if(d>6){s.x+=dx/d*s.speed*dt;s.y+=dy/d*s.speed*dt}else{s.bite+=dt;meat-=(s.big?11:7)*dt;if(s.bite>.5){s.bite=0;a.sfx('snap')}}}
      list=list.filter(s=>s.x>-140&&s.x<500&&s.y<700);spark=spark.filter(s=>(s.t+=dt)<.35);
      if(meat<=0){a.lose('The sharks left nothing but the skeleton. Strike them before they reach the fish, and give the big ones three blows.');return}
      if(time>=P.time)a.win(meat>70?3:meat>40?2:1,'You brought him into harbour with '+Math.round(meat)+' per cent of the fish.');
    },
    draw(c,t){
      sky(c,t,true);water(c,t,true);surface(c,t,true);
      skiff(c,118,t,.15,true);
      c.save();c.translate(188,SEA+44+Math.sin(t*1.7)*3);
      line(c,'#c9b48a',1.4,-60,-16,-60,-46);line(c,'#c9b48a',1.4,48,-14,40,-48);
      c.save();marlin(c,Math.sin(t*1.5)*.12,0);c.restore();
      for(let i=0;i<(100-meat)/8;i++){const bx=-40+sr(i,61)*90,by=-6+sr(i,62)*16;disc(c,bx,by,4+sr(i,63)*4,'#0d1c3a');line(c,'#e9e2cc',1.2,bx-4,by,bx+4,by)}
      c.restore();
      for(const s of list){c.save();c.translate(s.x,s.y);c.scale(-s.dir*(s.big?1.25:.95),s.big?1.25:.95);shark(c,t+s.speed,s.hurt>0);c.restore();if(s.big&&!s.gone)for(let i=0;i<s.hp;i++)disc(c,s.x-10+i*10,s.y-44,3,'#ffd489')}
      for(const s of spark){const k=s.t/.35;c.strokeStyle=s.miss?`rgba(200,220,255,${1-k})`:`rgba(255,240,200,${1-k})`;c.lineWidth=2.4;for(let i=0;i<8;i++){const g=i*TAU/8;c.beginPath();c.moveTo(s.x+Math.cos(g)*(6+k*16),s.y+Math.sin(g)*(6+k*16));c.lineTo(s.x+Math.cos(g)*(14+k*26),s.y+Math.sin(g)*(14+k*26));c.stroke()}}
      a.bar(20,52,320,15,meat/100,meat>40?'#4fb386':'#e5483a','FISH LEFT');a.bar(20,73,320,9,time/P.time,'#dcba6a');a.text('Harbour lights in '+Math.max(0,Math.ceil(P.time-time))+'s',180,95,{size:13,color:'#dfe6ff',weight:600});
      a.text('Tap a shark to strike it',180,608,{size:14,color:'#dfe6ff'});
    }
  };
}
ARCADE.add('hemingway',{
  title:'The Old Man’s Line',sub:'A hand line, a small skiff and a fish bigger than both of you.',
  colors:{accent:'#f0c46a',ink:'#fbf1dc',dim:'#d5c6a8',panel:'rgba(30,18,14,.9)',bg:'#1b1210'},
  how:'Hold the screen to reel in. Let go when the fish runs or jumps. Red means the line is about to break; blue means too slack.',
  winWord:'He is yours',loseWord:'The sea keeps him',
  music:{file:'hemingway',credit:"Arroz Con Pollo",bpm:96,parts:[
    {seq:'a2 . . e3 . . a2 . d3 . . a2 . . d2 . e2 . . b2 . . e3 . a2 . . e3 . . g2 .',wave:'triangle',vol:.26,cut:700,len:1.6},
    {seq:'. . . . a4 - c5 b4 a4 - - . . . . . . . . . g#4 - b4 d5 c5 - a4 - . . . . . . e5 - d5 c5 . . f5 - e5 d5 c5 . . . b4 - g#4 e4 b4 - d5 c5 a4 - - - . . . .',wave:'triangle',vol:.13,cut:2600,len:.9},
    {seq:'. c4+e4 . . c4+e4 . . . . f4+a4 . . f4+a4 . . . . g#3+d4 . . g#3+d4 . . . . c4+e4 . . c4+e4 . . .',wave:'sine',vol:.07,len:.6}],
    drums:'k..c..c...c.c...'},
  notes:['Martin, who runs the Terrace, sends the old man and the boy bottles of Hatuey, a Cuban beer named after a Taíno chief.',
    'Hemingway drank daiquiris at El Floridita in Havana. The house version made for him doubles the rum and swaps the sugar for grapefruit and maraschino.',
    'A mojito is white rum, lime, sugar, mint and soda: Cuba’s classic long drink.',
    'White rum is often aged briefly in wood, then filtered through charcoal to take the colour back out.',
    'Not every drink in this story is alcohol. At the end the boy fetches the old man hot coffee with plenty of milk and sugar.'],
  levels:[
    {name:'Morning bonito',brief:'Day eighty-five. Start with a small one for bait and get the feel of the line in your hands.',fish:'bonito',dist:40,pull:.6,reel:2.6,bite:1.3,gap:[3,4.5],run:[1,1.5],warn:1,snap:.8,slack:2.6,par:15,landed:'Bonito in the boat.'},
    {name:'The dorado',brief:'Gold and green under the boat. Dorado leap: when he does, let the line run free.',fish:'dorado',dist:55,pull:.85,reel:2.7,bite:1.7,jump:.4,gap:[2.6,4],run:[1.1,1.7],warn:.85,snap:.7,slack:2.3,par:26,landed:'The dorado lies gold in the bottom of the skiff.'},
    {name:'The marlin',brief:'Something very heavy has taken the sardine a hundred fathoms down. Be patient with him.',fish:'marlin',dist:90,pull:1.15,reel:3.6,bite:2,jump:.35,gap:[2.4,3.8],run:[1.4,2.3],warn:.75,snap:.65,slack:2,par:72,landed:'The great fish comes alongside at last.'},
    {name:'Through the night',brief:'He has towed you out of sight of land. It is dark, he is stronger than he looked, and the warnings are shorter.',night:true,fish:'marlin',dist:110,pull:1.4,reel:4.8,bite:2.3,jump:.3,gap:[2,3.4],run:[1.6,2.6],warn:.55,snap:.55,slack:1.8,par:52,landed:'By first light he floats beside you.'},
    {name:'The sharks',brief:'He is lashed to the boat and there is blood in the water. Keep them off until you reach harbour.',how:'Tap each shark to drive it off before it reaches the fish. The big ones need three blows.',sharks:true,time:45,every:[1.1,2],speed:[72,120],big:5}],
  cover(c,t){sky(c,t,false);water(c,t,false);surface(c,t,false);c.save();c.translate(240,520+Math.sin(t)*6);c.rotate(-.12);c.globalAlpha=.8;marlin(c,Math.sin(t*3)*.4,t);c.restore();skiff(c,70,t,.3,false)},
  make:a=>a.cfg.sharks?sharks(a):fight(a)
});
})();
