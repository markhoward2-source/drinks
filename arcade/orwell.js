/* Records Department: correct the past by today's rules, and write your own when the telescreen is not looking. */
(()=>{
const pickOf=a=>a[Math.random()*a.length|0],INK='#1d1c18',PAPER='#d9d3bd';
const N=['Comrade Withers','Comrade Syme','Comrade Ogden','Comrade Parsons','Comrade Tillotson'];
/* each rule makes a memo: the old text, the approved correction and a tempting wrong one */
const RULES={
  ration:{text:'Rations never fall. A cut must be reported as a rise.',make(){const g=pickOf(['chocolate','razor blades','boot laces','coffee']),hi=20+(Math.random()*5|0)*5,lo=hi-5;return[`Forecast: the ${g} ration will be cut from ${hi} to ${lo}.`,`The ${g} ration has been raised to ${lo}.`,`The ${g} ration has been cut to ${lo}.`]}},
  unperson:{text:'Vaporised persons never existed. Strike out their names: today, Withers and Syme.',make(){const who=pickOf(['Comrade Withers','Comrade Syme']),ok=pickOf(['Comrade Ogilvy','Comrade Tillotson']),job=pickOf(['the canteen drive','the Hate Week banners','the tube repairs']);return[`${who} was praised for ${job}.`,`${ok} was praised for ${job}.`,`${who}, now absent, led ${job}.`]}},
  speak:{text:'Newspeak only: ungood for bad, plusgood for very good, unlight for dark.',make(){const[o,r,w]=pickOf([['The harvest was bad.','The harvest was ungood.','The harvest was not good.'],['The speech was very good.','The speech was plusgood.','The speech was most good.'],['The stairwell is dark.','The stairwell is unlight.','The stairwell is dim.'],['Output was very bad.','Output was plusungood.','Output was very ungood.'],['A very good quarter.','A plusgood quarter.','A great quarter.']]);return[o,r,w]}},
  war:{text:'Oceania has always been at war with today’s enemy, and always allied with the other.',make(st){const e=st.enemy,f=e==='Eastasia'?'Eurasia':'Eastasia',v=pickOf([[`Our ally ${e} sends its greetings.`,`Our ally ${f} sends its greetings.`,`Our old ally ${e} sends its greetings.`],[`Troops hold firm against ${f}.`,`Troops hold firm against ${e}.`,`Troops no longer fight ${f}.`],[`Prisoners from ${f} were paraded.`,`Prisoners from ${e} were paraded.`,`Prisoners from both powers were paraded.`]]);return v}},
  plan:{text:'The Party’s forecasts are always right. Make the forecast match what happened.',make(){const what=pickOf(['boots','pig iron','steel','textbooks']),said=50+(Math.random()*5|0)*10,got=said-20;return[`Plan: ${said} million ${what}. Actual: ${got} million.`,`Plan: ${got} million ${what}. Plan fulfilled.`,`Plan: ${said} million ${what}. Shortfall explained.`]}}
};
function office(c,t){
  c.fillStyle=vgrad(c,-200,640,'#3a3d36','#55584c','#2a2b25');c.fillRect(-200,-200,760,1040);
  c.strokeStyle='rgba(20,22,18,.35)';c.lineWidth=1;for(let y=60;y<430;y+=26){c.beginPath();c.moveTo(-200,y);c.lineTo(560,y);c.stroke();for(let x=-200+((y/26)%2)*30;x<560;x+=60){c.beginPath();c.moveTo(x,y);c.lineTo(x,y+26);c.stroke()}}
  /* pneumatic tubes */
  for(const[x,w]of[[6,16],[338,16]]){const g=c.createLinearGradient(x,0,x+w,0);g.addColorStop(0,'#24261f');g.addColorStop(.45,'#8f9384');g.addColorStop(1,'#1c1e18');c.fillStyle=g;c.fillRect(x,-200,w,640);for(let y=40;y<440;y+=92){c.fillStyle='#191a15';c.fillRect(x-2,y,w+4,6)}}
  c.fillStyle=vgrad(c,430,640,'#4a3b2a','#1d160f');c.fillRect(-200,430,760,420);line(c,'#8a7050',3,-200,430,560,430);
  for(let i=0;i<16;i++)line(c,'rgba(0,0,0,.18)',1,-200,444+i*13,560,446+i*13);
}
/* the telescreen: shutter down = safe. open 0..1 */
function screen(c,t,x,y,w,h,open,alarm){
  c.fillStyle='#14150f';c.fillRect(x-8,y-8,w+16,h+16);c.strokeStyle='#8f9384';c.lineWidth=2;c.strokeRect(x-8,y-8,w+16,h+16);for(const[a,b]of[[x-4,y-4],[x+w+4,y-4],[x-4,y+h+4],[x+w+4,y+h+4]])disc(c,a,b,2,'#8f9384');
  c.fillStyle=alarm?'#3a0d0a':'#10231d';c.fillRect(x,y,w,h);c.save();c.beginPath();c.rect(x,y,w,h);c.clip();const cx=x+w/2,cy=y+h/2,lid=Math.max(.02,open)*h*.42;
  c.fillStyle='#c9d4c0';c.beginPath();c.moveTo(cx-w*.36,cy);c.quadraticCurveTo(cx,cy-lid*1.7,cx+w*.36,cy);c.quadraticCurveTo(cx,cy+lid*1.7,cx-w*.36,cy);c.fill();
  c.save();c.clip();const ix=cx+(open>.9?Math.sin(t*1.7)*w*.14:0);disc(c,ix,cy,h*.27,'#8a1f14');disc(c,ix,cy,h*.19,'#c0391f');disc(c,ix,cy,h*.09,'#0d0705');disc(c,ix-5,cy-6,3.4,'rgba(255,255,255,.85)');c.restore();
  c.strokeStyle='#0c1712';c.lineWidth=3;c.beginPath();c.moveTo(cx-w*.36,cy);c.quadraticCurveTo(cx,cy-lid*1.7,cx+w*.36,cy);c.quadraticCurveTo(cx,cy+lid*1.7,cx-w*.36,cy);c.stroke();
  c.fillStyle='rgba(0,0,0,.18)';for(let yy=y+(t*14)%5;yy<y+h;yy+=5)c.fillRect(x,yy,w,1.4);c.restore();
  if(open>.9){c.fillStyle=`rgba(200,60,40,${.06+.02*Math.sin(t*9)})`;c.beginPath();c.moveTo(cx-40,y+h);c.lineTo(cx+40,y+h);c.lineTo(cx+190,640);c.lineTo(cx-190,640);c.fill()}
}
function records(a){
  const P=a.cfg,st={enemy:'Eurasia'};
  let done=0,strikes=0,diary=0,time=0,holding=false,eye='shut',eyeT=P.shut[1],memo,opts,stampAt=-9,stampOk=true,slide=-9,banner='',bannerT=0,switched=false,pen=0;
  const next=()=>{const id=pickOf(P.rules),[o,r,w]=RULES[id].make(st);memo={o,id};opts=Math.random()<.5?[[r,true],[w,false]]:[[w,false],[r,true]];slide=time};
  next();
  const BOOK={x:20,y:540,w:320,h:58};
  return{
    peek:()=>({opts,eye,diary,done,strikes}),
    down(x,y){
      if(x>=BOOK.x&&x<=BOOK.x+BOOK.w&&y>=BOOK.y&&y<=BOOK.y+BOOK.h){holding=true;return}
      for(let i=0;i<2;i++){const by=396+i*62;if(y>=by&&y<=by+56&&x>=20&&x<=340&&time-stampAt>.5){
        const ok=opts[i][1];stampAt=time;stampOk=ok;a.sfx('stamp');
        if(ok)done++;else{strikes++;a.sfx('bad');banner='Thoughtcrime noted. '+RULES[memo.id].text;bannerT=3}
        if(strikes>=3){a.lose('Three errors. Your name will be corrected too. Read the rules card before you stamp.');return}
        next();return}}
    },
    up(){holding=false},
    update(dt){
      time+=dt;eyeT-=dt;bannerT-=dt;
      if(eyeT<=0){if(eye==='shut'){eye='warn';eyeT=P.warn;a.sfx('click')}else if(eye==='warn'){eye='open';eyeT=P.open[0]+Math.random()*(P.open[1]-P.open[0]);a.sfx('horn')}else{eye='shut';eyeT=P.shut[0]+Math.random()*(P.shut[1]-P.shut[0])}}
      if(holding){if(eye==='open'){a.lose('The telescreen saw the pen in your hand. Lift your finger the moment the shutter flickers.');return}diary=Math.min(1,diary+dt/P.write);pen-=dt;if(pen<=0){pen=.16;a.sfx('reel')}}
      if(P.flip&&!switched&&done>=Math.ceil(P.memos/2)){switched=true;st.enemy='Eastasia';banner='ANNOUNCEMENT: the enemy is Eastasia. The enemy has always been Eastasia.';bannerT=5;a.sfx('siren');next()}
      if(done>=P.memos&&diary>=1){const left=1-time/P.time;a.win(strikes===0&&left>.2?3:strikes<2?2:1,'Shift complete: '+done+' records put right, and one page that is true.');return}
      if(time>=P.time)a.lose(done<P.memos?'The shift ended with your tray still full. Stamp faster; write when the shutter is down.':'Your work is done, but the diary page is unfinished. Use every moment the shutter is down.');
    },
    draw(c,t){
      office(c,t);
      const open=eye==='shut'?0:eye==='warn'?(Math.sin(time*26)>0?.16:0):1;
      screen(c,t,112,54,136,76,open,eye==='open');
      a.text(eye==='open'?'WATCHING':eye==='warn'?'stirring…':'shutter down',180,148,{size:12,weight:700,color:eye==='open'?'#ff8a70':eye==='warn'?'#ffd27a':'#a9d0b0'});
      a.bar(20,162,320,9,1-time/P.time,'#b9a25a');
      a.text('Records '+Math.min(done,P.memos)+' / '+P.memos,30,186,{size:12,align:'left',color:PAPER,weight:600});a.text('Errors '+strikes+' / 3',330,186,{size:12,align:'right',color:strikes?'#ff9d85':PAPER,weight:600});
      /* the rules card */
      a.panel(34,198,292,P.rules.length>2?84:62,{fill:'#22241d',stroke:'#6d7061',r:4});
      let ry=211;for(const id of P.rules){const txt=id==='war'?'War: Oceania has always fought '+st.enemy+'.':{ration:'Rations only ever rise.',unperson:'Withers and Syme never existed.',speak:'Newspeak: ungood, plusgood, unlight.',plan:'Forecasts were always right.'}[id];a.text('• '+txt,46,ry,{size:11.5,align:'left',color:'#d9d3bd',maxW:272});ry+=P.rules.length>2?15:20}
      /* the memo arrives by tube */
      const u=sclamp((time-slide)*4),my=292;c.save();c.translate((1-u)*260,0);
      c.fillStyle='rgba(0,0,0,.35)';c.fillRect(30,my+5,306,88);c.fillStyle=PAPER;c.fillRect(24,my,312,88);c.strokeStyle='#8d876f';c.strokeRect(30,my+6,300,76);
      a.text('TIMES · to be rectified',180,my+19,{size:10,color:'#7a2a1c',weight:700});a.text(memo.o,180,my+44,{size:15,color:INK,maxW:284,lh:1.25});c.restore();
      opts.forEach(([s],i)=>{const by=396+i*62;a.panel(20,by,320,56,{fill:'#ece7d4',stroke:'#2a2b25',r:4});a.text(s,180,by+(s.length>40?19:28),{size:14,color:INK,maxW:300,lh:1.25})});
      const since=time-stampAt;if(since<.6){c.save();c.translate(268,318);c.rotate(-.2);c.globalAlpha=1-Math.max(0,since-.3)*3.3;const k=1+Math.max(0,.15-since)*4;c.scale(k,k);c.strokeStyle=c.fillStyle=stampOk?'#2d5a3a':'#a3261a';c.lineWidth=3;c.strokeRect(-52,-17,104,34);a.text(stampOk?'RECTIFIED':'ERROR',0,1,{size:15,weight:700,color:stampOk?'#2d5a3a':'#a3261a'});c.restore()}
      /* the diary */
      a.panel(BOOK.x,BOOK.y,BOOK.w,BOOK.h,{fill:holding?'#6a2b22':'#3b1d18',stroke:holding?'#e8c890':'#8a5a48',r:6});
      a.text(diary>=1?'The page is written':holding?'Writing… lift if the eye stirs':'Hold to write in your diary',180,BOOK.y+22,{size:14,color:'#f0e2c4',weight:600});
      a.bar(40,BOOK.y+39,280,7,diary,'#e8c890');
      if(bannerT>0){a.panel(20,214,320,62,{fill:'rgba(120,24,16,.97)',stroke:'#ffd2a0',r:4});a.text(banner,180,banner.length>52?236:245,{size:13,color:'#fff0e0',maxW:300,weight:600})}
      a.text('Stamp the approved version. Never write while it watches.',180,620,{size:11,color:'#b9b6a0'});
    }
  };
}
ARCADE.add('orwell',{
  title:'Records Department',sub:'Yesterday must agree with today. Your diary need not.',
  colors:{accent:'#d9b36a',ink:'#ece7d4',dim:'#b9b6a0',panel:'rgba(24,26,20,.95)',bg:'#191a15'},
  how:'Tap the version the rules card approves. Hold the diary to write, and lift your finger before the telescreen opens.',
  winWord:'Unobserved',loseWord:'Vaporised',
  music:{file:'orwell',credit:"Basic Implosion",bpm:84,parts:[
    {seq:'c2 . . . c2 . g1 . c2 . . . c2 . d#2 . f2 . . . f2 . c2 . g2 . . . g1 . b1 .',wave:'square',vol:.09,cut:380,len:1.2},
    {seq:'. . . . . . . . . . . . . . . . g4 - - g#4 g4 - - - . . . . . . . . . . . . . . . . . . . . . . . . d#4 - - d4 c4 - - - . . . . . . . .',wave:'sine',vol:.07,vib:.006,attack:.2,len:1}],
    drums:'k.......k.....ss'},
  notes:['Victory Gin is what the Party provides: Winston likens its smell to Chinese rice spirit. Real gin takes its flavour from juniper.',
    'In the Ministry canteen the gin comes in handleless china mugs, gulped with a grimace over the stew.',
    'The proles drink beer. An old man in a pub grumbles that a litre is too much and half a litre not enough: he wants a pint.',
    'At O’Brien’s flat Winston tastes wine for the first time, having only ever read about it.',
    'At the Chestnut Tree Café the gin is flavoured with cloves.'],
  levels:[
    {name:'Monday',brief:'A light tray. One rule, and a telescreen that mostly minds its own business.',rules:['ration'],memos:6,time:60,write:8,warn:1.3,open:[2,3],shut:[4,6]},
    {name:'Unpersons',brief:'Some colleagues have never existed. See that the record agrees.',rules:['ration','unperson'],memos:8,time:65,write:9,warn:1.1,open:[2,3.4],shut:[3.5,5.5]},
    {name:'Newspeak',brief:'The Eleventh Edition is in force. Fewer words, fewer mistakes.',rules:['ration','unperson','speak'],memos:9,time:70,write:10,warn:.95,open:[2.2,3.6],shut:[3,5]},
    {name:'The war',brief:'Know who the enemy is. Today, at least.',rules:['unperson','speak','war'],memos:10,time:75,write:11,warn:.85,open:[2.4,3.8],shut:[2.8,4.6]},
    {name:'Hate Week',brief:'Everything changes halfway through the shift, and it has always been so.',rules:['ration','speak','war','plan'],memos:12,time:90,write:12,warn:.75,open:[2.4,4],shut:[2.6,4.4],flip:true}],
  cover(c,t){office(c,t);screen(c,t,92,520,176,90,(Math.sin(t*.8)+1)/2,false)},
  make:records
});
})();
