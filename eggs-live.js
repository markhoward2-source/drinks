/* Easter egg figures that are animated frame by frame on the canvas, so their legs really move. Loaded after eggs.js. */
const liveFrac=x=>x-Math.floor(x),liveClamp=x=>Math.max(0,Math.min(1,x)),liveEase=x=>x*x*(3-2*x);
const liveMix=(a,b,k)=>'rgb('+[1,3,5].map(i=>Math.round(parseInt(a.slice(i,i+2),16)*(1-k)+parseInt(b.slice(i,i+2),16)*k)).join(',')+')';
/* a tapered limb segment with round joints */
function bone(c,x0,y0,x1,y1,w0,w1){
  const a=Math.atan2(y1-y0,x1-x0)+Math.PI/2,cs=Math.cos(a),sn=Math.sin(a);
  c.beginPath();c.moveTo(x0+cs*w0/2,y0+sn*w0/2);c.lineTo(x1+cs*w1/2,y1+sn*w1/2);c.arc(x1,y1,w1/2,a,a-Math.PI,true);c.lineTo(x0-cs*w0/2,y0-sn*w0/2);c.arc(x0,y0,w0/2,a-Math.PI,a-TAU,true);c.fill();
}
const path=(c,d)=>c.fill(new Path2D(d));
/* a flowing strand: hair, tail, coat */
function strand(c,x0,y0,len,droop,phase,w){
  c.beginPath();c.moveTo(x0,y0-w/2);
  const mx=x0-len*.5,my=y0+droop*.3+Math.sin(phase)*len*.12,ex=x0-len,ey=y0+droop+Math.sin(phase-1.6)*len*.2;
  c.quadraticCurveTo(mx,my-w/2,ex,ey);c.quadraticCurveTo(mx,my+w/2,x0,y0+w/2);c.fill();
}

/* ---------- galloping horse and rider. Local units: hooves touch y=72, facing right ---------- */
const DUTY=.3;
function horseLeg(c,phi,off,fore){
  const u=liveFrac(phi-off),S=fore?31:30,xc=fore?44:-40,sx=fore?34:-42,sy=fore?2:-4;
  let ax,ay,f=0,reach;
  if(u<DUTY){reach=1-2*u/DUTY;ax=xc+S*reach;ay=63}
  else{const s=(u-DUTY)/(1-DUTY);f=Math.sin(Math.PI*s);ax=xc-S+2*S*liveEase(s);ay=63-(fore?38:30)*Math.pow(f,.9)}
  const dx=ax-sx,dy=ay-sy,d=Math.hypot(dx,dy)||1;let nx=dy/d,ny=-dx/d;       /* n points forward when the leg hangs down */
  const bend=fore?f*19+1:-(11+f*9);
  const kx=sx+dx*(fore?.52:.54)+nx*bend,ky=sy+dy*(fore?.52:.54)+ny*bend;
  bone(c,sx,sy,kx,ky,fore?17:21,8);bone(c,kx,ky,ax,ay,7.5,5);
  const th=1+f*(fore?2.1:1.6),hx=ax+Math.cos(th)*9,hy=ay+Math.sin(th)*9;
  bone(c,ax,ay,hx,hy,5,5.5);
  c.save();c.translate(hx,hy);c.rotate(th-1);path(c,'M-4.5-2h8l3.5 6h-12z');c.restore();
}
function horseAndRider(c,t,phi,col,far){
  const w=TAU*phi,bob=-4.5*Math.sin(w+.5),pitch=.055*Math.sin(w+2.1),nod=.09*Math.sin(w+.9);
  c.save();c.translate(0,bob);
  c.fillStyle=c.strokeStyle=far;horseLeg(c,phi,.1,false);horseLeg(c,phi,.45,true);
  c.translate(0,0);c.rotate(pitch);c.fillStyle=c.strokeStyle=col;
  for(let i=0;i<7;i++)strand(c,-60,-16+i*1.6,44+i*4%15,4+i*5,t*13+i*.8,9-i*.7);                 /* tail */
  path(c,'M26-24C10-14-12-16-30-21C-46-28-66-22-68-6C-69 6-62 14-50 15C-36 16-24 14-8 17C10 24 30 22 46 15C60 10 64-2 56-12C48-20 38-26 26-24Z');
  c.beginPath();c.ellipse(-48,-5,19,18,-.35,0,TAU);c.fill();c.beginPath();c.ellipse(38,-2,17,18,.3,0,TAU);c.fill();
  c.save();c.translate(36,-10);c.rotate(nod);c.translate(-36,10);                                /* neck and head */
  path(c,'M18-22C40-28 50-46 70-56L83-50C90-44 100-34 108-25C110-20 106-15 100-16C92-18 86-25 79-30C74-30 70-28 68-22C62-8 62 2 54 8L36-6Z');
  path(c,'M69-53Q68-61 71-66Q75-61 77-55ZM77-54Q78-60 83-63Q85-57 84-50Z');
  for(let i=0;i<10;i++){const k=i/9;strand(c,70-k*46,-55+k*33-(1-k)*k*8,17+(i%3)*6,3+i%4*2,t*15+i*1.1,6)}   /* mane */
  c.restore();
  /* rider, leaning into it */
  const lean=2.2*Math.sin(w+2.6);
  for(let i=0;i<5;i++)strand(c,-2+i,-46+i*5,34+i*3,10+i*4,t*11+i*.9,13);                        /* coat tails */
  bone(c,0,-24,13+lean*.4,-52+lean*.3,18,15);                                                   /* torso */
  bone(c,13+lean*.4,-52,17+lean*.5,-58,7,7);
  c.beginPath();c.arc(19+lean*.6,-64+lean*.3,7.2,0,TAU);c.fill();
  c.save();c.translate(19+lean*.6,-69+lean*.3);c.rotate(-.08);c.beginPath();c.ellipse(0,0,17,3.6,0,0,TAU);c.fill();path(c,'M-8 0C-8-9-6-12-3-12Q0-10 3-12C7-12 8-8 9 0Z');c.restore();
  bone(c,-4,-25,20,-10,13,9);bone(c,20,-10,13,13,8.5,6);path(c,'M9 10h8l6 8h-15z');           /* leg and boot */
  bone(c,13,-49,26,-34,8,6);bone(c,26,-34,43,-33,6,4.5);
  c.lineWidth=1.3;c.beginPath();c.moveTo(43,-33);c.quadraticCurveTo(68,-18+Math.sin(w)*3,100,-22+nod*60);c.stroke();   /* reins */
  bone(c,-10,-28,20,-74,3.6,2.4);bone(c,-13,-22,-8,-31,7,4);                                    /* rifle across his back */
  c.rotate(-pitch);c.fillStyle=c.strokeStyle=col;horseLeg(c,phi,0,false);horseLeg(c,phi,.57,true);
  c.restore();
}

