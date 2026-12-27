/* Map 43: deliveries across a street directory you have to read for yourself. All streets and pubs are made up. */
(()=>{
const COLS='ABCDEFG',NC=7,NR=9,X0=48,Y0=178,SX=44,SY=44;
const PX=c=>X0+c*SX,PY=r=>Y0+r*SY;
const PUBS=[['The Compass','a pot of lager'],['The Tram Stop Arms','a pale ale'],['The Laneway','a negroni'],['The Bluestone','a stout'],['The Footy Flag','a cider'],['The Gasworks','a gin and tonic'],['The Wattle Room','a sparkling white'],['The Night Rider','a dry ginger and lime'],['The Corner Kick','a shandy'],['The Old Depot','a shiraz']];
const NAMES=['ABBOTT ST','BRIDGE RD','CANAL ST','DEPOT ST','ELM GR','FOUNDRY LANE','GARDEN ST','HARBOUR RD','IVY ST'];
const DIR={E:[1,0],W:[-1,0],S:[0,1],N:[0,-1]},RIGHT={E:'S',S:'W',W:'N',N:'E'};
const rnd=n=>Math.random()*n|0;
function make(a){
  const P=a.cfg;
  /* a street network that can always be got around: rules that cut a corner off are thrown out */
  let oneH={},oneV={},works=new Set();
  const key=(p,c,r,d)=>{if(d==='W'){c--;d='E'}if(d==='N'){r--;d='S'}return p+':'+c+','+r+d};
  const allowed=(p,c,r,d)=>{const[dx,dy]=DIR[d],nc=c+dx,nr=r+dy;
    if(nc<0||nc>=NC){const np=p+dx;return np>=0&&np<P.pages.length?[np,(nc+NC)%NC,r]:null}
    if(nr<0||nr>=NR)return null;
    if(dy===0&&oneH[p+':'+r]&&oneH[p+':'+r]!==d)return null;
    if(dx===0&&oneV[p+':'+c]&&oneV[p+':'+c]!==d)return null;
    if(works.has(key(p,c,r,d)))return null;return[p,nc,nr]};
  const reach=()=>{const all=P.pages.length*NC*NR;
    for(let p=0;p<P.pages.length;p++)for(let c=0;c<NC;c+=3)for(let r=0;r<NR;r+=4){const seen=new Set([p+','+c+','+r]),q=[[p,c,r]];
      for(const n of q)for(const d in DIR){const m=allowed(...n,d);if(m&&!seen.has(m+'')){seen.add(m+'');q.push(m)}}if(seen.size<all)return false}return true};
  for(let tries=0;tries<200;tries++){
    oneH={};oneV={};works=new Set();
    P.pages.forEach((_,p)=>{for(let i=0;i<P.oneway;i++){if(i%2)oneV[p+':'+(1+rnd(NC-2))]=Math.random()<.5?'N':'S';else oneH[p+':'+(1+rnd(NR-2))]=Math.random()<.5?'E':'W'}
      for(let i=0;i<P.works;i++)works.add(key(p,rnd(NC-1),rnd(NR-1),Math.random()<.5?'E':'S'))});
    if(reach())break;
    if(tries===199){oneH={};oneV={};works=new Set()}
  }
  const hooks=new Set();P.pages.forEach((_,p)=>{let n=0;while(n<P.hooks){const k=p+':'+(1+rnd(NC-2))+','+(1+rnd(NR-2));if(!hooks.has(k)){hooks.add(k);n++}}});
  const trams=[];P.pages.forEach((_,p)=>{const used=new Set();while(used.size<P.trams){const r=1+rnd(NR-2);if(used.has(r))continue;used.add(r);trams.push({p,r,x:Math.random()*(NC-1),v:(Math.random()<.5?-1:1)*(1.1+Math.random()*.5)})}});
  let car={p:0,c:0,r:NR-1,head:'E'},move=null,wait=0,held=null,left=P.time,done=0,msg='Tap or hold where you want to drive.',msgT=4,target,cool=0,flash=0,turnT=9,turnDir=1;
  const pubs=[...PUBS].sort(()=>Math.random()-.5);
  const say=(m,s=2.4)=>{msg=m;msgT=s};
  const pick=()=>{let p,c,r;do{p=P.pages.length>1?(car.p+1+rnd(P.pages.length-1))%P.pages.length:0;c=rnd(NC);r=rnd(NR)}while(p===car.p&&Math.abs(c-car.c)+Math.abs(r-car.r)<6);target={p,c,r,name:pubs[done][0],drink:pubs[done][1]}};
  pick();
  const at=()=>move?[move.from.c+(move.to.c-move.from.c)*move.u,move.from.r+(move.to.r-move.from.r)*move.u]:[car.c,car.r];
  function drive(d){
    if(move||wait>0)return;
    const n=allowed(car.p,car.c,car.r,d);
    if(!n){const[dx,dy]=DIR[d];if(cool<=0){cool=.8;const one=dy===0?oneH[car.p+':'+car.r]:oneV[car.p+':'+car.c];say(works.has(key(car.p,car.c,car.r,d))?'Roadworks. Find another way.':one&&one!==d?'One way street.':'End of the map.');a.sfx('bad')}return}
    if(hooks.has(car.p+':'+car.c+','+car.r)&&d===RIGHT[car.head]){wait=P.hook;say('Hook turn: keep left, wait for green.',P.hook+.4);car.head=d;car.hooked=true;a.sfx('click');return}
    car.head=d;const[p,c,r]=n;
    if(p!==car.p){car={p,c,r,head:d};say('Turned to Map '+P.pages[p]+'.');a.sfx('card');return}
    move={from:{...car},to:{p,c,r},u:0};
  }
  const aim=(x,y)=>{const[c,r]=at(),dx=x-PX(c),dy=y-PY(r);if(Math.hypot(dx,dy)<16)return null;return Math.abs(dx)>Math.abs(dy)?(dx>0?'E':'W'):(dy>0?'S':'N')};
  const arrow=(x,y,d,col)=>{const c=a.c;c.save();c.translate(x,y);c.rotate({E:0,S:Math.PI/2,W:Math.PI,N:-Math.PI/2}[d]);c.fillStyle=col;c.beginPath();c.moveTo(7,0);c.lineTo(-4,-5.5);c.lineTo(-4,5.5);c.fill();c.restore()};
  return{
    peek:()=>({car,target,move,wait,allowed,done,left,hooks,trams,right:RIGHT}),
    drive,
    down(x,y){if(y<126)return;held=[x,y];const d=aim(x,y);if(d)drive(d)},
    move(x,y){if(held)held=[x,y]},up(){held=null},
    update(dt){
      left-=dt;msgT-=dt;cool-=dt;flash=Math.max(0,flash-dt*2);
      if(left<=0){a.lose('The kitchen has closed. Read the reference first, then pick your streets: letters across, numbers down.');return}
      for(const t of trams){t.x+=t.v*dt*P.tramSpeed;if(t.x<0){t.x=0;t.v=Math.abs(t.v)}if(t.x>NC-1){t.x=NC-1;t.v=-Math.abs(t.v)}}
      if(wait>0){wait-=dt;if(wait<=0){const n=allowed(car.p,car.c,car.r,car.head);if(n){const[p,c,r]=n;move={from:{...car},to:{p,c,r},u:0};a.sfx('good')}}}
      if(move){move.u+=dt*P.speed;if(move.u>=1){car={...move.to,head:car.head};move=null}}
      else if(held&&wait<=0){const d=aim(...held);if(d)drive(d)}
      const[c,r]=at();
      if(cool<=0&&wait<=0&&trams.some(t=>t.p===car.p&&Math.abs(t.r-r)<.3&&Math.abs(t.x-c)<.48)){cool=1.6;flash=1;left-=P.bump;move=null;wait=0;car={p:car.p,c:0,r:NR-1,head:'E'};say('Tram! Back to the corner, minus '+P.bump+' s.',3);a.sfx('bell');a.sfx('thud')}
      if(!move&&car.p===target.p&&car.c===target.c&&car.r===target.r){done++;a.sfx('chip');a.sfx('good');
        if(done>=P.drops){const f=left/P.time;a.win(f>.42?3:f>.2?2:1,'All '+P.drops+' rounds delivered with '+Math.ceil(left)+' seconds on the clock.');return}
        say(target.name+' is sorted.');pick()}
    },
    draw(c,t){
      c.fillStyle='#e8e0bf';c.fillRect(-200,-200,760,1040);
      window.AU.mapPatch(c,14,128,332,426,20+car.p*7);c.fillStyle='rgba(246,240,218,.86)';c.fillRect(14,128,332,426);
      for(let r=0;r<NR;r++){const y=PY(r),one=oneH[car.p+':'+r],tr=trams.some(q=>q.p===car.p&&q.r===r);
        window.AU.path(c,[[PX(0),y],[PX(NC-1),y]],'#9a9678',11);window.AU.path(c,[[PX(0),y],[PX(NC-1),y]],one?'#ffe7a8':'#fff',8);
        if(tr)window.AU.path(c,[[PX(0),y],[PX(NC-1),y]],'#3f8a5a',2,[6,4])}
      for(let k=0;k<NC;k++){const x=PX(k),one=oneV[car.p+':'+k];window.AU.path(c,[[x,PY(0)],[x,PY(NR-1)]],'#9a9678',11);window.AU.path(c,[[x,PY(0)],[x,PY(NR-1)]],one?'#ffe7a8':'#fff',8)}
      for(let r=0;r<NR;r++)if(oneH[car.p+':'+r])for(let k=0;k<NC-1;k++)arrow(PX(k)+SX/2,PY(r),oneH[car.p+':'+r],'#b36a00');
      for(let k=0;k<NC;k++)if(oneV[car.p+':'+k])for(let r=0;r<NR-1;r++)arrow(PX(k),PY(r)+SY/2,oneV[car.p+':'+k],'#b36a00');
      c.font='700 6.5px sans-serif';c.fillStyle='rgba(60,60,40,.75)';c.textAlign='center';c.textBaseline='middle';
      for(let r=0;r<NR;r+=2)c.fillText(NAMES[r],PX(1)+SX/2,PY(r)-9);
      for(const w of works){const m=/^(\d+):(\d+),(\d+)([ES])$/.exec(w);if(+m[1]!==car.p)continue;const x=PX(+m[2])+(m[4]==='E'?SX/2:0),y=PY(+m[3])+(m[4]==='S'?SY/2:0);
        c.fillStyle='#f6b11d';c.beginPath();c.moveTo(x,y-9);c.lineTo(x+9,y+7);c.lineTo(x-9,y+7);c.fill();c.fillStyle='#1c2420';c.fillRect(x-1.4,y-3,2.8,6);c.fillRect(x-1.4,y+4,2.8,2)}
      for(const h of hooks){const[p,q]=h.split(':');if(+p!==car.p)continue;const[k,r]=q.split(',').map(Number);c.fillStyle='#1b6a9a';c.beginPath();c.roundRect(PX(k)-9,PY(r)-9,18,18,4);c.fill();c.strokeStyle='#fff';c.lineWidth=2;c.beginPath();c.moveTo(PX(k)-4,PY(r)+5);c.lineTo(PX(k)-4,PY(r)-1);c.quadraticCurveTo(PX(k)-4,PY(r)-5,PX(k),PY(r)-4);c.lineTo(PX(k)+4,PY(r)-4);c.stroke();arrow(PX(k)+4,PY(r)-4,'E','#fff')}
      /* grid letters and numbers: the only help you get */
      for(let k=0;k<NC;k++){c.fillStyle='#1b6a9a';c.beginPath();c.arc(PX(k),146,10,0,7);c.fill();a.text(COLS[k],PX(k),147,{size:12,weight:700,color:'#fff'})}
      for(let r=0;r<NR;r++){c.fillStyle='#1b6a9a';c.beginPath();c.arc(22,PY(r),9,0,7);c.fill();a.text(String(r+1),22,PY(r)+1,{size:11,weight:700,color:'#fff'})}
      if(car.p<P.pages.length-1)for(let r=1;r<NR;r+=3){arrow(340,PY(r),'E','#c22a1c')}
      if(car.p>0)for(let r=1;r<NR;r+=3){arrow(36,PY(r)+SY/2,'W','#c22a1c')}
      for(const q of trams)if(q.p===car.p)window.AU.tram(c,PX(q.x),PY(q.r),.36,t*Math.sign(q.v));
      /* your car */
      const[cc,cr]=at(),x=PX(cc)-(wait>0?({E:0,W:0,N:8,S:-8}[car.head]):0),y=PY(cr)+(wait>0?({E:-8,W:8,N:0,S:0}[car.head]):0);
      c.save();c.translate(x,y);c.rotate({E:0,S:Math.PI/2,W:Math.PI,N:-Math.PI/2}[car.head]);c.fillStyle='rgba(0,0,0,.25)';c.beginPath();c.roundRect(-13,-6,28,17,6);c.fill();
      c.fillStyle='#c22a1c';c.beginPath();c.roundRect(-14,-9,28,17,6);c.fill();c.fillStyle='#bfe3ee';c.beginPath();c.roundRect(0,-7,7,13,2);c.fill();c.fillRect(-9,-6,4,11);c.fillStyle='#ffe9a0';c.fillRect(12,-7,2.5,3.5);c.fillRect(12,3,2.5,3.5);c.restore();
      if(wait>0){c.fillStyle='#1c2420';c.beginPath();c.roundRect(x-6,y-34,12,24,4);c.fill();c.fillStyle=wait>.45?'#e4392a':'#3fbf5a';c.beginPath();c.arc(x,y-22,4.5,0,7);c.fill()}
      /* the order */
      a.panel(14,52,332,70,{fill:'#fffaea',stroke:'#c22a1c',r:8});
      a.text(target.name+' wants '+target.drink,180,66,{size:12,color:'#525a52',maxW:310});
      a.text('Map '+P.pages[target.p]+'  '+COLS[target.c]+(target.r+1),180,88,{size:24,kind:'display',color:'#c22a1c',weight:800});
      a.text('Round '+Math.min(done+1,P.drops)+' of '+P.drops,30,108,{size:11,align:'left',color:'#525a52'});a.text('You are on Map '+P.pages[car.p],330,108,{size:11,align:'right',color:car.p===target.p?'#2f6a3a':'#1b6a9a',weight:700});
      a.bar(20,562,320,12,left/P.time,left/P.time>.25?'#3f8a4a':'#c22a1c',Math.ceil(Math.max(0,left))+' s');
      if(msgT>0){a.panel(20,586,320,34,{fill:'#1c2420',stroke:null,r:8});a.text(msg,180,603,{size:12,color:'#fffaea',maxW:306,lh:1.15})}
      else a.text(['Yellow streets are one way.','Letters run across, numbers run down.'][P.oneway?0:1],180,603,{size:12,color:'#525a52'});
      if(flash>0){c.fillStyle=`rgba(194,42,28,${flash*.35})`;c.fillRect(-200,-200,760,1040)}
    }
  };
}
ARCADE.add('melway',{
  title:'Map 43',sub:'No phone, no voice telling you to turn left. Just the reference.',
  colors:{accent:'#c22a1c',ink:'#1c2420',dim:'#525a52',panel:'rgba(255,250,234,.96)',line:'rgba(28,36,32,.25)',bg:'#e8e0bf',on:'#fff',bad:'#a3261a'},
  how:'Find the square: letters across, numbers down. Tap or hold in the direction you want to drive.',
  veil:'rgba(246,240,218,.86)',winWord:'Delivered',loseWord:'Lost',
  music:{file:'melway',credit:'Porch Swing Days - faster',bpm:130,parts:[{seq:'c3 . g2 . c3 . e3 . f2 . c3 . g2 . b2 .',wave:'triangle',vol:.15,len:1.4}],drums:'k.h.s.h.'},
  notes:['In Victoria a pot is 285 mL. In South Australia the same glass is called a schooner.',
    'A Victorian pint is 570 mL. Order one in Adelaide and you may get 425 mL.',
    'Victorian pubs had to shut at 6 pm until 1966, which made for the frantic “six o’clock swill”. The first Melway appeared that same year.',
    'The Yarra Valley, on Melbourne’s fringe, is known for pinot noir, chardonnay and sparkling wine.',
    'Rutherglen, up near the Murray, is famous for its fortified muscats.'],
  levels:[
    {name:'Sunday drive',brief:'Quiet streets and three rounds. Learn to read the reference.',pages:[43],drops:3,time:55,speed:5,oneway:0,works:0,hooks:0,hook:1.6,trams:0,tramSpeed:1,bump:5},
    {name:'One way',brief:'The yellow streets only go one direction. Plan before you turn in.',pages:[43],drops:4,time:65,speed:5.2,oneway:4,works:0,hooks:0,hook:1.6,trams:0,tramSpeed:1,bump:5},
    {name:'Rattlers',brief:'Green dashed streets carry trams. Cross them, but never sit on the line.',pages:[43],drops:4,time:65,speed:5.4,oneway:3,works:2,hooks:0,hook:1.6,trams:3,tramSpeed:.9,bump:6},
    {name:'Hook turn',brief:'At a blue sign, turning right means keeping left and waiting. Left turns cost nothing.',pages:[43],drops:4,time:70,speed:5.4,oneway:4,works:3,hooks:9,hook:1.8,trams:3,tramSpeed:1,bump:6},
    {name:'Over the page',brief:'The pub is on another map. Drive off the side of this one to turn to it.',pages:[43,44,45],drops:5,time:110,speed:6,oneway:4,works:3,hooks:5,hook:1.5,trams:2,tramSpeed:1.1,bump:6}],
  cover(c,t){window.AU.mapPatch(c,-200,-200,760,1040,5,t*6);window.AU.tram(c,-90+((t*60)%540),606,.9,t)},
  make
});
})();
