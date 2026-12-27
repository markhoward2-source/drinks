/* Harker's Escape: a turn-by-turn flight through Castle Dracula by candlelight. */
(()=>{
const MAPS=[
 ['D.#..','..#..','.....','.##.#','...#K','.#...','S....'],
 ['K..#..','.#.#.#','.#....','...##.','##.C..','...#.#','.#...#','S..#.D'],
 ['K..#..K','.#...#.','.###.#.','...C...','.#.###.','.#...#.','...#...','#.##.#.','S....#D'],
 ['D..#...','.#...#K','.#B#.#.','...#...','##...##','K..#B..','.#.#.#.','.#.G.#.','...#...','#..S..#'],
 ['K...#...K','.##.#.##.','.#.....#.','...#C#...','##.#.#.##','...B...B.','.###.###.','.G..#..G.','.#.###.#.','K#..S..#D']];
const key=(x,y)=>x+','+y;
function stone(c,x,y,s,i,lit){
  c.fillStyle=`rgb(${62+sr(i,1)*16|0},${48+sr(i,2)*12|0},${58+sr(i,3)*14|0})`;c.fillRect(x+.6,y+.6,s-1.2,s-1.2);
  c.strokeStyle='rgba(0,0,0,.35)';c.lineWidth=1;c.beginPath();c.moveTo(x+s*sr(i,4),y+2);c.lineTo(x+s*sr(i,5),y+s*.4);c.stroke();
  c.strokeStyle='rgba(255,220,190,.07)';c.strokeRect(x+2,y+2,s-4,s-4);
}
function pillar(c,x,y,s){
  c.fillStyle='#0c070c';c.fillRect(x,y,s,s);const g=c.createLinearGradient(x,y,x,y+s);g.addColorStop(0,'#5a4a58');g.addColorStop(1,'#241a24');c.fillStyle=g;c.fillRect(x+2,y+1,s-4,s-8);
  c.fillStyle='#160f16';c.fillRect(x+2,y+s-7,s-4,6);c.strokeStyle='rgba(0,0,0,.55)';c.lineWidth=1.2;c.beginPath();for(let k=1;k<3;k++){c.moveTo(x+2,y+1+k*(s-8)/3);c.lineTo(x+s-2,y+1+k*(s-8)/3)}c.moveTo(x+s*.5,y+1);c.lineTo(x+s*.5,y+1+(s-8)/3);c.moveTo(x+s*.3,y+1+(s-8)/3);c.lineTo(x+s*.3,y+1+2*(s-8)/3);c.moveTo(x+s*.68,y+1+2*(s-8)/3);c.lineTo(x+s*.68,y+s-7);c.stroke();
}
function harker(c,t){
  c.fillStyle='rgba(0,0,0,.45)';c.beginPath();c.ellipse(0,15,11,3.5,0,0,TAU);c.fill();
  c.fillStyle='#3f5a62';c.beginPath();c.moveTo(-7,-3);c.quadraticCurveTo(0,-8,7,-3);c.lineTo(10,14);c.lineTo(-10,14);c.fill();poly(c,'#efe3cc',[[-3,-5],[0,3],[3,-5]]);
  disc(c,0,-10,6,'#e6b992');c.fillStyle='#5a3a22';c.beginPath();c.arc(0,-11,6.6,Math.PI,TAU);c.quadraticCurveTo(2,-12,-6.6,-9);c.fill();
  line(c,'#3f5a62',3.4,5,-1,13,2);halo(c,14,0,16,'255,196,90',.7);c.fillStyle='#ffdf8a';c.beginPath();c.ellipse(14,-1+Math.sin(t*11)*.6,1.8,3.6,0,0,TAU);c.fill();c.fillStyle='#8a6a2a';c.fillRect(12,3,4.4,5);
}
function count(c,t,stun){
  const sway=Math.sin(t*2.4)*2;c.fillStyle='rgba(0,0,0,.5)';c.beginPath();c.ellipse(0,16,13,4,0,0,TAU);c.fill();
  c.fillStyle='#09060a';c.beginPath();c.moveTo(-5,-9);c.quadraticCurveTo(-13,0,-16-sway,16);c.quadraticCurveTo(-8,11,-4,17);c.quadraticCurveTo(0,12,4,17);c.quadraticCurveTo(8,11,16-sway,16);c.quadraticCurveTo(13,0,5,-9);c.fill();
  poly(c,'#8a0f1e',[[-7,-10],[-10,-18],[-2,-7]]);poly(c,'#8a0f1e',[[7,-10],[10,-18],[2,-7]]);
  c.fillStyle='#d9d3cc';c.beginPath();c.ellipse(0,-11,5,6.6,0,0,TAU);c.fill();c.fillStyle='#0b080c';c.beginPath();c.moveTo(-5.2,-12);c.quadraticCurveTo(-4,-20,0,-16);c.quadraticCurveTo(4,-20,5.2,-12);c.quadraticCurveTo(1,-15,0,-13);c.quadraticCurveTo(-1,-15,-5.2,-12);c.fill();
  line(c,'#eee',1.2,-2.4,-6.4,2.4,-6.4);if(stun){for(let i=0;i<3;i++){const g=t*5+i*TAU/3;disc(c,Math.cos(g)*11,-19+Math.sin(g)*3,1.6,'#e8f0c8')}}else{disc(c,-2,-11.4,1.2,'#ff3040');disc(c,2,-11.4,1.2,'#ff3040')}
}
function bride(c,t){
  const f=Math.sin(t*3)*2;c.globalAlpha=.92;c.fillStyle='rgba(225,230,245,.85)';c.beginPath();c.moveTo(0,-14);c.quadraticCurveTo(-10,-10,-8,0);c.quadraticCurveTo(-13+f,10,-12,16+f);c.quadraticCurveTo(-5,11,0,16);c.quadraticCurveTo(6,11,12,16-f);c.quadraticCurveTo(13-f,6,8,0);c.quadraticCurveTo(10,-10,0,-14);c.fill();
  disc(c,0,-7,4.6,'#f1e6e0');c.fillStyle='#2a1420';c.beginPath();c.arc(0,-8,5,Math.PI,TAU);c.quadraticCurveTo(5,-1,6,2);c.lineTo(3,-7);c.quadraticCurveTo(0,-9,-3,-7);c.lineTo(-6,2);c.quadraticCurveTo(-5,-1,-5,-8);c.fill();disc(c,-1.7,-7,.9,'#a01428');disc(c,1.7,-7,.9,'#a01428');c.fillStyle='#a01428';c.fillRect(-1.6,-4.4,3.2,1.1);c.globalAlpha=1;
}
function keyIcon(c,t){halo(c,0,0,18,'255,210,110',.45+.2*Math.sin(t*4));c.strokeStyle='#f0c860';c.lineWidth=3;c.beginPath();c.arc(-6,0,4.6,0,TAU);c.stroke();line(c,'#f0c860',3,-1,0,11,0);line(c,'#f0c860',2.6,7,0,7,5);line(c,'#f0c860',2.6,11,0,11,4)}
function garlic(c){c.fillStyle='#efe8d4';c.beginPath();c.moveTo(0,-11);c.quadraticCurveTo(12,-2,8,7);c.quadraticCurveTo(0,13,-8,7);c.quadraticCurveTo(-12,-2,0,-11);c.fill();line(c,'#b8a98a',1,0,-9,-4,9);line(c,'#b8a98a',1,0,-9,4,9);line(c,'#8a7a4a',1.6,0,-11,2,-15)}
function door(c,s,open){
  c.fillStyle='#120a08';c.beginPath();c.moveTo(-s*.36,s*.42);c.lineTo(-s*.36,-s*.1);c.quadraticCurveTo(-s*.36,-s*.46,0,-s*.46);c.quadraticCurveTo(s*.36,-s*.46,s*.36,-s*.1);c.lineTo(s*.36,s*.42);c.fill();
  if(open){halo(c,0,0,s*.6,'170,200,255',.8);c.fillStyle='#cfe0ff';c.fillRect(-s*.24,-s*.24,s*.48,s*.66)}else{c.fillStyle='#6a4226';c.fillRect(-s*.28,-s*.22,s*.56,s*.64);for(const x of[-.12,.04,.18])line(c,'#3a2214',1.2,x*s,-s*.22,x*s,s*.42);line(c,'#22140c',2.4,-s*.28,-s*.06,s*.28,-s*.06);line(c,'#22140c',2.4,-s*.28,s*.22,s*.28,s*.22);disc(c,s*.14,s*.08,2.2,'#d9b060')}
}
function backdrop(c,t){
  c.fillStyle=vgrad(c,-200,640,'#0a0510','#26101e','#0d0509');c.fillRect(-200,-200,760,1040);
}
function cover(c,t){
  backdrop(c,t);halo(c,252,430,150,'210,60,70',.35);disc(c,252,430,52,'#e9ddd2');
  c.fillStyle='#050207';c.beginPath();c.moveTo(-200,840);c.lineTo(-200,590);c.lineTo(40,560);c.lineTo(96,520);c.lineTo(100,452);c.lineTo(114,424);c.lineTo(128,452);c.lineTo(130,500);c.lineTo(158,498);c.lineTo(160,468);c.lineTo(172,468);c.lineTo(172,498);c.lineTo(196,498);c.lineTo(198,400);c.lineTo(216,362);c.lineTo(234,400);c.lineTo(236,486);c.lineTo(268,488);c.lineTo(270,446);c.lineTo(284,422);c.lineTo(298,446);c.lineTo(302,540);c.lineTo(560,600);c.lineTo(560,840);c.fill();
  for(const[x,y]of[[112,466],[214,420],[216,452],[282,462],[180,520],[250,520]]){c.fillStyle=`rgba(255,180,80,${.6+.35*Math.sin(t*3+x)})`;c.beginPath();c.moveTo(x-3,y+9);c.lineTo(x-3,y);c.quadraticCurveTo(x,y-5,x+3,y);c.lineTo(x+3,y+9);c.fill()}
  for(let i=0;i<9;i++){const x=sfrac(sr(i,3)+t*(.03+.02*sr(i,4)))*480-60,y=340+sr(i,5)*180+Math.sin(t*2+i)*14,f=Math.sin(t*12+i)*6,w=8+sr(i,6)*6;c.fillStyle='#050207';c.beginPath();c.moveTo(x,y);c.quadraticCurveTo(x-w*.6,y-6-f,x-w*1.5,y-f);c.quadraticCurveTo(x-w*.7,y-1,x,y+4);c.quadraticCurveTo(x+w*.7,y-1,x+w*1.5,y-f);c.quadraticCurveTo(x+w*.6,y-6-f,x,y);c.fill()}
}
function flee(a){
  const P=a.cfg,map=MAPS[P.map],cols=map[0].length,rows=map.length,s=Math.floor(Math.min(336/cols,452/rows)),ox=180-cols*s/2,oy=112+(452-rows*s)/2;
  const walls=new Set(),keys=new Set(),herbs=new Set(),seen=new Set(),brides=[];let me,exit,foe=null;
  map.forEach((r,y)=>[...r].forEach((ch,x)=>{if(ch==='#')walls.add(key(x,y));if(ch==='K')keys.add(key(x,y));if(ch==='G')herbs.add(key(x,y));if(ch==='S')me={x,y,px:x,py:y};if(ch==='D')exit={x,y};if(ch==='C')foe={x,y,px:x,py:y,hunt:0,stun:0};if(ch==='B')brides.push({x,y,px:x,py:y,home:[x,y]})}));
  const total=keys.size;let have=0,turns=P.turns,charm=0,say=P.say,sayT=3.5,done=0,flash=0;
  const open=(x,y)=>x>=0&&y>=0&&x<cols&&y<rows&&!walls.has(key(x,y));
  const nbs=p=>[[1,0],[-1,0],[0,1],[0,-1]].map(([dx,dy])=>[p.x+dx,p.y+dy]).filter(([x,y])=>open(x,y));
  const sight=(p,q)=>{if(p.x===q.x){for(let y=Math.min(p.y,q.y)+1;y<Math.max(p.y,q.y);y++)if(!open(p.x,y))return false;return true}if(p.y===q.y){for(let x=Math.min(p.x,q.x)+1;x<Math.max(p.x,q.x);x++)if(!open(x,p.y))return false;return true}return false};
  const path=(from,to)=>{const prev=new Map([[key(from.x,from.y),null]]),q=[[from.x,from.y]];while(q.length){const[x,y]=q.shift();if(x===to.x&&y===to.y){let k=key(x,y),steps=[];while(prev.get(k)!==null){steps.unshift(k.split(',').map(Number));k=prev.get(k)}return steps}for(const[nx,ny]of nbs({x,y})){const k=key(nx,ny);if(!prev.has(k)){prev.set(k,key(x,y));q.push([nx,ny])}}}return[]};
  const talk=(v,d=2)=>{say=v;sayT=d};
  const reveal=()=>{for(let dy=-2;dy<=2;dy++)for(let dx=-2;dx<=2;dx++)if(Math.abs(dx)+Math.abs(dy)<=3)seen.add(key(me.x+dx,me.y+dy))};reveal();
  const caught=()=>{if(foe&&foe.x===me.x&&foe.y===me.y&&!foe.stun){a.lose('“Welcome back,” says the Count. Break his line of sight behind a pillar, and use garlic when you find it.');return true}if(brides.some(b=>b.x===me.x&&b.y===me.y)){a.lose('The sisters have you. A pale ring shows where each will drift next. Keep off it.');return true}return false};
  function turn(){
    turns--;
    if(herbs.delete(key(me.x,me.y))){charm++;talk('Garlic. He will not abide it.');a.sfx('good')}
    if(keys.delete(key(me.x,me.y))){have++;talk(have<total?'A key. '+(total-have)+' still to find.':'The last key. Now the door!');a.sfx('bell')}
    if(me.x===exit.x&&me.y===exit.y){if(have>=total){const spare=turns/P.turns;done=1;a.sfx('door');a.win(spare>.4?3:spare>.18?2:1,P.done+' '+turns+' moves of daylight to spare.');return}talk('Locked. Find '+(total-have>1?'the keys':'the key')+' first.');a.sfx('bad')}
    if(caught())return;
    if(foe){
      if(foe.stun)foe.stun--;else{
        if(sight(foe,me)||path(foe,me).length<=P.sense){if(!foe.hunt){talk('He has seen you!');a.sfx('horn');flash=.5}foe.hunt=4}
        if(foe.hunt>0){foe.hunt--;if(P.turns-turns>0&&(P.pace===1||(turns%3))){const st=path(foe,me)[0];if(st)[foe.x,foe.y]=st}}
        else if(turns%2===0){const n=nbs(foe);[foe.x,foe.y]=n[Math.random()*n.length|0]}
        if(charm&&!foe.stun&&Math.abs(foe.x-me.x)+Math.abs(foe.y-me.y)<=1){charm--;foe.stun=4;foe.hunt=0;talk('He recoils from the garlic!');a.sfx('thud')}}
    }
    if(turns%2===0){for(const b of brides)[b.x,b.y]=b.next;plan()}
    if(caught())return;
    if(turns<=0)a.lose('The sun has set, and the castle wakes. Plan your route: every step costs daylight.');
  }
  /* each sister's next drift is chosen a turn ahead, so it can be shown */
  const plan=()=>{for(const b of brides){const n=nbs(b).filter(([x,y])=>Math.abs(x-b.home[0])+Math.abs(y-b.home[1])<=2&&!(x===exit.x&&y===exit.y));b.next=n.length?n[Math.random()*n.length|0]:[b.x,b.y]}};plan();
  const cx=x=>ox+(x+.5)*s,cy=y=>oy+(y+.5)*s;
  return{
    peek:()=>({me,exit,foe,brides,keys,herbs,walls,cols,rows,have,total,turns,charm,s,ox,oy}),
    down(x,y){
      const gx=Math.floor((x-ox)/s),gy=Math.floor((y-oy)/s),dx=gx-me.x,dy=gy-me.y;
      if(y>oy+rows*s+40)return;
      let to=null;
      if(!dx&&!dy){a.sfx('click');turn();return}
      if(Math.abs(dx)+Math.abs(dy)===1&&open(gx,gy))to=[gx,gy];
      else{ /* a tap further off takes one step that way */
        const tries=Math.abs(dx)>Math.abs(dy)?[[Math.sign(dx),0],[0,Math.sign(dy)]]:[[0,Math.sign(dy)],[Math.sign(dx),0]];
        for(const[ax,ay]of tries)if((ax||ay)&&open(me.x+ax,me.y+ay)){to=[me.x+ax,me.y+ay];break}}
      if(!to){a.sfx('bad');return}[me.x,me.y]=to;reveal();a.sfx('hoof');turn()},
    update(dt){sayT-=dt;flash=Math.max(0,flash-dt);for(const p of[me,foe,...brides]){if(!p)continue;p.px+=(p.x-p.px)*Math.min(1,dt*12);p.py+=(p.y-p.py)*Math.min(1,dt*12)}},
    draw(c,t){
      backdrop(c,t);
      c.fillStyle='#050206';c.fillRect(ox-6,oy-6,cols*s+12,rows*s+12);c.strokeStyle='#6a3a44';c.lineWidth=2;c.strokeRect(ox-6,oy-6,cols*s+12,rows*s+12);
      for(let y=0;y<rows;y++)for(let x=0;x<cols;x++){if(walls.has(key(x,y)))pillar(c,ox+x*s,oy+y*s,s);else stone(c,ox+x*s,oy+y*s,s,y*13+x)}
      const k=s/40,at=(x,y,fn)=>{c.save();c.translate(cx(x),cy(y));c.scale(k,k);fn();c.restore()};
      c.save();c.translate(cx(exit.x),cy(exit.y));door(c,s,have>=total);c.restore();
      for(const v of herbs){const[x,y]=v.split(',').map(Number);at(x,y,()=>garlic(c))}
      for(const v of keys){const[x,y]=v.split(',').map(Number);at(x,y,()=>keyIcon(c,t+x))}
      /* darkness beyond the candle: remembered rooms stay dim */
      for(let y=0;y<rows;y++)for(let x=0;x<cols;x++){const d=Math.hypot(x-me.px,y-me.py);if(d<1.4)continue;const k2=key(x,y),al=seen.has(k2)?Math.min(.42,(d-1.4)*.24):(P.dark?.82:.55);c.fillStyle=`rgba(5,2,8,${al})`;c.fillRect(ox+x*s,oy+y*s,s+.6,s+.6)}
      halo(c,cx(me.px),cy(me.py),s*2.2,'255,170,80',.18+.03*Math.sin(t*9));
      /* the exit and keys glimmer even in the dark */
      for(const v of keys){const[x,y]=v.split(',').map(Number);if(!seen.has(v))halo(c,cx(x),cy(y),s*.4,'255,210,110',.35+.25*Math.sin(t*3+x))}
      halo(c,cx(exit.x),cy(exit.y),s*.5,'170,200,255',.3);
      const near=p=>Math.hypot(p.px-me.px,p.py-me.py)<2.6;
      for(const b of brides)if(near(b))at(b.px,b.py,()=>bride(c,t+b.home[0]));else{halo(c,cx(b.px),cy(b.py),s*.4,'220,230,255',.3)}
      if(foe){if(near(foe)||foe.stun)at(foe.px,foe.py,()=>count(c,t,foe.stun));else{const col=foe.hunt?'255,40,60':'190,40,60';for(const dx of[-4,4]){halo(c,cx(foe.px)+dx,cy(foe.py)-4,7,col,.9);disc(c,cx(foe.px)+dx,cy(foe.py)-4,1.4,'#ffd0d0')}}}
      at(me.px,me.py,()=>harker(c,t));
      /* where a sister will be after this step */
      if(turns%2===1)for(const b of brides){const[x,y]=b.next;c.save();c.setLineDash([4,3]);c.strokeStyle='rgba(215,225,255,'+(.6+.25*Math.sin(t*5))+')';c.lineWidth=1.6;c.beginPath();c.arc(cx(x),cy(y),s*.34,0,TAU);c.stroke();c.restore();halo(c,cx(x),cy(y),s*.45,'200,215,255',.25)}
      /* where you can step */
      for(const[x,y]of nbs(me)){c.strokeStyle='rgba(255,210,130,'+(.35+.2*Math.sin(t*4))+')';c.lineWidth=1.6;c.strokeRect(cx(x)-s*.36,cy(y)-s*.36,s*.72,s*.72)}
      if(flash){c.fillStyle=`rgba(180,10,30,${flash*.5})`;c.fillRect(-200,-200,760,1040)}
      a.bar(20,54,320,11,turns/P.turns,turns/P.turns>.25?'#d9a441':'#c8283c',turns+' MOVES UNTIL SUNSET');
      a.panel(20,72,150,26,{r:13,stroke:null});a.text('Keys '+have+' / '+total,95,86,{size:12,weight:600});
      a.panel(190,72,150,26,{r:13,stroke:null});a.text('Garlic '+charm,265,86,{size:12,weight:600});
      if(sayT>0)a.text(say,180,580,{size:14,kind:'display',color:'#f4dcc8',maxW:320,alpha:Math.min(1,sayT*2)});
      a.text('Tap a lit square to step. Tap yourself to wait.',180,628,{size:12,color:'#bfa4ac'});
    }
  };
}
ARCADE.add('dracula',{
  title:'Harker’s Escape',sub:'You are a guest in Castle Dracula, and the doors are all locked.',
  colors:{accent:'#d8707c',ink:'#f3e6e0',dim:'#c4a9ae',panel:'rgba(24,8,16,.93)',bg:'#0a0510',on:'#22060c'},
  how:'Tap to step one square. Find every key, then reach the door before your moves run out. Each step, the castle moves too.',
  winWord:'Out of the castle',loseWord:'Until sunset…',
  music:{file:'dracula',credit:"Morgana Rides",bpm:76,parts:[
    {seq:'a1 - - - - - e2 - - - - - f1 - - - - - e1 - - - - -',wave:'sawtooth',vol:.13,cut:320,len:1},
    {seq:'a4 - - c5 - e5 d#5 - - - . . f5 - - e5 - c5 b4 - - - . . a4 - - b4 - c5 g#4 - - - - - . . . . . .',wave:'sine',vol:.11,vib:.012,attack:.12,len:1},
    {seq:'. . e4 . . . . . c4 . . . . . d4 . . . . . b3 . . .',wave:'triangle',vol:.1,len:2.5}],
    drums:'t.....................c.......'},
  notes:['At Bistritz, Harker drinks Golden Mediasch with his supper, a wine he says leaves an odd sting on the tongue.',
    'The Count pours his guest old Tokay: a sweet Hungarian wine made from grapes shrivelled by “noble rot”.',
    'On the Borgo Pass the driver points him to a flask of slivovitz, the plum brandy of the country, against the cold.',
    'Brandy is the book’s first aid: again and again it is used to bring someone round. Real first aid no longer advises it.',
    'Tokay’s sweetness was once measured in puttonyos, the number of hods of rotted grapes added to each cask.'],
  levels:[
    {name:'The locked wing',brief:'By day the castle is silent. Find the key and slip out.',map:0,turns:30,done:'The door groans open.',say:'Find the key. The door is in the far corner.',sense:0},
    {name:'You are not alone',brief:'Something paces the gallery. Keep pillars between you.',map:1,turns:42,sense:2,pace:.6,done:'You did not look back.',say:'Red eyes in the dark. Stay out of his sight.'},
    {name:'Two keys',brief:'He is quicker now, and the keys lie at opposite ends of the hall.',map:2,turns:46,sense:3,pace:.6,dark:true,done:'Both locks give.',say:'Two keys. Your candle lights only a little way.'},
    {name:'The three sisters',brief:'Pale figures drift in the old chambers. A pale ring shows where one will go next. There is garlic somewhere.',map:3,turns:58,sense:0,dark:true,done:'The sisters’ laughter fades behind you.',say:'Watch the sisters move, then go.'},
    {name:'Night is coming',brief:'Three keys, the Count awake, the sisters stirring. Gather garlic and waste nothing.',map:4,turns:92,sense:3,pace:.6,dark:true,done:'Down the wall and away into the morning.',say:'Everything in this castle is awake.'}],
  cover,make:flee,
  maps:MAPS
});
})();
