/* Nine at Royale: baccarat for play chips against a banker who has tells. */
(()=>{
const RANK=['A','2','3','4','5','6','7','8','9','10','J','Q','K'];
const val=cd=>cd.r<9?cd.r+1:0,total=h=>h.reduce((n,x)=>n+val(x),0)%10;
const draw1=()=>({r:Math.random()*13|0,s:Math.random()*4|0});
const TELLS={ear:'touches his ear',drum:'drums two fingers',cuff:'straightens a cuff',smoke:'draws on his cigarette'};
function suit(c,s,x,y,k){
  c.save();c.translate(x,y);c.scale(k,k);c.fillStyle=s%2?'#b0182c':'#14141a';c.beginPath();
  if(s===0){c.moveTo(0,-9);c.bezierCurveTo(4,-3,10,0,8,4.5);c.bezierCurveTo(6,8,2,6,.6,4);c.lineTo(3,9);c.lineTo(-3,9);c.lineTo(-.6,4);c.bezierCurveTo(-2,6,-6,8,-8,4.5);c.bezierCurveTo(-10,0,-4,-3,0,-9)}
  else if(s===1){c.moveTo(0,8);c.bezierCurveTo(-11,0,-9,-9,-4,-8);c.bezierCurveTo(-2,-7.6,0,-5,0,-4);c.bezierCurveTo(0,-5,2,-7.6,4,-8);c.bezierCurveTo(9,-9,11,0,0,8)}
  else if(s===2){c.arc(0,-4,4.2,0,TAU);c.moveTo(9,3);c.arc(4.8,3,4.2,0,TAU);c.moveTo(-.6,3);c.arc(-4.8,3,4.2,0,TAU);c.moveTo(0,2);c.lineTo(3,9);c.lineTo(-3,9)}
  else{c.moveTo(0,-9);c.lineTo(7,0);c.lineTo(0,9);c.lineTo(-7,0)}
  c.fill();c.restore();
}
function card(c,x,y,cd,flip=1,a){
  /* flip 0 face down .. 1 face up */
  const w=52,h=74,sx=Math.abs(flip*2-1),up=flip>.5;c.save();c.translate(x,y);c.scale(Math.max(.04,sx),1);
  c.fillStyle='rgba(0,0,0,.4)';c.fillRect(-w/2+3,-h/2+4,w,h);c.beginPath();c.roundRect(-w/2,-h/2,w,h,5);c.fillStyle=up?'#f6f0e2':'#5a0f1c';c.fill();c.strokeStyle=up?'#b9ab8c':'#d9b866';c.lineWidth=1.2;c.stroke();
  if(up){a.text(RANK[cd.r],-w/2+12,-h/2+13,{size:cd.r===9?15:18,weight:700,color:cd.s%2?'#b0182c':'#14141a'});suit(c,cd.s,-w/2+12,-h/2+31,.7);suit(c,cd.s,6,12,1.7)}
  else{c.strokeStyle='rgba(217,184,102,.6)';c.lineWidth=.9;c.strokeRect(-w/2+5,-h/2+5,w-10,h-10);for(let i=-3;i<=3;i++){c.beginPath();c.moveTo(-w/2+6,i*10);c.lineTo(0,i*10-12);c.lineTo(w/2-6,i*10);c.stroke()}}
  c.restore();
}
function chip(c,x,y,r,col){disc(c,x,y+2,r,'rgba(0,0,0,.4)');disc(c,x,y,r,col);c.strokeStyle='#f4eedf';c.lineWidth=r*.24;c.setLineDash([r*.42,r*.42]);c.beginPath();c.arc(x,y,r*.82,0,TAU);c.stroke();c.setLineDash([]);disc(c,x,y,r*.55,col);c.strokeStyle='rgba(244,238,223,.7)';c.lineWidth=1;c.beginPath();c.arc(x,y,r*.5,0,TAU);c.stroke()}
function room(c,t){
  c.fillStyle=vgrad(c,-200,640,'#05070a','#10151c','#05070a');c.fillRect(-200,-200,760,1040);
  c.strokeStyle='rgba(201,166,90,.13)';c.lineWidth=1;for(let i=-6;i<14;i++){const x=i*56;c.beginPath();c.moveTo(x,-100);c.lineTo(x,330);c.stroke();c.beginPath();c.arc(x+28,62,28,Math.PI,TAU);c.stroke()}
  halo(c,180,150,200,'255,214,140',.16+.01*Math.sin(t*5));
}
/* the banker: dinner jacket, face half in shadow; k runs 0..1 while he gives a tell */
function banker(c,t,tell,k){
  c.save();c.translate(180,170);
  const up=Math.sin(Math.min(1,k)*Math.PI),skin='#caa084',coat='#0c0f14';
  c.fillStyle=coat;c.beginPath();c.moveTo(-64,70);c.quadraticCurveTo(-62,-8,-22,-20);c.lineTo(0,-6);c.lineTo(22,-20);c.quadraticCurveTo(62,-8,64,70);c.fill();
  poly(c,'#eee8da',[[-14,-20],[0,36],[14,-20]]);poly(c,'#1a1d25',[[-30,-16],[-4,40],[-13,-4],[-23,-6]]);poly(c,'#1a1d25',[[30,-16],[4,40],[13,-4],[23,-6]]);
  poly(c,'#050608',[[-11,-18],[-1,-13],[-11,-8]]);poly(c,'#050608',[[11,-18],[1,-13],[11,-8]]);disc(c,0,-13,2.6,'#050608');disc(c,0,6,1.4,'#20242c');disc(c,0,20,1.4,'#20242c');
  c.fillStyle=skin;c.fillRect(-9,-32,18,14);c.beginPath();c.ellipse(0,-50,21,26,0,0,TAU);c.fill();
  c.save();c.beginPath();c.ellipse(0,-50,21,26,0,0,TAU);c.clip();c.fillStyle='rgba(12,10,16,.45)';c.fillRect(2,-80,30,60);c.restore();
  c.fillStyle='#15100e';c.beginPath();c.moveTo(-21,-52);c.quadraticCurveTo(-24,-82,2,-79);c.quadraticCurveTo(25,-76,21,-50);c.quadraticCurveTo(14,-70,-6,-66);c.quadraticCurveTo(-18,-64,-21,-52);c.fill();
  line(c,'#2a1c16',2,-13,-55,-5,-54);line(c,'#2a1c16',2,13,-55,5,-54);const blink=sfrac(t*.23)>.96;for(const x of[-8.5,8.5]){if(blink)line(c,'#2a1c16',1.4,x-3,-50,x+3,-50);else{disc(c,x,-50,1.9,'#14100e')}}
  c.strokeStyle='#7a4c3c';c.lineWidth=1.6;c.beginPath();c.moveTo(-6,-35);c.quadraticCurveTo(1,-33,8,-36);c.stroke();line(c,'rgba(90,55,40,.5)',1.2,0,-48,-2.6,-42);
  /* resting arms, then the tell */
  const arm=(side,hx,hy,pose,ang)=>{const sh=[side*44,-4],el=[side*(56-up*4),34],h=[hx,hy];limb(c,coat,sh,el,h,20,15,9);const d=Math.hypot(el[0]-hx,el[1]-hy)||1,ux=(el[0]-hx)/d,uy=(el[1]-hy)/d;line(c,'#eee8da',9,hx+ux*4,hy+uy*4,hx+ux*8,hy+uy*8);hand(c,skin,hx,hy,ang,1.35,pose,side)};
  let l=[-20,52,'rest',0],r=[20,52,'rest',Math.PI];
  if(tell==='ear')r=[20+up*9,52-up*100,up>.4?'grip':'rest',Math.PI+up*1.5];
  if(tell==='drum')l=[-24,52-Math.abs(Math.sin(t*16))*7*up,'open',.15];
  if(tell==='cuff'){r=[20-up*42,52-up*12,up>.4?'grip':'rest',Math.PI];l=[-20+up*6,52-up*14,'rest',0]}
  if(tell==='smoke')r=[20-up*15,52-up*78,'grip',Math.PI+up*1.1];
  arm(-1,...l);arm(1,...r);
  if(tell==='smoke'&&k>0){const x=r[0]-7,y=r[1]-5;line(c,'#f4f0e6',3,x,y,x-12,y-3);disc(c,x-13,y-3,2,'#ff7a30');for(let i=0;i<9;i++){const q=sfrac(t*.5+i/9);disc(c,x-14+Math.sin(q*7+i)*6*q,y-6-q*54,1.5+q*6,`rgba(200,200,215,${.22*(1-q)*up})`)}}
  c.restore();
}
function table(c){
  c.fillStyle='#2a1408';c.beginPath();c.ellipse(180,452,250,214,0,Math.PI,TAU);c.lineTo(430,840);c.lineTo(-70,840);c.fill();
  c.fillStyle=vgrad(c,246,640,'#127048','#0a4a30','#052318');c.beginPath();c.ellipse(180,462,236,208,0,Math.PI,TAU);c.lineTo(416,840);c.lineTo(-56,840);c.fill();
  c.strokeStyle='rgba(217,184,102,.75)';c.lineWidth=1.6;c.beginPath();c.ellipse(180,470,218,200,0,Math.PI*1.04,Math.PI*1.96);c.stroke();c.lineWidth=.7;c.beginPath();c.ellipse(180,476,208,192,0,Math.PI*1.05,Math.PI*1.95);c.stroke();
}
function play(a){
  const P=a.cfg;let chips=P.start,left=P.hands,bet=0,phase='tell',t0=0,time=0,me=[],him=[],tell='ear',msg='',strong=false,swapped=false,shown=[];
  const need=()=>Math.min(P.ante,chips);
  function deal(){
    if(P.swap&&left===Math.ceil(P.hands/2)&&!swapped){swapped=true;msg='He has noticed you watching…'}
    him=[draw1(),draw1()];me=[draw1(),draw1()];const h=total(him);strong=h>=6;const weak=h<=3;
    let say=strong?'strong':weak?'weak':Math.random()<.5?'strong':'weak';
    if((strong||weak)&&Math.random()>P.truth)say=say==='strong'?'weak':'strong';
    const set=swapped?{strong:P.tells.weak,weak:P.tells.strong}:P.tells;
    tell=set[say];if(h===4||h===5){tell=Object.keys(TELLS).find(x=>x!==P.tells.strong&&x!==P.tells.weak)}
    phase='tell';t0=time;bet=0;shown=[time,time+.16,time+.32,time+.48];for(let i=0;i<4;i++)setTimeout(()=>a.sfx('card'),i*160);
  }
  deal();
  const go=p=>{phase=p;t0=time};
  const place=n=>{bet=Math.min(chips,Math.max(n,need()));a.sfx('chip');go('show')};
  const resolve=()=>{
    const p=total(me),b=total(him);
    if(p>b){chips+=bet;msg='You win '+bet+': '+p+' to '+b;a.sfx('good')}
    else if(b>p){chips-=bet;msg='The bank takes '+bet+': '+b+' to '+p;a.sfx('bad')}
    else{msg='Égalité at '+p+'. Stakes returned.';a.sfx('click')}
    left--;go('done');
  };
  const bankerTurn=()=>{const p=total(me),b=total(him),third=me[2];
    /* he draws on low totals, and reads your third card on 3 to 5 */
    let take=b<=2||(b===3&&(!third||val(third)!==8))||(b===4&&(!third||(val(third)>=2&&val(third)<=7)))||(b===5&&(!third||(val(third)>=4&&val(third)<=7)));
    if(p>=8&&!third)take=false;if(take){him.push(draw1());a.sfx('card')}go('bank')};
  const decide=()=>{const p=total(me),b=total(him);if(p>=8||b>=8){go('bank');return}if(p<=4){me.push(draw1());a.sfx('card');msg='Below five: you must draw.';go('mine')}else if(p===5)go('choose');else bankerTurn()};
  return{
    peek:()=>({phase,tell,chips,left,swapped,me}),
    update(dt){
      time+=dt;const k=time-t0;
      if(phase==='tell'&&k>1.5)go('bet');
      else if(phase==='show'&&k>.7)decide();
      else if(phase==='mine'&&k>.8)bankerTurn();
      else if(phase==='bank'&&k>.9)resolve();
      else if(phase==='done'&&k>1.9){
        if(chips>=P.goal)a.win(left>=P.hands*.45?3:left>=P.hands*.2?2:1,'You leave the table with '+chips+' and '+left+' hands in hand.');
        else if(chips<=0)a.lose('Cleaned out. Bet small when he is strong and heavily when he is weak.');
        else if(left<=0)a.lose('The casino is closing and you hold '+chips+' of '+P.goal+'. Press harder when his tell says he is weak.');
        else{msg='';deal()}}
    },
    draw(c,t){
      const k=time-t0;
      room(c,t);banker(c,t,tell,phase==='tell'?k/1.5:phase==='bet'?.5:0);table(c);
      const open=phase==='bank'||phase==='done';
      him.forEach((cd,i)=>{const at=shown[i*2]??0,u=sclamp((time-at)*4);card(c,180+(i-(him.length-1)/2)*58,276-(1-u)*60,cd,open?sclamp(phase==='bank'?k*3-i*.3:1):0,a)});
      me.forEach((cd,i)=>{const at=shown[i*2+1]??0,u=sclamp((time-at)*4),face=['tell','bet'].includes(phase)?0:phase==='show'?sclamp(k*3-i*.35):1;card(c,180+(i-(me.length-1)/2)*58,404+(1-u)*60,cd,face,a)});
      if(open)a.text('Bank  '+total(him),180,328,{size:14,weight:700,color:'#f1e3bd'});
      if(!['tell','bet'].includes(phase))a.text('You  '+total(me),180,454,{size:14,weight:700,color:'#f1e3bd'});
      /* your stake and your stack */
      if(bet)for(let i=0;i<Math.min(8,Math.ceil(bet/15));i++)chip(c,306,392-i*5,15,'#8a1626');
      if(bet)a.text(String(bet),306,418,{size:13,weight:700});
      for(let i=0;i<Math.min(12,Math.ceil(chips/40));i++)chip(c,46+(i>5?28:0),404-(i%6)*5,13,i>5?'#1d4f8a':'#1c1c22');
      a.panel(20,52,104,40,{r:10});a.text('Chips',72,64,{size:10,color:'#b9ab8c'});a.text(String(chips),72,80,{size:16,weight:700});
      a.panel(128,52,104,40,{r:10});a.text('Goal',180,64,{size:10,color:'#b9ab8c'});a.text(String(P.goal),180,80,{size:16,weight:700,color:'#e3c27a'});
      a.panel(236,52,104,40,{r:10});a.text('Hands left',288,64,{size:10,color:'#b9ab8c'});a.text(String(left),288,80,{size:16,weight:700});
      const line2=phase==='tell'||phase==='bet'?'The banker '+TELLS[tell]+'.':msg;
      if(line2){a.panel(16,474,328,34,{r:17,fill:'rgba(3,8,8,.85)',stroke:'rgba(217,184,102,.5)'});a.text(line2,180,492,{size:14,maxW:312})}
      if(phase==='bet'){[10,25,50].forEach((n,i)=>a.btn(String(Math.max(n,need())),16+i*83,520,78,46,()=>place(n),{off:chips<Math.max(n,need()),sound:null,size:17}));a.btn('All in',265,520,79,46,()=>place(chips),{main:true,sound:null})}
      else if(phase==='choose'){a.btn('Draw a card',16,520,160,46,()=>{me.push(draw1());a.sfx('card');msg='You draw.';go('mine')},{main:true});a.btn('Stand on five',184,520,160,46,()=>{msg='You stand.';bankerTurn()})}
      if(!swapped)a.text('Strong: he '+TELLS[P.tells.strong]+'. Weak: he '+TELLS[P.tells.weak]+'.',180,586,{size:10.5,color:'#c9bd9c',maxW:344});
      if(swapped)a.text('His habits have changed. Watch what each one meant.',180,586,{size:11,color:'#ff9d95',maxW:330});
      a.text('Play chips only. Closest to nine wins.',180,624,{size:11,color:'#8fa398'});
    }
  };
}
ARCADE.add('bond',{
  title:'Nine at Royale',sub:'A high table on the French coast, and a banker who cannot quite keep still.',
  colors:{accent:'#d9b866',ink:'#f4eedf',dim:'#b9b29c',panel:'rgba(8,12,16,.93)',bg:'#05070a'},
  how:'Read his tell, then stake your chips. Cards count to nine: tens and pictures are nothing. On exactly five you choose whether to draw.',
  winWord:'The bank is broken',loseWord:'Cleaned out',
  music:{file:'bond2',credit:"Surf Inspector",bpm:112,swing:.3,parts:[
    {seq:'g2 . a#2 . c3 . d3 . f3 . d3 . c3 . a#2 . d#2 . g2 . a#2 . c3 . d3 . c3 . a#2 . a2 .',wave:'triangle',vol:.3,cut:900,len:1.6},
    {seq:'. . . . . . . . d5 - . a#4 g4 - - . . . . . . . . . f5 . d#5 d5 - - . . . . g4 a#4 d5 - - . . . . . . . . . a#4 - c5 . d5 - a4 - . . . .',wave:'sine',vol:.13,vib:.01,attack:.05,len:.95},
    {seq:'. . . a#3+d4 . . . . . . . a#3+d4 . . . . . . . g3+c4 . . . . . . . a3+c4 . . . .',wave:'sawtooth',vol:.045,cut:1400,len:.8}],
    drums:'h.hbh.hbh.hbh.hb'},
  notes:['The Vesper, named in Casino Royale: three measures of gin, one of vodka, half a measure of Kina Lillet, shaken, with a thin slice of lemon peel.',
    'In the same book the drink on a sunny terrace is an Americano: Campari, sweet vermouth and soda.',
    'At dinner the choice is Taittinger blanc de blancs: champagne made only from white grapes, usually Chardonnay.',
    'Vodka served very cold with caviar is how it appears at that dinner, the food chosen as carefully as the drink.',
    'Kina Lillet no longer exists in its old form. Lillet was reformulated to be less bitter, so many bartenders use Cocchi Americano.'],
  levels:[
    {name:'An easy table',brief:'Turn 100 chips into 140. This banker’s habits are very reliable.',start:100,goal:140,hands:12,ante:10,truth:.97,tells:{strong:'ear',weak:'drum'}},
    {name:'Higher stakes',brief:'Reach 170. He lets the odd false sign slip.',start:100,goal:170,hands:14,ante:10,truth:.93,tells:{strong:'cuff',weak:'ear'}},
    {name:'The private room',brief:'The minimum is now twenty. Reach 220.',start:120,goal:220,hands:14,ante:20,truth:.9,tells:{strong:'smoke',weak:'cuff'}},
    {name:'A careful opponent',brief:'Halfway through the night he changes his habits. Watch, and relearn them.',start:150,goal:300,hands:16,ante:20,truth:.92,swap:true,tells:{strong:'drum',weak:'smoke'}},
    {name:'Break the bank',brief:'Turn 200 into 500. He lies more often, the minimum is twenty-five, and nerve matters.',start:200,goal:500,hands:18,ante:25,truth:.86,tells:{strong:'ear',weak:'cuff'}}],
  cover(c,t){room(c,t);banker(c,t,'smoke',.5);table(c);const a={text:(s,x,y,o)=>{c.fillStyle=o.color;c.font=`700 ${o.size}px serif`;c.textAlign='center';c.textBaseline='middle';c.fillText(s,x,y)}};card(c,150,560,{r:8,s:0},1,a);card(c,210,564,{r:0,s:1},1,a);chip(c,90,590,18,'#8a1626');chip(c,278,588,18,'#1d4f8a')},
  make:play
});
})();
