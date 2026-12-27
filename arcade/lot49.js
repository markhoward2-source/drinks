/* Follow the Horn: pin the clues together and see whether it is a plot, or only you. */
(()=>{
/* a true link, and what it means in the book */
const L=[
 ['Muted post horn','W.A.S.T.E.','The muted horn is the sign of the underground postal system that calls itself W.A.S.T.E.'],
 ['Pierce Inverarity','Executor','Inverarity’s will names Oedipa to execute his estate, and the trail begins.'],
 ['San Narciso','Echo Courts','Oedipa stays at the Echo Courts motel in San Narciso.'],
 ['The Courier’s Tragedy','Driblette','Randolph Driblette directs the revenge play that first speaks the name Trystero.'],
 ['Yoyodyne','Stanley Koteks','Koteks, an engineer at Yoyodyne, doodles the horn at his desk.'],
 ['Forged stamps','Genghis Cohen','Cohen, the philatelist, finds odd flaws and watermarks in Inverarity’s stamps.'],
 ['The Scope','Mike Fallopian','At The Scope bar Oedipa meets Fallopian and sees mail handed round by a private carrier.'],
 ['Nefastis','Maxwell’s Demon','John Nefastis has a box that he says holds Maxwell’s Demon.'],
 ['Thurn and Taxis','Trystero','The Trystero are said to have fought the Thurn and Taxis postal monopoly in Europe.'],
 ['Dr Hilarius','LSD trial','Her therapist, Dr Hilarius, wants her to join his experiment with LSD.'],
 ['Emory Bortz','Wharfinger','Professor Bortz knows the texts of Wharfinger, who wrote The Courier’s Tragedy.'],
 ['Mr Thoth','Signet ring','Old Mr Thoth has a ring bearing the horn, taken by his grandfather.'],
 ['Lot 49','Passerine','Loren Passerine is the auctioneer who will cry lot 49.'],
 ['Mucho Maas','Disc jockey','Oedipa’s husband Mucho is a disc jockey who used to sell used cars.']];
const HERRING=['A dog with a bone','A lost glove','Tupperware party','Freeway sign','Pizza menu','A wrong number'];
function horn(c,x,y,s,col){
  c.save();c.translate(x,y);c.scale(s,s);c.strokeStyle=c.fillStyle=col;c.lineWidth=2.6;c.lineCap='round';
  c.beginPath();c.arc(-4,0,10,0,TAU);c.stroke();c.beginPath();c.moveTo(-4,-10);c.lineTo(10,-10);c.stroke();poly(c,col,[[8,-13],[20,-19],[20,-1],[8,-7]]);poly(c,col,[[-24,-13],[-18,-10],[-24,-7]]);c.beginPath();c.moveTo(-20,-10);c.lineTo(-4,-10);c.stroke();poly(c,col,[[11,-4],[24,2],[11,8]]);c.restore();
}
function board(c,t){
  c.fillStyle=vgrad(c,-200,840,'#2a1036','#5a1a44','#1a0a24');c.fillRect(-200,-200,760,1040);
  c.save();c.translate(180,330);for(let i=12;i>0;i--){const r=i*36+(t*9)%36;c.strokeStyle=['rgba(255,120,60,.13)','rgba(255,60,140,.13)','rgba(255,200,70,.1)'][i%3];c.lineWidth=11;c.beginPath();for(let k=0;k<=40;k++){const g=k*TAU/40,w=r+Math.sin(g*6+t*.6+i)*5;k?c.lineTo(Math.cos(g)*w,Math.sin(g)*w):c.moveTo(Math.cos(g)*w,Math.sin(g)*w)}c.stroke()}c.restore();
}
function trail(a){
  const P=a.cfg,shuffle=v=>v.map(x=>[Math.random(),x]).sort((p,q)=>p[0]-q[0]).map(p=>p[1]);
  const pairs=shuffle(L.slice(P.from,P.to)).slice(0,P.pairs),cards=[];
  pairs.forEach((p,i)=>{cards.push({s:p[0],pair:i},{s:p[1],pair:i})});shuffle(HERRING).slice(0,P.herrings).forEach(s=>cards.push({s,pair:-1}));
  const list=shuffle(cards),cols=list.length>12?4:3,rows=Math.ceil(list.length/cols),w=(332-(cols-1)*8)/cols,h=Math.min(70,(346-(rows-1)*10)/rows),top=102;
  list.forEach((k,i)=>{k.x=14+(i%cols)*(w+8);k.y=top+Math.floor(i/cols)*(h+10)+(i%2)*3;k.tilt=(sr(i,4)-.5)*.07;k.done=false;k.shake=0});
  let sel=null,found=0,doubt=0,time=0,fact='Tap two clues that belong together.',strings=[],wonAt=0;
  return{
    peek:()=>({list,w,h,sel}),
    down(x,y){
      if(wonAt)return;const k=list.find(k=>!k.done&&x>=k.x&&x<=k.x+w&&y>=k.y&&y<=k.y+h);if(!k)return;
      if(!sel){sel=k;a.sfx('click');return}if(sel===k){sel=null;return}
      if(k.pair>=0&&k.pair===sel.pair){k.done=sel.done=true;strings.push([sel,k,time]);found++;fact=pairs[k.pair][2];a.sfx('bell');if(found===P.pairs)wonAt=time}
      else{doubt++;k.shake=sel.shake=.4;fact=k.pair<0||sel.pair<0?'Perhaps that one means nothing at all.':'No thread joins those. Or none you can prove.';a.sfx('bad');
        if(doubt>=P.doubts){a.lose('Too many false connections: now you cannot tell a plot from your own imagination. Start with the clues you are sure of.')}}
      sel=null},
    update(dt){time+=dt;for(const k of list)k.shake=Math.max(0,k.shake-dt);
      if(wonAt&&time-wonAt>2.6)a.win(doubt===0?3:doubt<=P.doubts/2?2:1,P.done);
      if(!wonAt&&P.time&&time>=P.time)a.lose('The auction has begun without you. Trust your first hunch a little more quickly.')},
    draw(c,t){
      board(c,t);
      if(P.time)a.bar(20,54,320,9,1-time/P.time,'#ffb03a');
      a.text('Threads '+found+' / '+P.pairs,24,80,{size:12,align:'left',weight:700,color:'#ffe2b0'});a.text('Doubt',250,80,{size:12,align:'right',weight:700,color:'#ffe2b0'});for(let i=0;i<P.doubts;i++)disc(c,262+i*(74/P.doubts),80,4,i<doubt?'#ff5a6a':'rgba(255,230,200,.25)');
      for(const k of list){c.save();c.translate(k.x+w/2+Math.sin(k.shake*60)*k.shake*12,k.y+h/2);c.rotate(k.tilt);const on=sel===k;
        c.fillStyle='rgba(0,0,0,.4)';c.fillRect(-w/2+3,-h/2+4,w,h);c.fillStyle=k.done?'#e8b45a':on?'#fff2c8':'#efe4d0';c.fillRect(-w/2,-h/2,w,h);if(on){c.strokeStyle='#ff5a3a';c.lineWidth=3;c.strokeRect(-w/2,-h/2,w,h)}
        a.text(k.s,0,k.s.length>(cols>3?10:14)&&k.s.includes(' ')?-5:3,{size:cols>3?11.5:13,weight:700,color:'#3a1530',maxW:w-8,lh:1.15});
        disc(c,0,-h/2+6,4.4,k.done?'#8a1a3a':'#c0392b');disc(c,-1.4,-h/2+4.6,1.4,'#ffb0a0');c.restore()}
      for(const[p,q,at]of strings){const u=sclamp((time-at)*3),x0=p.x+w/2,y0=p.y+6,x1=x0+(q.x+w/2-x0)*u,y1=y0+(q.y+6-y0)*u;c.strokeStyle='rgba(235,40,70,.9)';c.lineWidth=2;c.beginPath();c.moveTo(x0,y0);c.quadraticCurveTo((x0+x1)/2,(y0+y1)/2+18,x1,y1);c.stroke()}
      a.panel(14,462,332,96,{fill:'rgba(20,6,26,.93)',stroke:'#e8b45a',r:10});horn(c,180,484,.8,'#e8b45a');a.text(fact,180,511,{size:13,color:'#ffeed4',maxW:308,lh:1.3});
      if(wonAt)a.text('It all connects. Or does it?',180,590,{size:18,kind:'display',color:'#ffd27a'});
    }
  };
}
ARCADE.add('lot49',{
  title:'Follow the Horn',sub:'A dead man’s estate, a muted post horn, and far too many coincidences.',
  colors:{accent:'#ffb03a',ink:'#ffeed4',dim:'#d8b4c4',panel:'rgba(30,8,36,.94)',bg:'#1a0a24',on:'#2a0a20'},
  how:'Tap two clues that are linked. Some cards are noise. Every false thread adds to your doubt.',
  winWord:'You saw it',loseWord:'Paranoid',
  music:{file:'lot49',credit:"Deadly Roulette",bpm:108,swing:.12,parts:[
    {seq:'e2 . e2 g2 a2 . b2 . e2 . e2 g2 d3 . b2 . c3 . c3 e3 g3 . e3 . d3 . d3 f#3 a3 . b2 .',wave:'sawtooth',vol:.11,cut:520,len:1.2},
    {seq:'b4 . . g4 a4 - b4 . . . . . . . e5 d5 b4 . . g4 a4 - f#4 . . . . . . . . . c5 . . b4 g4 - e4 . . . . . . . g4 a4 b4 . d5 . b4 - - - . . . . . .',wave:'square',vol:.05,cut:2200,vib:.008,len:.9},
    {seq:'. . . g3+b3 . . . . . . . g3+b3 . . . . . . . g3+c4 . . . . . . . a3+d4 . . . .',wave:'triangle',vol:.08,len:1.4}],
    drums:'k.h.s.hhk.hks.h.'},
  notes:['At The Scope they drink among electronic music; a bar is where this trail first turns strange.',
    'With the fondue at her Tupperware party, the book opens on Oedipa having had too much kirsch: a clear brandy made from cherries.',
    'Kirsch keeps no colour because it is distilled, then rested in glass or steel rather than oak.',
    'Oedipa and Metzger drink from a bottle of wine he brings to the motel, watching one of his old films on television.',
    'A “lot” is one numbered item or bundle in an auction. The book ends as lot 49 is about to be called.'],
  levels:[
    {name:'The will',brief:'Oedipa is named executor. Begin with what is plainly connected.',from:0,to:5,pairs:4,herrings:0,doubts:5,done:'The first threads are pinned.'},
    {name:'San Narciso',brief:'The town is laid out like a circuit board, and the horn keeps turning up.',from:0,to:8,pairs:5,herrings:0,doubts:5,done:'Five threads, and they all seem to lead the same way.'},
    {name:'The underground',brief:'Now some of what you see means nothing. Or so you hope.',from:3,to:11,pairs:5,herrings:2,doubts:5,done:'You have sorted signal from noise.'},
    {name:'The stamps',brief:'Forgeries, professors and old men’s memories.',from:5,to:14,pairs:6,herrings:2,doubts:4,time:80,done:'The history hangs together, alarmingly well.'},
    {name:'The crying',brief:'The auction is about to start. Every thread, quickly, before the doors are locked.',from:0,to:14,pairs:7,herrings:2,doubts:4,time:85,done:'You take your seat. The auctioneer clears his throat.'}],
  cover(c,t){board(c,t);horn(c,180,566,3.2,'#e8b45a')},
  make:trail
});
})();
