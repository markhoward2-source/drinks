/* Mirror, Mirror: half a picture is inked. Draw the other half as the glass would show it. Our own drawings. */
(()=>{
/* left (or top) halves, measured from the mirror line */
const SIDE={
  coupe:['A coupe',[[0,-90],[-92,-90],[-80,-46],[-48,-16],[-8,-4],[-8,100],[-58,118],[0,118]]],
  heart:['A heart',[[0,-60],[-34,-100],[-82,-96],[-108,-54],[-96,-4],[-56,44],[0,108]]],
  bottle:['A bottle',[[0,-140],[-24,-140],[-24,-86],[-60,-40],[-60,126],[-46,142],[0,142]],[[-60,-4],[0,-4]],[[-60,70],[0,70]]],
  van:['The van, head on',[[0,-100],[-70,-96],[-96,-40],[-106,0],[-106,82],[0,82]],[[-78,-74],[-10,-74],[-10,-24],[-92,-24],[-78,-74]],[[-92,82],[-92,120],[-58,120],[-58,82]],[[-90,34],[-64,34]]],
  moth:['A moth',[[0,-60],[-60,-120],[-118,-100],[-96,-30],[-10,-6],[-104,30],[-86,100],[-32,92],[0,40]],[[-4,-60],[-34,-132]]],
  house:['A house with a door',[[0,-126],[-112,-30],[-84,-30],[-84,110],[0,110]],[[0,30],[-30,30],[-30,110]],[[-66,-4],[-40,-4],[-40,22],[-66,22],[-66,-4]]],
  tree:['A tree',[[0,-138],[-54,-70],[-30,-70],[-82,-6],[-48,-6],[-108,62],[-16,62],[-16,128],[0,128]]],
  face:['Two faces, or a cup',[[-104,-130],[-58,-118],[-44,-80],[-58,-52],[-26,-28],[-54,-18],[-44,0],[-60,10],[-42,30],[-70,44],[-70,80],[-104,128]]],
  lantern:['A lantern',[[0,-128],[-22,-112],[-22,-90],[-64,-70],[-76,40],[-44,88],[-60,108],[0,108]],[[-34,-78],[-42,70]],[[-44,88],[0,88]]]
};
const OVER={
  city:['The city on the water',[[-140,0],[-140,-62],[-108,-62],[-108,-112],[-74,-112],[-74,-40],[-42,-40],[-42,-140],[-6,-140],[-6,-70],[30,-70],[30,-108],[52,-132],[74,-108],[74,-30],[108,-30],[108,-86],[140,-86],[140,0]]],
  bridge:['The bridge',[[-142,-40],[142,-40]],[[-112,0],[-108,-40]],[[112,0],[108,-40]],[[-110,-40],[-70,-104],[-24,-126],[24,-126],[70,-104],[110,-40]],[[-56,-40],[-56,-110]],[[0,-40],[0,-128]],[[56,-40],[56,-110]]],
  side:['The van, side on',[[-124,-20],[-124,-96],[-104,-118],[40,-118],[74,-86],[96,-62],[128,-50],[128,-20],[-124,-20]],[[-96,-98],[-40,-98],[-40,-66],[-96,-66],[-96,-98]],[[-20,-98],[36,-98],[58,-66],[-20,-66],[-20,-98]],[[-92,-20],[-82,0],[-58,0],[-48,-20]],[[46,-20],[56,0],[80,0],[90,-20]]]
};
const CX=180,CY=322,TOL0=15;
function make(a){
  const P=a.cfg,over=!!P.over,bank=over?OVER:SIDE;
  let i=0,left=P.time,strokes=[],cur=null,targets,hit,onPts=0,offPts=0,shown=0,doneT=0,peeks=0,peek=0,scores=[],msg='',msgT=0,sound=0,age=0;
  const place=(x,y)=>[CX+x,CY+y];
  const reflect=([x,y])=>over?[x,-y]:[-x,y];
  const sample=lines=>{const out=[];for(const l of lines)for(let k=1;k<l.length;k++){const[x0,y0]=l[k-1],[x1,y1]=l[k],n=Math.max(1,Math.ceil(Math.hypot(x1-x0,y1-y0)/6));for(let j=0;j<=n;j++)out.push([x0+(x1-x0)*j/n,y0+(y1-y0)*j/n])}return out};
  const load=()=>{const[name,...lines]=bank[P.set[i]];targets=sample(lines.map(l=>l.map(reflect))).map(([x,y])=>place(x,y));hit=targets.map(()=>false);strokes=[];cur=null;onPts=offPts=0;doneT=0;age=0;
    shown={name,left:lines.map(l=>l.map(([x,y])=>place(x,y))),right:lines.map(l=>l.map(reflect).map(([x,y])=>place(x,y)))}};
  load();
  const cover=()=>hit.filter(Boolean).length/hit.length,neat=()=>onPts+offPts?onPts/(onPts+offPts):1;
  const inZone=(x,y)=>over?y>CY-6:x>CX-6;
  function dab(x,y){
    let near=false;targets.forEach(([tx,ty],k)=>{const d=Math.hypot(tx-x,ty-y);if(d<P.tol){hit[k]=true;near=true}});
    near?onPts++:offPts++;if(++sound%9===0)a.sfx('reel');
  }
  function extend(x,y){
    if(!cur||!inZone(x,y))return;const[px,py]=cur[cur.length-1],d=Math.hypot(x-px,y-py);if(d<4)return;
    for(let s=1;s<=Math.ceil(d/5);s++){const u=s/Math.ceil(d/5);dab(px+(x-px)*u,py+(y-py)*u)}cur.push([x,y]);
  }
  const finish=()=>{if(doneT>0)return;scores.push(neat());doneT=1.5;cur=null;a.sfx('bell')};
  const smear=()=>{strokes=[];cur=null;hit=hit.map(()=>false);onPts=offPts=0};
  return{
    peek:()=>({targets,hit,cover:cover(),neat:neat(),i,doneT,over}),
    down(x,y){if(doneT>0||y<118||y>500||!inZone(x,y))return;cur=[[x,y]];strokes.push(cur);dab(x,y)},
    move:extend,
    up(){cur=null},
    update(dt){
      age+=dt;msgT-=dt;peek-=dt;
      if(doneT>0){doneT-=dt;if(doneT<=0){i++;if(i>=P.set.length){const n=scores.reduce((s,v)=>s+v,0)/scores.length;a.win(n>.84?3:n>.66?2:1,'All '+P.set.length+' finished. Your line stayed true '+Math.round(n*100)+'% of the way.');return}load()}return}
      left-=dt;if(left<=0){a.lose('The light went before the drawing was done. Long, steady strokes beat small dabs.');return}
      if(offPts>P.smudge&&neat()<.55){smear();msg='Too smudged. A clean page: try that one again.';msgT=2.5;a.sfx('bad')}
      if(cover()>=.9)finish();
      if(P.flood&&!hit.every(Boolean)){const level=CY+160-Math.max(0,age-4)*P.flood;targets.forEach(([,y],k)=>{if(y>level)hit[k]=true})}
    },
    draw(c,t){
      window.AU.riverside(c,t,300);c.fillStyle='#14100c';c.fillRect(-200,300,760,600);
      /* the page, half paper and half glass */
      c.fillStyle='rgba(0,0,0,.4)';c.beginPath();c.roundRect(19,123,328,390,16);c.fill();
      c.save();c.beginPath();c.roundRect(14,118,332,390,16);c.clip();
      c.fillStyle='#f2ead8';c.fillRect(14,118,332,390);
      const g=over?c.createLinearGradient(0,CY,0,508):c.createLinearGradient(CX,0,346,0);g.addColorStop(0,'#c6dfe4');g.addColorStop(1,'#8fb4c0');c.fillStyle=g;over?c.fillRect(14,CY,332,508-CY):c.fillRect(CX,118,166,390);
      c.fillStyle='rgba(60,50,30,.16)';for(let x=36;x<346;x+=24)for(let y=130;y<508;y+=24){c.beginPath();c.arc(x,y,1.1,0,7);c.fill()}
      if(over)for(let k=0;k<12;k++){const y=CY+10+k*16;window.AU.path(c,[[20,y+Math.sin(t*2+k)*2],[340,y+Math.sin(t*2+k+2)*2]],'rgba(255,255,255,.22)',1)}
      else window.AU.path(c,[[CX+40+Math.sin(t)*6,118],[CX+4,230]],'rgba(255,255,255,.4)',8);
      const fade=P.memory?Math.max(peek>0?1:0,Math.min(1,(P.memory-age)*2)):1;
      const wob=p=>P.ripple?[p[0]+(over?0:Math.sin(p[1]*.06+t*3)*P.ripple),p[1]]:p;
      if(fade>0){c.globalAlpha=fade;for(const l of shown.left)window.AU.path(c,l.map(wob),'#1d1a2a',4);c.globalAlpha=1}
      if(P.ghost)for(const l of shown.right)window.AU.path(c,l,'rgba(29,26,42,.2)',3,[5,6]);
      for(const s of strokes)if(s.length>1)window.AU.path(c,s,'#20184a',4.5);else{c.fillStyle='#20184a';c.beginPath();c.arc(s[0][0],s[0][1],2.3,0,7);c.fill()}
      if(doneT>0){c.globalAlpha=Math.min(1,(1.5-doneT)*2);for(const l of shown.right)window.AU.path(c,l,'#d86a14',4);c.globalAlpha=1}
      if(P.flood&&doneT<=0){const level=CY+160-Math.max(0,age-4)*P.flood;if(level<508){c.fillStyle='rgba(110,84,50,.9)';c.beginPath();c.moveTo(14,508);for(let x=14;x<=346;x+=12)c.lineTo(x,level+Math.sin(x*.05+t*3)*4);c.lineTo(346,508);c.fill()}}
      c.restore();
      window.AU.path(c,over?[[14,CY],[346,CY]]:[[CX,118],[CX,508]],'#c9962f',3);
      c.strokeStyle='#c9962f';c.lineWidth=4;c.beginPath();c.roundRect(14,118,332,390,16);c.stroke();
      a.panel(14,52,332,58,{fill:'rgba(20,28,34,.94)',stroke:'#f08a35',r:10});
      a.text(shown.name,180,72,{size:21,kind:'display',color:'#f08a35',weight:700});
      a.text('Sketch '+Math.min(i+1,P.set.length)+' of '+P.set.length+'   ·   '+(over?'draw it below the water':'draw it in the glass'),180,95,{size:11,color:'#aab4b6'});
      a.text('Traced '+Math.min(100,Math.round(cover()/.9*100))+'%',30,526,{size:12,align:'left',color:'#f1e9da',weight:600});a.text('Steady '+Math.round(neat()*100)+'%',330,526,{size:12,align:'right',color:neat()>.66?'#9ccbd4':'#ffb08a',weight:600});
      a.bar(20,540,320,10,left/P.time,left/P.time>.25?'#9ccbd4':'#f0603a');
      a.btn('Start this one again',20,560,154,40,doneT>0?null:smear,{size:12});
      if(P.memory)a.btn('Look again (−5 s)',186,560,154,40,peek>0||doneT>0?null:()=>{peek=1.4;left-=5},{size:12});
      else a.btn('That will do',186,560,154,40,cover()>=.7&&doneT<=0?finish:null,{size:12,off:cover()<.7});
      if(msgT>0){a.panel(30,290,300,54,{fill:'rgba(20,28,34,.97)',stroke:'#f08a35',r:10});a.text(msg,180,317,{size:13,color:'#f1e9da',maxW:280})}
    }
  };
}
ARCADE.add('lola',{
  title:'Mirror, Mirror',sub:'Half a drawing in black ink. The rest is in the glass.',
  colors:{accent:'#f08a35',ink:'#f1e9da',dim:'#aab4b6',panel:'rgba(20,28,34,.95)',bg:'#0d1318',on:'#1a0e04'},
  how:'Drag your finger on the glass side to draw the reflection of the inked half.',
  winWord:'Framed',loseWord:'Lights out',
  music:{file:'lola',credit:'Windswept',bpm:79,parts:[{seq:'c3 . g3 . e3 . g3 . a2 . e3 . c3 . e3 . f2 . c3 . a2 . c3 .',wave:'triangle',vol:.12,len:2}]},
  notes:['Grog began as navy rum watered down, an order made by Admiral Vernon in 1740. His nickname was Old Grog.',
    'Ginger beer was brewed at home with a living “plant” of yeast and bacteria, fed sugar and ginger day by day.',
    'Bundaberg, in Queensland, has made rum from local sugar cane molasses since the 1880s.',
    'A “nightcap” was a cap worn to bed before it was a last drink.',
    'A mirror behind a bar is there to make the bottles look doubled, and to let the bartender keep an eye on the room.'],
  levels:[
    {name:'Practice page',brief:'A faint guide shows where the line should go. Just follow it in.',set:['coupe','heart','bottle'],time:75,tol:TOL0,ghost:true,smudge:60},
    {name:'No guide',brief:'Use the dots. What is near the mirror stays near it; what is far stays far.',set:['house','van','lantern'],time:80,tol:TOL0+2,smudge:70},
    {name:'From memory',brief:'The ink fades after a few seconds. Look hard first.',set:['tree','face','coupe'],time:80,tol:TOL0+5,memory:6,smudge:80},
    {name:'On the river',brief:'Now the water is the mirror. Draw what it shows underneath.',set:['city','side','bridge'],time:110,tol:TOL0+2,over:true,smudge:100},
    {name:'The river rises',brief:'Brown water is coming up the page and the glass is rippling. Start at the bottom.',set:['moth','van','face'],time:75,tol:TOL0+3,ripple:4,flood:13,smudge:80}],
  cover(c,t){window.AU.riverside(c,t,420);window.AU.river(c,t,262,380);window.AU.scrap(c,560);window.AU.van(c,96,590,.8,true);window.AU.mirror(c,286,576,26,40)},
  make
});
})();