/* ---------- the desert at nightfall ---------- */
const DUSK={stars:Array.from({length:80},()=>[rnd(-40,400),rnd(0,330),rnd(.4,1.5),rnd(0,6)]),
  dirt:Array.from({length:90},(_,i)=>[rnd(0,460),434+Math.pow(i/90,1.5)*200,rnd(3,16)]),
  tuft:Array.from({length:26},(_,i)=>[rnd(0,460),440+(i%13)*15+rnd(0,8)])};
function ridge(c,off,base,h,col,shape){
  c.fillStyle=col;c.beginPath();c.moveTo(-50,460);
  for(let k=-1;k<3;k++){const x0=k*shape.w-liveFrac(off/shape.w)*shape.w;for(const[x,y]of shape.p)c.lineTo(x0+x,base-y*h)}
  c.lineTo(420,460);c.closePath();c.fill();
}
const FAR={w:390,p:[[0,.05],[34,.1],[48,.72],[92,.74],[106,.2],[170,.12],[190,.4],[214,.42],[228,.1],[262,.08],[282,1],[296,.95],[330,.97],[346,.15],[390,.05]]};
const NEAR={w:310,p:[[0,0],[50,.18],[80,.14],[118,.55],[132,.5],[150,.58],[170,.12],[222,.06],[258,.3],[310,0]]};
function saguaro(c,x,y,s,col){
  c.save();c.translate(x,y);c.scale(s,s);c.fillStyle=col;
  bone(c,0,0,0,-78,13,10);bone(c,-4,-34,-20,-36,8,8);bone(c,-20,-36,-20,-60,8,7);bone(c,4,-46,19,-49,7,7);bone(c,19,-49,19,-70,7,6);
  c.restore();
}
function vultureBird(c,x,y,s,flap){
  c.save();c.translate(x,y);c.scale(s,s);
  const tip=-13*flap;
  c.beginPath();c.moveTo(0,-2);c.quadraticCurveTo(-13,-8+tip*.3,-34,tip);c.quadraticCurveTo(-24,tip*.4+1,-20,tip*.45+5);c.quadraticCurveTo(-11,1+tip*.1,-3,4);
  c.lineTo(0,9);c.lineTo(3,4);c.quadraticCurveTo(11,1+tip*.1,20,tip*.45+5);c.quadraticCurveTo(24,tip*.4+1,34,tip);c.quadraticCurveTo(13,-8+tip*.3,0,-2);c.fill();
  c.restore();
}
function desertNight(c,t){
  const p=liveClamp(t/6.2),HZ=430;
  let g=c.createLinearGradient(0,0,0,HZ);g.addColorStop(0,liveMix('#8a2414','#0c0718',p));g.addColorStop(.55,liveMix('#d8561f','#35102c',p));g.addColorStop(1,liveMix('#ffb45a','#a3331a',p));
  c.fillStyle=g;c.fillRect(-60,-40,480,HZ+40);
  for(const[x,y,r,o]of DUSK.stars){c.globalAlpha=liveClamp(p*1.6-.45)*(.6+.4*Math.sin(t*3+o))*(1-y/420);c.fillStyle='#ffeccc';c.beginPath();c.arc(x,y,r,0,TAU);c.fill()}
  c.globalAlpha=1;
  const sx=238,sy=262+p*196,R0=92;
  g=c.createRadialGradient(sx,sy,R0*.6,sx,sy,R0*2.6);g.addColorStop(0,'rgba(255,170,70,.55)');g.addColorStop(1,'rgba(255,120,40,0)');c.fillStyle=g;c.fillRect(-60,0,480,HZ);
  g=c.createLinearGradient(0,sy-R0,0,sy+R0);g.addColorStop(0,'#ffe29a');g.addColorStop(.45,'#ff8a30');g.addColorStop(1,'#b3220f');c.fillStyle=g;
  c.save();c.beginPath();c.arc(sx,sy,R0,0,TAU);c.clip();
  for(let y=-R0;y<R0;y+=2){                                  /* sliced so it can shimmer and break into bands */
    const yy=sy+y;if(yy>HZ)break;
    if(y>-6&&((y+6)%15)<1+(y+6)/13)continue;
    const heat=liveClamp(1-(HZ-yy)/90)*3.5;
    c.fillRect(sx-R0-4+Math.sin(yy*.21+t*7)*heat,yy,R0*2+8,2.3);
  }
  c.restore();
  for(const[y,len,h,v,o]of[[92,190,9,7,20],[150,150,6,11,250],[214,250,11,5,120],[268,130,5,14,330],[322,220,7,9,60],[366,170,4,18,200]]){   /* cloud streaks, lit from below */
    const x=liveFrac((o-t*v)/640)*640-200;
    for(const[dy,col]of[[2.2,liveMix('#ffb870','#c2462a',p)],[0,liveMix('#7c2416','#1b0a1e',p)]]){
      c.fillStyle=col;c.beginPath();c.moveTo(x,y+dy);c.quadraticCurveTo(x+len*.4,y-h+dy,x+len,y+dy-1);c.quadraticCurveTo(x+len*.55,y+h*.35+dy,x,y+dy);c.fill()}
  }
  c.fillStyle=liveMix('#2a0a10','#0a0408',p);
  for(const[i,[cx,cy,rx,ry,sp,s]]of[[92,148,62,24,1.1,.95],[120,128,86,30,.8,.6],[70,176,40,16,1.5,.44],[292,112,50,20,.95,.5]].entries()){
    const a=t*sp+i*1.9;vultureBird(c,cx+Math.cos(a)*rx,cy+Math.sin(a)*ry,s*(1+.18*Math.sin(a)),Math.sin(t*4.2+i*2)*(Math.sin(t*.9+i)>.2?1:.2)+.15)}
  ridge(c,t*7,HZ+2,78,liveMix('#8c3218','#260d1c',p),FAR);
  ridge(c,t*22+90,HZ+8,52,liveMix('#561a0e','#160710',p),NEAR);
  g=c.createLinearGradient(0,HZ,0,640);g.addColorStop(0,liveMix('#8e3414','#2a0c10',p));g.addColorStop(.25,liveMix('#4a180b','#160709',p));g.addColorStop(1,'#0b0403');
  c.fillStyle=g;c.fillRect(-60,HZ,480,260);
  for(const[x,y,len]of DUSK.dirt){const k=(y-HZ)/190,xx=liveFrac((x-t*(60+k*330))/460)*460-50;c.fillStyle=`rgba(255,150,80,${(.26-.18*k)*(1-p*.5)})`;c.fillRect(xx,y,len*(1+k*2),1+k*1.6)}
  for(const[x,y,s]of[[120,438,.45],[390,436,.34],[560,447,.62]]){saguaro(c,liveFrac((x-t*42)/620)*620-80,y,s,liveMix('#3a1208','#10050a',p))}
}
function meridianScene(c,t){
  desertNight(c,t);
  const p=liveClamp(t/6.2),phi=t*2.05,enter=1-Math.pow(1-liveClamp(t/1.7),3),x=-150+enter*312+Math.sin(t*.9)*9,y=500,S=1.18;
  c.fillStyle='rgba(10,3,2,.5)';c.beginPath();c.ellipse(x+4,y+1,80+Math.sin(TAU*phi)*8,6,0,0,TAU);c.fill();
  const dust=(from,to,size)=>{for(let i=from;i<to;i++){const age=liveFrac(t*1.5+i*.381),r=(5+age*30)*size,px=x-34-age*190-(i%7)*6,py=y-2-age*34*liveFrac(i*.77);
    const g=c.createRadialGradient(px,py,0,px,py,r);g.addColorStop(0,`rgba(${200-p*90},${110-p*60},${64-p*30},${.5*(1-age)*liveClamp(age*6)})`);g.addColorStop(1,'rgba(150,70,40,0)');c.fillStyle=g;c.fillRect(px-r,py-r,r*2,r*2)}};
  dust(0,30,1);
  c.save();c.translate(x,y-72*S);c.scale(S,S);
  const rim=liveMix('#ffa24e','#b8482a',p);
  c.save();c.translate(1.9,-1.6);horseAndRider(c,t,phi,rim,rim);c.restore();
  horseAndRider(c,t,phi,'#140604',liveMix('#3a140a','#1e0a0c',p));
  c.restore();
  dust(30,40,.65);
  for(const[tx,ty]of DUSK.tuft){const k=(ty-430)/200,xx=liveFrac((tx-t*(60+k*330))/460)*460-50,s=.5+k*1.3;if(ty<y-4&&Math.abs(xx-x)<95)continue;
    c.strokeStyle='#0a0302';c.lineWidth=1.4*s;c.beginPath();for(const d of[-9,-4,0,5,10]){c.moveTo(xx,ty);c.quadraticCurveTo(xx+d*.4*s,ty-9*s,xx+d*s-3*s,ty-(14-Math.abs(d)*.6)*s)}c.stroke()}
  const nearX=640-((t*250+180)%1100);if(nearX>-80)saguaro(c,nearX,668,2.5,'#070202');
}
EGGS.meridian.art=()=>'';
EGGS.meridian.play=()=>{};
SHOW.meridian={sky:meridianScene,back:[],front:[['rise',34,'#ffb04a']]};

