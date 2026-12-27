/* Effects are synthesised. Music is a recorded loop per game (arcade/music, see CREDITS.md);
   the synthesised tune is the fallback if the file can't be fetched. */
const SND=(()=>{
  let ac,master,musicBus,fxBus,timer,song,step=0,nextAt=0,t0=0,noise,muted=false;
  try{muted=localStorage.getItem('cab.mute')==='1'}catch{}
  const now=()=>ac?ac.currentTime-(ac.outputLatency||0):performance.now()/1000;
  function ctx(){
    if(ac)return ac;const A=window.AudioContext||window.webkitAudioContext;if(!A)return null;
    ac=new A();master=ac.createGain();master.gain.value=muted?0:1;const comp=ac.createDynamicsCompressor();master.connect(comp);comp.connect(ac.destination);
    musicBus=ac.createGain();musicBus.gain.value=.5;musicBus.connect(master);fxBus=ac.createGain();fxBus.gain.value=.9;fxBus.connect(master);
    noise=ac.createBuffer(1,ac.sampleRate,ac.sampleRate);const d=noise.getChannelData(0);for(let i=0;i<d.length;i++)d[i]=Math.random()*2-1;
    return ac;
  }
  const NOTE={c:0,d:2,e:4,f:5,g:7,a:9,b:11};
  const freq=n=>{const m=/^([a-g])([#b]?)(\d)$/.exec(n);if(!m)return 0;return 440*Math.pow(2,(NOTE[m[1]]+(m[2]==='#'?1:m[2]==='b'?-1:0)+(+m[3]+1)*12-69)/12)};
  /* one note: oscillator, soft attack, decay to silence; optional glide and filter */
  function tone(bus,at,f,dur,{wave='triangle',vol=.2,attack=.008,slide=0,cut=0,vib=0}={}){
    const o=ac.createOscillator(),g=ac.createGain();o.type=wave;o.frequency.setValueAtTime(f,at);if(slide)o.frequency.exponentialRampToValueAtTime(Math.max(30,f*slide),at+dur);
    if(vib){const l=ac.createOscillator(),lg=ac.createGain();l.frequency.value=5.5;lg.gain.value=f*vib;l.connect(lg);lg.connect(o.frequency);l.start(at);l.stop(at+dur+.05)}
    g.gain.setValueAtTime(0,at);g.gain.linearRampToValueAtTime(vol,at+attack);g.gain.exponentialRampToValueAtTime(.001,at+dur);
    let out=o;if(cut){const fl=ac.createBiquadFilter();fl.type='lowpass';fl.frequency.value=cut;o.connect(fl);out=fl}
    out.connect(g);g.connect(bus);o.start(at);o.stop(at+dur+.05);
  }
  function hiss(bus,at,dur,{vol=.2,type='highpass',f=4000,to=0,q=.7,attack=.004}={}){
    const s=ac.createBufferSource(),g=ac.createGain(),fl=ac.createBiquadFilter();s.buffer=noise;s.loop=true;fl.type=type;fl.Q.value=q;fl.frequency.setValueAtTime(f,at);if(to)fl.frequency.exponentialRampToValueAtTime(to,at+dur);
    g.gain.setValueAtTime(0,at);g.gain.linearRampToValueAtTime(vol,at+attack);g.gain.exponentialRampToValueAtTime(.001,at+dur);s.connect(fl);fl.connect(g);g.connect(bus);s.start(at,Math.random()*.5);s.stop(at+dur+.05);
  }
  const DRUM={k:t=>tone(musicBus,t,120,.18,{wave:'sine',vol:.5,slide:.35}),s:t=>hiss(musicBus,t,.14,{vol:.2,type:'bandpass',f:1900}),
    h:t=>hiss(musicBus,t,.04,{vol:.09,f:7000}),b:t=>hiss(musicBus,t,.22,{vol:.07,type:'bandpass',f:3200}),c:t=>tone(musicBus,t,900,.05,{wave:'square',vol:.07,cut:2500}),t:t=>tone(musicBus,t,180,.2,{wave:'sine',vol:.35,slide:.6})};
  const tracks=new Map();let src=null,turn=0;
  function load(name){
    if(!name||!ctx())return Promise.resolve(null);
    if(!tracks.has(name))tracks.set(name,fetch('arcade/music/'+name+'.mp3').then(r=>{if(!r.ok)throw 0;return r.arrayBuffer()})
      .then(b=>new Promise((ok,no)=>ac.decodeAudioData(b,ok,no))).catch(()=>{tracks.delete(name);return null}));
    return tracks.get(name);
  }
  function play(s){
    stop();if(!ctx()){t0=0;return}ac.resume?.();
    if(!s.file){synth(s);return}
    const mine=turn;t0=Infinity; /* no beats until the music is actually sounding */
    load(s.file).then(buf=>{
      if(mine!==turn)return;if(!buf){synth(s);return}
      src=ac.createBufferSource();src.buffer=buf;src.loop=true;const g=ac.createGain();g.gain.value=.75;src.connect(g);g.connect(master);
      t0=ac.currentTime+.08;src.start(t0);
    });
  }
  function synth(s){
    song=s;step=0;
    for(const p of s.parts)p.n??=p.seq.trim().split(/\s+/);
    nextAt=ac.currentTime+.1;t0=nextAt;
    timer=setInterval(()=>{
      if(!song||ac.state!=='running')return;
      const len=60/song.bpm/2;if(nextAt<ac.currentTime-.3){nextAt=ac.currentTime+.05}
      while(nextAt<ac.currentTime+.18){
        const at=nextAt+(step%2&&song.swing?len*song.swing:0);
        for(const p of song.parts){const i=step%p.n.length,n=p.n[i];if(n==='.'||n==='-')continue;
          let hold=1;while(p.n[(i+hold)%p.n.length]==='-'&&hold<16)hold++;
          for(const one of n.split('+'))tone(musicBus,at,freq(one),len*hold*(p.len||.95),p)}
        if(song.drums){const d=song.drums.replace(/ /g,''),ch=d[step%d.length];DRUM[ch]?.(at)}
        step++;nextAt+=len;
      }
    },30);
  }
  function stop(){turn++;clearInterval(timer);timer=0;song=null;if(src){try{src.stop()}catch{}src=null}}
  const FX={
    click:t=>tone(fxBus,t,620,.06,{wave:'square',vol:.08,cut:3000}),
    good:t=>{tone(fxBus,t,660,.12,{vol:.25});tone(fxBus,t+.07,990,.2,{vol:.22})},
    bad:t=>{tone(fxBus,t,220,.2,{wave:'sawtooth',vol:.16,cut:900,slide:.6})},
    win:t=>[523,659,784,1047].forEach((f,i)=>tone(fxBus,t+i*.11,f,i===3?.7:.2,{vol:.28})),
    lose:t=>[392,330,262,196].forEach((f,i)=>tone(fxBus,t+i*.16,f,.34,{wave:'sawtooth',vol:.13,cut:1100})),
    splash:t=>hiss(fxBus,t,.6,{vol:.3,type:'lowpass',f:3500,to:300}),
    whoosh:t=>hiss(fxBus,t,.35,{vol:.22,type:'bandpass',f:400,to:2600,q:2,attack:.08}),
    thud:t=>{tone(fxBus,t,110,.25,{wave:'sine',vol:.6,slide:.4});hiss(fxBus,t,.09,{vol:.2,type:'lowpass',f:900})},
    snap:t=>{hiss(fxBus,t,.08,{vol:.45,f:2500});tone(fxBus,t,1500,.12,{wave:'square',vol:.12,slide:.15})},
    reel:t=>tone(fxBus,t,1300+Math.random()*200,.025,{wave:'square',vol:.035,cut:3000}),
    oar:t=>{hiss(fxBus,t,.3,{vol:.24,type:'lowpass',f:1500,to:400,attack:.03})},
    card:t=>hiss(fxBus,t,.09,{vol:.25,type:'bandpass',f:2600,to:900}),
    chip:t=>{tone(fxBus,t,2100,.05,{wave:'triangle',vol:.14});tone(fxBus,t+.045,2600,.06,{wave:'triangle',vol:.1})},
    bell:t=>{tone(fxBus,t,880,1.4,{wave:'sine',vol:.25});tone(fxBus,t,2112,.8,{wave:'sine',vol:.08})},
    meow:t=>{tone(fxBus,t,520,.22,{wave:'sawtooth',vol:.14,cut:1800,slide:1.5,attack:.05});tone(fxBus,t+.2,760,.3,{wave:'sawtooth',vol:.12,cut:1500,slide:.62})},
    thunder:t=>{hiss(fxBus,t,1.6,{vol:.45,type:'lowpass',f:500,to:60,attack:.05})},
    door:t=>{tone(fxBus,t,180,.45,{wave:'sawtooth',vol:.08,cut:700,slide:.7,vib:.06});tone(fxBus,t+.4,80,.2,{wave:'sine',vol:.4})},
    horn:t=>{tone(fxBus,t,233,.5,{wave:'sawtooth',vol:.14,cut:1200,attack:.04});tone(fxBus,t,294,.5,{wave:'sawtooth',vol:.1,cut:1200,attack:.04})},
    siren:t=>{tone(fxBus,t,500,.5,{wave:'square',vol:.07,cut:1600,slide:1.7});tone(fxBus,t+.5,850,.5,{wave:'square',vol:.07,cut:1600,slide:.6})},
    hoof:t=>{hiss(fxBus,t,.05,{vol:.2,type:'lowpass',f:700});hiss(fxBus,t+.11,.05,{vol:.14,type:'lowpass',f:650})},
    drip:t=>tone(fxBus,t,900,.12,{wave:'sine',vol:.22,slide:1.9}),
    stamp:t=>{tone(fxBus,t,90,.16,{wave:'sine',vol:.6,slide:.5});hiss(fxBus,t,.05,{vol:.25,f:1500})}
  };
  return{
    play,stop,load,
    /* a named effect; a number plays a note of that pitch (for tunes the player repeats) */
    fx(name){if(!ctx()||ac.state!=='running')return;if(typeof name==='number')tone(fxBus,ac.currentTime,name,.35,{wave:'triangle',vol:.3});else FX[name]?.(ac.currentTime)},
    /* a cat whose voice carries further the nearer you listen */
    meow(v){if(!ctx()||ac.state!=='running')return;const t=ac.currentTime,k=.03+.2*v*v;tone(fxBus,t,520,.2,{wave:'sawtooth',vol:k,cut:700+2200*v,slide:1.5,attack:.05});tone(fxBus,t+.19,760,.28,{wave:'sawtooth',vol:k*.85,cut:600+1800*v,slide:.62})},
    wake(){if(ctx()&&ac.state!=='running')ac.resume?.()},
    sleep(){ac?.suspend?.()},
    /* beats since the song began, for games played in time */
    beats(bpm){return Math.max(0,(now()-(t0||0))*bpm/60)},
    restartClock(){t0=now()},
    get muted(){return muted},
    set muted(v){muted=v;if(master)master.gain.value=v?0:1;try{localStorage.setItem('cab.mute',v?'1':'0')}catch{}}
  };
})();
