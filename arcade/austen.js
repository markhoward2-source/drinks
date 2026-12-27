/* The Netherfield Ball: hold your own in conversation, then keep your feet through the figure. */
(()=>{
/* each turn: who speaks, what they say, then three replies: best, passable, poor */
const TALK=[
 [['Mrs Bennet','You will dance, of course? There is such a shortage of gentlemen.',['With pleasure, if anyone will have me.','I suppose one must.','Only if the gentleman is rich.']],
  ['Charlotte Lucas','That tall man by the wall has not spoken to a soul all evening.',['Perhaps he is shy. We should not judge him yet.','He does look rather cross.','What a disagreeable, proud creature!']],
  ['Mr Bingley','Do you like a country assembly?',['Very much, when the company is as cheerful as this.','It passes an evening.','I find it sadly provincial.']]],
 [['Sir William Lucas','Dancing is one of the first refinements of polished society, is it not?',['It certainly shows people at their happiest.','So I have heard it said.','Every savage can dance, sir.']],
  ['Mr Darcy','I did not expect to find you here.',['Meryton is small, sir. We are all found sooner or later.','Nor I you.','Then you may leave again.']],
  ['Miss Bingley','Pray, do you play? We are all so eager to hear you.',['A little, and badly. You must judge for yourself.','If you insist.','Far better than you, I imagine.']]],
 [['Mr Collins','I flatter myself that my patroness would approve of this dance.',['Her approval must be a great comfort to you.','No doubt.','Does she choose your partners too?']],
  ['Mr Wickham’s friend','You have heard what is said of Mr Darcy and the living?',['I have heard one side of it, which is not the whole.','I had heard something.','Every word, and I believe it all.']],
  ['Mr Darcy','What think you of books?',['That we each find different things in them.','I cannot talk of books in a ballroom.','I am sure you never read any I like.']]],
 [['Lady Catherine','You have no governess? Your mother must have been a slave to your education.',['We were never denied the means of learning, ma’am.','We managed, ma’am.','Some of us managed better without one.']],
  ['Colonel Fitzwilliam','My cousin is poor company at cards. Has he always been so?',['He may improve on acquaintance. Most people do.','I hardly know him.','He is poor company everywhere.']],
  ['Mr Darcy','I have not the talent of conversing easily with strangers.',['Like the pianoforte, perhaps it wants only practice.','That is unfortunate.','Clearly.']]],
 [['Mrs Reynolds','He was always the sweetest-tempered child. Did you know that?',['I begin to think I knew very little.','I did not.','He has grown out of it.']],
  ['Miss Darcy','My brother has told me so much of you.',['Then I hope we may soon judge each other for ourselves.','Has he indeed?','None of it good, I expect.']],
  ['Mr Darcy','If your feelings are still what they were, tell me so at once.',['My feelings are quite changed. I should be glad to tell you how.','I hardly know what to say.','I believe they are worse.']]]];
const DIRS=['←','↑','↓','→'],FREQ=[392,494,587,784],COLS=['#c96f86','#6f9a72','#6d86b8','#c29446'];
const WALL=['#ead9c4','#dfe4cf','#e6d3df','#d5dfe8','#ecdfbb'],GOWN=['#e9e0c8','#b8cbb0','#f3eee2','#d8b7c6','#f0e2b2'];
function hall(c,t,n){
  c.fillStyle=WALL[n];c.fillRect(-200,-200,760,1040);
  for(let i=-3;i<8;i++){const x=i*90+10;c.fillStyle='rgba(255,255,255,.34)';c.fillRect(x,40,8,330);c.strokeStyle='rgba(120,90,60,.28)';c.lineWidth=1;c.strokeRect(x+20,120,56,180);c.strokeRect(x+26,126,44,168)}
  /* tall windows onto the night */
  for(const x of[66,294]){c.fillStyle='#22304f';c.beginPath();c.moveTo(x-30,300);c.lineTo(x-30,150);c.quadraticCurveTo(x,108,x+30,150);c.lineTo(x+30,300);c.fill();c.strokeStyle='#f7efdc';c.lineWidth=2.4;c.stroke();line(c,'#f7efdc',1.4,x,128,x,300);for(const y of[190,245])line(c,'#f7efdc',1.4,x-30,y,x+30,y);
    for(let i=0;i<9;i++)disc(c,x-26+sr(i,x)*52,140+sr(i,x+1)*140,.9,'rgba(255,245,210,.8)');
    for(const d of[-1,1]){c.fillStyle='#9a4a5a';c.beginPath();c.moveTo(x+d*42,104);c.quadraticCurveTo(x+d*20,190,x+d*40,244);c.quadraticCurveTo(x+d*30,280,x+d*38,312);c.lineTo(x+d*50,312);c.lineTo(x+d*50,104);c.fill()}}
  /* chandelier */
  line(c,'#9c7a34',2,180,-40,180,96);c.strokeStyle='#b8933f';c.lineWidth=2.4;for(const[r,y]of[[54,118],[30,100]]){c.beginPath();c.ellipse(180,y,r,r*.2,0,0,TAU);c.stroke();for(let i=0;i<8;i++){const g=i*TAU/8+(r>40?0:.4),x=180+Math.cos(g)*r,cy=y+Math.sin(g)*r*.2;line(c,'#f7f1e2',3,x,cy,x,cy-9);halo(c,x,cy-12,13,'255,200,90',.55+.2*Math.sin(t*8+i*2+r));c.fillStyle='#ffd878';c.beginPath();c.ellipse(x,cy-12,1.7,3.4,0,0,TAU);c.fill();disc(c,x,cy+6,1.8,'rgba(255,255,255,.85)')}}
  /* boards */
  c.fillStyle=vgrad(c,372,640,'#b98a5a','#6d4a2c');c.fillRect(-200,372,760,470);c.strokeStyle='rgba(60,36,18,.3)';c.lineWidth=1;for(let i=-10;i<=10;i++){c.beginPath();c.moveTo(180+i*26,372);c.lineTo(180+i*110,840);c.stroke()}
  line(c,'#7a5a38',3,-200,372,560,372);
}
function ball(a){
  const P=a.cfg,turns=TALK[a.level],INK='#3a2630';
  let regard=0,round=0,phase='talk',t0=0,time=0,seq=[],got=0,lit=-1,litAt=0,note='',noteCol=INK,order=[],spin=0,spinTo=0,step=0;
  const max=turns.length*(2+2);
  const shuffle=()=>{order=[0,1,2].sort(()=>Math.random()-.5)};shuffle();
  const go=p=>{phase=p;t0=time};
  const flashAt=i=>{lit=i;litAt=time;a.sfx(FREQ[i]);spinTo+=.55};
  const pick=i=>{const d=[2,1,-1][i];regard+=d;note=d===2?'Charmingly said.':d===1?'Civil enough.':'An awkward silence follows.';noteCol=d>0?'#2f6b46':'#9c2c3c';a.sfx(d>0?'good':'bad');go('reply')};
  const startDance=()=>{seq=Array.from({length:P.len},()=>Math.random()*4|0);got=0;step=0;go('watch')};
  const nextRound=()=>{round++;if(round>=turns.length){
      if(regard>=P.need)a.win(regard>=max-1?3:regard>=(P.need+max)/2?2:1,'The evening ends with your name on every tongue, and kindly. Regard '+regard+'.');
      else a.lose('The company thought you a little disappointing: regard '+regard+' of the '+P.need+' wanted. Choose the gracious reply, and watch the figure closely.');return}
    shuffle();note='';go('talk')};
  return{
    peek:()=>({phase,seq,got,order,regard}),
    down(x,y){
      if(phase!=='dance')return;
      for(let i=0;i<4;i++){const bx=18+i*83;if(x>=bx&&x<=bx+75&&y>=500&&y<=575){flashAt(i);
        if(i===seq[got]){got++;if(got===seq.length){regard+=2;note='Not a step out of place.';noteCol='#2f6b46';a.sfx('good');go('danced')}}
        else{regard-=1;note='Oh! You have trodden on a toe.';noteCol='#9c2c3c';a.sfx('thud');go('danced')}return}}
    },
    update(dt){
      time+=dt;spin+=(spinTo-spin)*Math.min(1,dt*5);
      if(lit>=0&&time-litAt>.3)lit=-1;
      if(phase==='reply'&&time-t0>1.4)startDance();
      else if(phase==='watch'){const k=time-t0-.9;if(step<seq.length&&k>step*P.pace){flashAt(seq[step]);step++}else if(step>=seq.length&&k>seq.length*P.pace+.2){note='';go('dance')}}
      else if(phase==='danced'&&time-t0>1.6)nextRound();
    },
    draw(c,t){
      hall(c,t,a.level);
      couple(c,62,392,.78,t,2.2,'#c7a2ae','#2c3a52');couple(c,306,388,.72,t,4.1,'#a9b9d0','#4a2a2c');
      couple(c,180,424,1.34,spin,0,GOWN[a.level],'#1d2c48');
      a.bar(20,54,320,11,Math.max(0,regard)/max,regard>=P.need?'#3f8a5a':'#b8933f',regard>=P.need?'REGARD '+regard+' · ENOUGH':'REGARD '+regard+' OF '+P.need);
      const mark=20+320*P.need/max;line(c,INK,2,mark,50,mark,69);
      const[who,said,replies]=turns[Math.min(round,turns.length-1)];
      if(phase==='talk'||phase==='reply'){
        a.panel(14,436,332,phase==='talk'?70:92,{fill:'rgba(255,250,238,.96)',stroke:'#8a6a34'});
        a.text(who,180,452,{size:12,weight:700,color:'#8a3a4c'});const h=a.text(said,180,471,{size:14,color:INK,maxW:308,lh:1.25});
        if(phase==='reply')a.text(note,180,516,{size:14,weight:700,color:noteCol});
        else order.forEach((i,n)=>a.btn('',14,512+n*40,332,37,()=>pick(i),{fill:'#fffaf0',sound:null}));
        if(phase==='talk')order.forEach((i,n)=>a.text(replies[i],180,531+n*40-(replies[i].length>52?7:0),{size:12.5,color:INK,maxW:312,lh:1.15}));
      }else{
        a.panel(14,444,332,44,{fill:'rgba(255,250,238,.96)',stroke:'#8a6a34'});
        a.text(phase==='watch'?'Watch the figure…':phase==='dance'?'Your turn: '+got+' of '+seq.length:note,180,466,{size:15,weight:700,color:phase==='danced'?noteCol:INK});
        DIRS.forEach((d,i)=>{const x=18+i*83,on=lit===i;if(on)halo(c,x+37,537,60,'255,240,190',.9);a.panel(x,500,75,75,{fill:on?'#fff6d8':COLS[i],stroke:'#fff8e8',r:14,lw:2});a.text(d,x+37,538,{size:34,weight:700,color:on?'#3a2630':'#fff8e8'})});
        a.text(phase==='dance'?'Tap the same steps in the same order':'Listen for the notes as well',180,598,{size:12,color:'#fff3dc'});
      }
    }
  };
}
ARCADE.add('austen',{
  title:'The Netherfield Ball',sub:'A clever reply and a neat foot. Both will be talked of tomorrow.',
  colors:{accent:'#8a3a4c',ink:'#3a2630',dim:'#6d5560',panel:'rgba(255,249,236,.95)',line:'rgba(110,80,50,.35)',bg:'#2c1c24',on:'#fff6ea',bad:'#9c2c3c'},
  how:'Choose your reply, then watch the dance figure and tap it back. Earn enough regard before the last dance.',
  veil:'rgba(255,246,232,.8)',
  winWord:'Quite the success',loseWord:'Tolerable, I suppose',
  music:{file:'austen',credit:"Nothing Broken",bpm:88,parts:[
    {seq:'g2 . d3 . d3 . c3 . g3 . g3 . d3 . a3 . a3 . g2 . d3 . d3 .',wave:'triangle',vol:.24,cut:900,len:1.6},
    {seq:'b4 - d5 . g5 - f#5 e5 d5 - b4 . c5 - e5 . a5 - g5 f#5 e5 - c5 . a4 - d5 . f#5 - e5 d5 c5 - b4 a4 b4 - - - g4 - . . d5 - g5 . b5 - a5 g5 f#5 - d5 .',wave:'triangle',vol:.13,cut:3000,len:.9},
    {seq:'. . b3+d4 . b3+d4 . . . e4+g4 . e4+g4 . . . f#4+a4 . f#4+a4 . . . b3+d4 . b3+d4 .',wave:'sine',vol:.07,len:.8}]},
  notes:['White soup, served late at a ball, was made with veal stock, almonds and cream. Bingley sends out his cards only once there is enough of it.',
    'Negus is wine, usually port, with hot water, sugar and spice. It was the warm drink of Regency ballrooms.',
    'Claret is the old English name for red Bordeaux, from a French word for a pale, clear wine.',
    'Spruce beer and orange wine were both made at home; Austen’s letters mention brewing and wine-making in her own household.',
    'Ratafia is a sweet cordial flavoured with fruit kernels or peel, thought a suitable refreshment for ladies.'],
  levels:[
    {name:'Meryton assembly',brief:'Your first ball of the season. Short figures and forgiving company.',len:3,pace:.62,need:6},
    {name:'Lucas Lodge',brief:'An evening at Sir William’s. The figures lengthen.',len:4,pace:.58,need:7},
    {name:'Netherfield',brief:'The great ball. Everyone is watching, and rumour is abroad.',len:5,pace:.52,need:8},
    {name:'Rosings',brief:'Her Ladyship expects precision in all things.',len:5,pace:.42,need:9},
    {name:'Pemberley',brief:'What is said tonight will matter for the rest of your life.',len:6,pace:.42,need:10}],
  cover(c,t){hall(c,t,0);couple(c,180,566,1.3,t*.7,0,'#e9e0c8','#1d2c48')},
  make:ball
});
})();