/* ---------- Murakami: the cat walks, sits to look at you, then walks on ---------- */
function nightCat(c,t){
  const FLOOR=476;
  const dist=t<2.3?t*92-40:t<4.1?171.6:171.6+(t-4.1)*118;                     /* walk in, pause, walk out */
  const moving=t<2.15||t>4.2,settle=moving?0:liveClamp(Math.min(t-2.15,4.2-t)*3.2),phase=dist/58;
  const fur=c.createLinearGradient(0,-90,0,0);fur.addColorStop(0,'#ffffff');fur.addColorStop(1,'#b7bee0');
  c.save();c.translate(dist,FLOOR);c.scale(1.12,1.12);
  const leg=(x,off,col)=>{const u=liveFrac(phase-off),swing=u<.64?0:(u-.64)/.36,step=swing?-12+24*liveEase(swing):12-24*(u/.64),lift=Math.sin(Math.PI*swing)*9;
    const fx=x+step*(1-settle),fy=-3-lift*(1-settle);c.fillStyle=col;bone(c,x,-34+settle*3,x+(fx-x)*.35+(x<0?-4*settle:0),-18+settle*2,13,8);bone(c,x+(fx-x)*.35-(x<0?4*settle:0),-18+settle*2,fx,fy,8,7);
    c.beginPath();c.ellipse(fx+2.5,fy+.5,6,3.6,0,0,TAU);c.fill()};
  const bob=Math.sin(phase*TAU*2)*1.4*(1-settle);
  leg(-30,.5,'#8d95bd');leg(32,.75,'#8d95bd');
  c.translate(0,bob);
  c.strokeStyle=fur;c.lineCap='round';c.lineWidth=9;                               /* tail */
  const sway=Math.sin(t*3.1)*(9+settle*5);
  c.beginPath();c.moveTo(-42,-44);c.bezierCurveTo(-70,-46,-66+sway*.4,-78,-56+sway,-92-settle*6);c.stroke();
  c.fillStyle=fur;c.beginPath();c.ellipse(0,-42,46,19,-.04,0,TAU);c.fill();c.beginPath();c.ellipse(-28,-42,21,20,0,0,TAU);c.fill();
  bone(c,30,-46,48,-62,26,21);
  c.save();c.translate(54,-68);c.rotate(-.05+Math.sin(t*2)*.03);
  const turn=settle;                                                              /* turns to face the viewer when it stops */
  c.beginPath();c.ellipse(0,0,19,16.5,0,0,TAU);c.fill();
  path(c,'M-17-6L-14-29L-3-15ZM5-16L16-29L18-5Z');c.fillStyle='#e8a7ad';path(c,'M-13-13L-12.5-23L-7-15ZM9-15L14.5-23L15-11Z');
  const ex=4*(1-turn),blink=t>3.1&&t<3.28?.15:1;
  for(const x of[-7,8]){c.fillStyle='#f0c75e';c.beginPath();c.ellipse(x+ex,-2,4.6,3.8*blink,0,0,TAU);c.fill();c.fillStyle='#101a33';c.beginPath();c.ellipse(x+ex,-2,1.3,3.4*blink,0,0,TAU);c.fill()}
  c.fillStyle='#c9646e';path(c,`M${-2+ex} 4h6l-3 3.5z`);
  c.strokeStyle='#7a6a80';c.lineWidth=1;c.beginPath();c.moveTo(1+ex,7.5);c.quadraticCurveTo(-2+ex,12,-5+ex,9);c.moveTo(1+ex,7.5);c.quadraticCurveTo(4+ex,12,7+ex,9);c.stroke();
  c.strokeStyle='rgba(230,234,252,.9)';c.lineWidth=.8;for(const s of[-1,1])for(let i=0;i<3;i++){c.beginPath();c.moveTo(1+ex+s*7,5+i*2);c.quadraticCurveTo(1+ex+s*18,3+i*3,1+ex+s*28,4+i*5);c.stroke()}
  c.restore();
  c.translate(0,-bob);
  leg(-24,0,'#d9def4');leg(38,.25,'#d9def4');
  c.restore();
}
KIND.cat=[()=>({}),(c,p,t)=>{c.globalAlpha=1;nightCat(c,t)}];
SHOW.murakami.front=[['cat',1,'ink'],...SHOW.murakami.front];
EGGS.murakami.art=(old=>()=>old().replace(/<g class="cat">[\s\S]*?<\/g>/,''))(EGGS.murakami.art);

