/* The arcade behind each Easter egg: level list, briefing, play, pause, result. Games register with ARCADE.add(key,game). */
const ARCADE=(()=>{
  const games={},W=360,H=640,STORE='cab.arcade';
  let dlg,cv,c,scale=1,ox=0,oy=0,dpr=1,key,game,theme,state='menu',level=0,run,result,buttons=[],raf=0,last=0,clock=0,paused=0;
  const load=()=>{try{return JSON.parse(localStorage.getItem(STORE))||{}}catch{return{}}};
  let saved=load();
  const stars=k=>saved[k]||[];
  const keep=(k,l,s)=>{(saved[k]??=[])[l]=Math.max(s,saved[k][l]||0);try{localStorage.setItem(STORE,JSON.stringify(saved))}catch{}};
  const open=(k,l)=>l===0||stars(k)[l-1]>0;
  const font=(size,kind='body',weight=400,style='')=>`${style} ${weight} ${size}px ${kind==='display'?theme.display:theme.body}`;
  /* text with wrapping; returns the height used */
  function text(str,x,y,{size=15,kind='body',color=theme.ink,align='center',maxW=312,lh=1.35,weight=400,style='',alpha=1}={}){
    c.save();c.globalAlpha*=alpha;c.font=font(size,kind,weight,style);c.fillStyle=color;c.textAlign=align;c.textBaseline='middle';
    let lines=[];for(const para of String(str).split('\n')){let line='';for(const w of para.split(' ')){const t=line?line+' '+w:w;if(c.measureText(t).width>maxW&&line){lines.push(line);line=w}else line=t}lines.push(line)}
    lines.forEach((l,i)=>c.fillText(l,x,y+i*size*lh,maxW));c.restore();return lines.length*size*lh;
  }
  const round=(x,y,w,h,r)=>{c.beginPath();c.roundRect?c.roundRect(x,y,w,h,r):c.rect(x,y,w,h)};
  function panel(x,y,w,h,{fill=theme.panel,stroke=theme.line,r=12,lw=1.2}={}){round(x,y,w,h,r);c.fillStyle=fill;c.fill();if(stroke){c.strokeStyle=stroke;c.lineWidth=lw;c.stroke()}}
  function btn(label,x,y,w,h,fn,{main=false,size=15,off=false,sub='',fill,color,sound='click'}={}){
    c.save();if(off)c.globalAlpha*=.42;
    panel(x,y,w,h,{fill:fill||(main?theme.accent:theme.panel),stroke:main?null:theme.accent,r:8});
    text(label,x+w/2,y+h/2+1-(sub?7:0),{size,color:color||(main?theme.on:theme.ink),weight:600,maxW:w-12});
    if(sub)text(sub,x+w/2,y+h/2+11,{size:11,color:main?theme.on:theme.dim,maxW:w-10});
    c.restore();if(!off&&fn)buttons.push({x,y,w,h,fn,sound});
  }
  function bar(x,y,w,h,v,color,label){
    panel(x,y,w,h,{fill:'rgba(0,0,0,.35)',r:h/2});v=Math.max(0,Math.min(1,v));
    if(v>0){c.save();round(x,y,w,h,h/2);c.clip();c.fillStyle=color;c.fillRect(x,y,w*v,h);c.fillStyle='rgba(255,255,255,.25)';c.fillRect(x,y,w*v,h*.35);c.restore()}
    if(label){c.save();c.shadowColor='rgba(0,0,0,.9)';c.shadowBlur=3*scale*dpr;const lh=Math.max(h,13);text(label,x+w/2,y+h/2+.5,{size:Math.min(10,lh-3),color:'#fff',weight:700,maxW:w});c.restore()}
  }
  const star=(x,y,r,on)=>{c.beginPath();for(let i=0;i<10;i++){const a=-Math.PI/2+i*Math.PI/5,k=i%2?r*.45:r;c.lineTo(x+Math.cos(a)*k,y+Math.sin(a)*k)}c.closePath();c.fillStyle=on?theme.accent:'rgba(128,128,128,.28)';c.fill()};

  function start(l){
    level=l;state='brief';run=null;result=null;SND.load(game.levels[l].music?.file);
  }
  function begin(){
    state='play';clock=0;SND.wake();SND.restartClock();SND.play({...game.music,...game.levels[level].music});
    const api={text,panel,btn,bar,star,W,H,theme,cfg:game.levels[level],level,get c(){return c},get t(){return clock},
      sfx:n=>SND.fx(n),meow:v=>SND.meow(v),beats:()=>SND.beats({...game.music,...game.levels[level].music}.bpm),
      win(s,msg){if(state!=='play')return;state='end';result={won:true,stars:Math.max(1,Math.min(3,s|0)),msg};keep(key,level,result.stars);SND.fx('win')},
      lose(msg){if(state!=='play')return;state='end';result={won:false,stars:0,msg};SND.fx('lose')}};
    run=game.make(api);
  }
  const hud=()=>{
    btn(state==='play'?'II':'‹',8,8,40,34,state==='play'?()=>{state='pause';SND.sleep()}:state==='menu'?()=>dlg.close():()=>{state='menu';SND.play(game.music)},{size:state==='play'?13:22});
    btn(SND.muted?'♪̸':'♪',W-96,8,40,34,()=>{SND.muted=!SND.muted},{size:18,color:SND.muted?theme.dim:theme.ink});
    btn('✕',W-48,8,40,34,()=>dlg.close(),{size:16});
    if(state!=='menu'){panel(54,10,204,30,{stroke:null,r:15});text((level+1)+'. '+game.levels[level].name,156,26,{size:13,color:theme.ink,maxW:188})}
  };
  function screen(){
    buttons=[];
    c.save();c.setTransform(1,0,0,1,0,0);c.fillStyle=theme.bg;c.fillRect(0,0,cv.width,cv.height);c.restore();
    if(state==='menu'){
      c.save();game.cover(c,clock,api0);c.restore();
      c.fillStyle=game.veil||'rgba(0,0,0,.34)';c.fillRect(-200,-200,760,1040);
      text(game.title,W/2,86,{size:30,kind:'display',color:theme.accent,lh:1.15});
      text(game.sub,W/2,150,{size:14,color:theme.ink,maxW:300});
      game.levels.forEach((lv,i)=>{const y=204+i*76,can=open(key,i),s=stars(key)[i]||0;
        c.save();if(!can)c.globalAlpha=.45;panel(24,y,312,64,{stroke:s?theme.accent:theme.line});
        text(String(i+1),50,y+33,{size:24,kind:'display',color:theme.accent});
        text(lv.name,76,y+(can?23:32),{size:16,align:'left',weight:600,maxW:170});
        if(can)text(s?'Play again':'Play',76,y+45,{size:12,align:'left',color:theme.dim});
        if(can)for(let k=0;k<3;k++)star(264+k*24,y+32,10,k<s);else text('Locked',300,y+33,{size:12,color:theme.dim});
        c.restore();if(can)buttons.push({x:24,y,w:312,h:64,fn:()=>start(i),sound:'click'})});
      if(game.music.credit)text('Music: “'+game.music.credit+'” by Kevin MacLeod (incompetech.com)\nCC BY 4.0 · creativecommons.org/licenses/by/4.0\nTrimmed and looped',W/2,596,{size:9,color:theme.dim,maxW:340,lh:1.35});
    }else if(state==='brief'){
      c.save();game.cover(c,clock,api0);c.restore();c.fillStyle='rgba(0,0,0,.45)';c.fillRect(-200,-200,760,1040);
      const lv=game.levels[level];panel(20,120,320,400);
      text('Level '+(level+1),W/2,152,{size:12,color:theme.dim});
      let y=184+text(lv.name,W/2,184,{size:25,kind:'display',color:theme.accent,maxW:290,lh:1.2});
      y+=16+text(lv.brief,W/2,y+16,{size:15,maxW:284,lh:1.45});
      text('How to play',W/2,y+20,{size:12,color:theme.accent,weight:600});
      text(lv.how||game.how,W/2,y+42,{size:14,color:theme.dim,maxW:284,lh:1.45});
      btn('Start',70,452,220,48,begin,{main:true,size:17});
    }else{
      if(run){c.save();run.draw(c,clock);c.restore();if(state!=='play')buttons=[]}
      if(state==='pause'){c.fillStyle='rgba(0,0,0,.62)';c.fillRect(-200,-200,760,1040);panel(40,220,280,220);
        text('Paused',W/2,258,{size:26,kind:'display',color:theme.accent});
        btn('Carry on',70,294,220,44,()=>{state='play';SND.wake()},{main:true});btn('Start again',70,346,220,40,begin);btn('Levels',70,392,220,36,()=>{state='menu';run=null;SND.wake();SND.play(game.music)})}
      if(state==='end'){c.fillStyle='rgba(0,0,0,.6)';c.fillRect(-200,-200,760,1040);panel(24,118,312,424);
        const head=result.won?game.winWord||'You did it':game.loseWord||'Not this time';c.font=font(26,'display',400,'');
        text(head,W/2,160,{size:Math.min(26,Math.floor(26*284/c.measureText(head).width)),kind:'display',color:result.won?theme.accent:theme.bad,maxW:288});
        for(let k=0;k<3;k++)star(W/2-48+k*48,208,k===1?21:17,k<result.stars);
        let y=252+text(result.msg,W/2,252,{size:15,maxW:276,lh:1.45});
        if(result.won){const n=game.notes[level];if(n){text('From the bar',W/2,y+18,{size:12,color:theme.accent,weight:600});text(n,W/2,y+40,{size:13,color:theme.dim,maxW:276,lh:1.45})}}
        const next=result.won&&level<game.levels.length-1;
        if(next)btn('Next level',56,436,248,44,()=>start(level+1),{main:true});else btn('Play again',56,436,248,44,begin,{main:true});
        btn(next?'Play again':'Levels',56,488,120,38,next?begin:()=>{state='menu';run=null},{size:13});
        btn(next?'Levels':'Close',184,488,120,38,next?()=>{state='menu';run=null}:()=>dlg.close(),{size:13})}
    }
    if(state!=='pause')hud();
  }
  const api0={W,H,get theme(){return theme}};
  function fit(){
    const w=dlg.clientWidth||innerWidth,h=dlg.clientHeight||innerHeight;dpr=Math.min(2,devicePixelRatio||1);
    cv.width=w*dpr;cv.height=h*dpr;scale=Math.min(w/W,h/H);ox=(w-W*scale)/2;oy=(h-H*scale)/2;
  }
  function loop(now){
    if(!dlg.open)return;
    const dt=Math.min(.05,(now-last)/1000||0);last=now;
    if(state!=='pause'&&state!=='end')clock+=dt;
    if(state==='play')run.update?.(dt);
    c.setTransform(dpr*scale,0,0,dpr*scale,dpr*ox,dpr*oy);screen();
    raf=requestAnimationFrame(loop);
  }
  const at=e=>{const b=cv.getBoundingClientRect();return[(e.clientX-b.left-ox)/scale,(e.clientY-b.top-oy)/scale]};
  function mount(){
    dlg=document.createElement('dialog');dlg.id='arcade';cv=document.createElement('canvas');cv.setAttribute('aria-label','Game');dlg.append(cv);document.body.append(dlg);c=cv.getContext('2d');
    let held=false;
    cv.addEventListener('pointerdown',e=>{e.preventDefault();SND.wake();const[x,y]=at(e);
      for(let i=buttons.length-1;i>=0;i--){const b=buttons[i];if(x>=b.x&&x<=b.x+b.w&&y>=b.y&&y<=b.y+b.h){if(b.sound)SND.fx(b.sound);b.fn();return}}
      if(state==='play'){held=true;try{cv.setPointerCapture(e.pointerId)}catch{}run.down?.(x,y)}});
    cv.addEventListener('pointermove',e=>{if(state==='play'&&held)run.move?.(...at(e))});
    const lift=e=>{if(!held)return;held=false;if(run&&state==='play')run.up?.(...at(e))};
    cv.addEventListener('pointerup',lift);cv.addEventListener('pointercancel',lift);
    dlg.addEventListener('close',()=>{cancelAnimationFrame(raf);SND.stop();state='menu';run=null});
    addEventListener('resize',()=>{if(dlg.open)fit()});
    document.addEventListener('visibilitychange',()=>{if(!dlg.open)return;if(document.hidden){if(state==='play')state='pause';SND.sleep()}else if(state!=='pause')SND.wake()});
  }
  return{
    add(k,g){games[k]=g},
    has:k=>!!games[k],
    open(k){
      if(!games[k])return;if(!dlg)mount();key=k;game=games[k];saved=load();
      const css=getComputedStyle(document.documentElement),v=n=>css.getPropertyValue(n).trim();
      theme={display:v('--display')||'serif',body:v('--body')||'sans-serif',on:'#14100a',bad:'#ff8f86',good:'#6fe0a0',ink:'#f4eedf',dim:'#c3bba6',panel:'rgba(14,16,22,.9)',line:'rgba(255,255,255,.18)',accent:'#dcba6a',bg:'#0b0d12',...game.colors};
      state='menu';clock=0;run=null;dlg.style.background=theme.bg;dlg.showModal();fit();SND.play(game.music);last=performance.now();raf=requestAnimationFrame(loop);
    },
    /* for checking every level without playing through */
    test:{jump(l){start(l);begin()},
      step(dt=1/30){if(state==='play'){clock+=dt;run.update?.(dt)}screen()},
      down(x,y){for(let i=buttons.length-1;i>=0;i--){const b=buttons[i];if(x>=b.x&&x<=b.x+b.w&&y>=b.y&&y<=b.y+b.h){b.fn();return}}if(state==='play')run.down?.(x,y)},
      move(x,y){if(state==='play')run.move?.(x,y)},up(x,y){if(state==='play')run.up?.(x,y)},get buttons(){return buttons},get state(){return state},get result(){return result},get run(){return run}}
  };
})();