/* ---------- Moby: she stays in view: breaches, rides the swell, blows, dives at the end ---------- */
EGGS.moby.play=q=>{
  q('.whale',[{transform:'translateY(230px) rotate(12deg)'},{transform:'translateY(-175px) rotate(-9deg)',offset:.22},{transform:'translateY(-105px) rotate(2deg)',offset:.36},{transform:'translateY(-128px) rotate(-3deg)',offset:.52},{transform:'translateY(-100px) rotate(2deg)',offset:.68},{transform:'translateY(-135px) rotate(-5deg)',offset:.8},{transform:'translateY(240px) rotate(14deg)'}],{duration:6500,easing:'ease-in-out',fill:'both'});
  q('.sea',[{transform:'translateX(-30px)'},{transform:'translateX(30px)'},{transform:'translateX(-30px)'}],i=>({duration:2600+i*500,iterations:3,easing:'ease-in-out'}));
  q('.spray',i=>[{transform:'translate(0,0)',opacity:0},{opacity:1,offset:.2},{transform:`translate(${(i-8)*13}px,${-150-(i%4)*34}px)`,opacity:1,offset:.6},{transform:`translate(${(i-8)*22}px,-40px)`,opacity:0}],i=>({duration:1300,delay:1500+(i%6)*90,iterations:3,fill:'both'}));
};
/* ---------- Orwell: the whole eye fits on the screen ---------- */
EGGS.orwell.art=(old=>()=>old().replace('<g class="bigeye">','<g transform="translate(180 290) scale(.8) translate(-180 -290)"><g class="bigeye">').replace(/(<g class="iris">[\s\S]*?<\/g>)<\/g>/,'$1</g></g>').replace('r="168"','r="140"'))(EGGS.orwell.art);
