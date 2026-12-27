/* Easter egg scenes, drawn frame by frame on a 360x640 stage (tall phones crop the sides: keep what matters between x 40 and 320). Each is scene(c,t):
   t is seconds since the tap, the egg closes at 6.5. Everything is worked out from t, so any frame can be drawn alone. */
const sclamp=liveClamp,sease=x=>liveEase(liveClamp(x)),sfrac=liveFrac;
const sout=x=>1-Math.pow(1-sclamp(x),3),sback=x=>{x=sclamp(x)-1;return 1+x*x*(2.7*x+1.7)};
/* steady pseudo-random number for item i */
const sr=(i,k=1)=>sfrac(Math.sin(i*127.1+k*311.7)*43758.5453);
const vgrad=(c,y0,y1,...stops)=>{const g=c.createLinearGradient(0,y0,0,y1);stops.forEach((s,i)=>g.addColorStop(i/(stops.length-1),s));return g};
const hgrad=(c,x0,x1,...stops)=>{const g=c.createLinearGradient(x0,0,x1,0);stops.forEach((s,i)=>g.addColorStop(i/(stops.length-1),s));return g};
function halo(c,x,y,r,rgb,a){if(a<=0||r<=0)return;const g=c.createRadialGradient(x,y,0,x,y,r);g.addColorStop(0,`rgba(${rgb},${a})`);g.addColorStop(1,`rgba(${rgb},0)`);c.fillStyle=g;c.fillRect(x-r,y-r,r*2,r*2)}
const disc=(c,x,y,r,col)=>{c.fillStyle=col;c.beginPath();c.arc(x,y,Math.max(0,r),0,TAU);c.fill()};
const poly=(c,col,pts)=>{c.fillStyle=col;c.beginPath();pts.forEach(([x,y],i)=>i?c.lineTo(x,y):c.moveTo(x,y));c.closePath();c.fill()};
const line=(c,col,w,x0,y0,x1,y1)=>{c.strokeStyle=col;c.lineWidth=w;c.lineCap='round';c.beginPath();c.moveTo(x0,y0);c.lineTo(x1,y1);c.stroke()};
function twinkle(c,t,n,h,col,a=1){c.fillStyle=col;for(let i=0;i<n;i++){const x=sr(i,2)*440-40,y=sr(i,3)*h,r=.4+sr(i,4)*1.3;c.globalAlpha=a*(.35+.65*Math.abs(Math.sin(t*(1+sr(i,5)*3)+i)));c.beginPath();c.arc(x,y,r,0,TAU);c.fill();if(r>1.45){c.fillRect(x-r*3,y-.3,r*6,.6);c.fillRect(x-.3,y-r*3,.6,r*6)}}c.globalAlpha=1}
function scene(key,draw,still=3.4){
  EGGS[key].art=()=>'';EGGS[key].play=()=>{};SHOW[key]={sky:draw,back:[],front:[],still};
}

/* ================= Gatsby: the green light across the bay ================= */
function firework(c,t,at,x,y,rgb,size,seed){
  const k=t-at;
  if(k<-.6||k>2)return;
  if(k<0){const u=1+k/.6,yy=430-(430-y)*sout(u);line(c,`rgba(${rgb},.8)`,1.6,x,yy,x,yy+18*(1-u)+4);disc(c,x,yy,1.8,'#fff7dd');return}
  halo(c,x,y,110*size,rgb,.35*(1-sclamp(k/.7)));
  c.lineCap='round';
  for(let i=0;i<64;i++){
    const a=i/64*TAU+sr(i,seed)*.2,v=(i%2?1:.62)*(70+sr(i,seed+1)*28)*size,e=k2=>(1-Math.exp(-k2*2.6))/2.6*2.1,k0=Math.max(0,k-.13);
    const px=x+Math.cos(a)*v*e(k),py=y+Math.sin(a)*v*e(k)+22*k*k,qx=x+Math.cos(a)*v*e(k0),qy=y+Math.sin(a)*v*e(k0)+22*k0*k0;
    const fade=sclamp(1.5-k*.85)*(k>1&&sr(i,Math.floor(t*14))<.35?.25:1);
    if(fade<=0)continue;
    line(c,`rgba(${rgb},${fade})`,1.7,qx,qy,px,py);disc(c,px,py,1.1,`rgba(255,250,225,${fade})`);
  }
}
/* one smooth, tapering limb from shoulder (or hip) through the elbow to the wrist: no joint bumps */
function limb(c,col,s,e,h,w0,w1,w2){
  const k=[2*e[0]-(s[0]+h[0])/2,2*e[1]-(s[1]+h[1])/2],A=[],B=[];
  for(let i=0;i<=16;i++){const u=i/16,v=1-u,x=v*v*s[0]+2*u*v*k[0]+u*u*h[0],y=v*v*s[1]+2*u*v*k[1]+u*u*h[1];
    let dx=v*(k[0]-s[0])+u*(h[0]-k[0]),dy=v*(k[1]-s[1])+u*(h[1]-k[1]);const d=Math.hypot(dx,dy)||1,w=(u<.5?w0+(w1-w0)*u*2:w1+(w2-w1)*(u*2-1))/2;
    A.push([x-dy/d*w,y+dx/d*w]);B.push([x+dy/d*w,y-dx/d*w])}
  poly(c,col,[...A,...B.reverse()]);disc(c,s[0],s[1],w0/2,col);disc(c,h[0],h[1],w2/2,col);
}
/* hands: palm, fingers together and a thumb. Wrist at x,y, pointing along ang */
const HANDS={
  open:['M-1,-1.7C2,-2.8 5,-2.7 8.6,-1.7Q10,-.9 8.9,-.3C7,0 6,1.1 4.6,1.8C3,2.4 1,2.1 -1,1.7Z','M1.6,-1.9C2.6,-3.9 4.2,-4.9 5.6,-4.5Q6.4,-3.6 5,-3.2L4,-1.7Z'],
  rest:['M-1,-1.7C2,-2.3 5.6,-2 7,-.6Q7.6,.9 5.8,1.4C4.6,2.1 2,2.3 -1,1.7Z','M1.5,1.4Q3,3.4 4.8,3Q5.2,2 3.8,1.5Z'],
  grip:['M-1,-1.9C1.5,-3 5,-2.6 5.6,-.4C6,2 3.5,3.2 -1,1.9Z','M1,-2Q2.5,-3.8 4.2,-3.2Q4.6,-2 3,-1.6Z']};
function hand(c,col,x,y,ang,size=1,kind='rest',flip=1){
  c.save();c.translate(x,y);c.rotate(ang);c.scale(size,size*flip);c.fillStyle=col;for(const d of HANDS[kind])c.fill(new Path2D(d));c.restore();
}
function gatsbyMan(c,col,reach,sway){
  const shape=d=>{c.fillStyle=col;c.fill(new Path2D(d))},mix=(a,b)=>[a[0]+(b[0]-a[0])*reach,a[1]+(b[1]-a[1])*reach];
  /* legs and shoes */
  limb(c,col,[-2.5,-31],[-4.5,-16],[-6,-2.5],7.4,5,3.4);limb(c,col,[2.5,-31],[4,-16],[5,-2.5],7.4,5,3.4);
  shape('M-7.8,-4L-4,-4C-3.6,-2.4 -1.4,-1.8 -.8,0L-7.8,0Z');shape('M3.2,-4L7,-4C7.6,-2.4 10,-1.8 10.6,0L3.2,0Z');
  /* far arm, hanging relaxed */
  limb(c,col,[-5,-53.5],[-8.6,-43],[-8.2,-33],5.6,4,2.9);hand(c,col,-8.2,-33,1.54,.82,'rest',-1);
  /* dinner jacket, the hem stirring in the breeze */
  shape(`M-3,-59C-7,-58 -8.6,-55 -8,-50C-7.2,-45 -5.6,-41 -5.8,-38C-6.4,-33 ${-7.6+sway},-28 ${-8.6+sway},-25C-4,-23.6 -1.5,-27 0,-28C1.5,-26 4.5,-24.4 7,-26C6,-31 5,-35 5,-39C6,-44 8,-50 7,-55C6,-58 3,-59 1.6,-59.4Z`);
  /* neck, then the head in profile with hair brushed back */
  shape('M-2.2,-62L2.4,-62L2.8,-58L-2.6,-58Z');
  shape('M-4.2,-65.5C-5.4,-71.5 1,-73.6 4,-71C5.2,-70 5.4,-68.4 5.2,-67L6.4,-64.8L5.2,-64.2C5.4,-61.6 4,-60.2 2,-60.4C-1.4,-60 -3.6,-62 -4.2,-65.5Z');
  /* the reaching arm */
  const sh=[4,-54],el=mix([8.6,-43],[16.6,-56.2]),wr=mix([9.4,-33],[29,-61.4]);
  limb(c,col,sh,el,wr,6,4.2,2.9);hand(c,col,wr[0],wr[1],Math.atan2(wr[1]-el[1],wr[0]-el[0]),.9,reach>.5?'open':'rest');
}
function gatsbyBay(c,t){
  const HZ=392;
  c.fillStyle=vgrad(c,0,HZ,'#04060f','#0b1430','#1b3150');c.fillRect(-60,-20,480,HZ+20);
  twinkle(c,t,120,300,'#f6eed2');
  /* deco sunburst, unfolding behind everything */
  c.save();c.translate(180,HZ);
  for(let i=0;i<19;i++){const k=sout((t-.2-i*.035)/1.1),a=-Math.PI+Math.PI*(i+.5)/19;if(k<=0)continue;
    c.fillStyle=`rgba(216,181,102,${(i%2?.05:.095)*(1+.3*Math.sin(t*2-i*.5))})`;c.beginPath();c.moveTo(0,0);c.arc(0,0,420*k,a-.055,a+.055);c.fill()}
  c.restore();
  halo(c,88,96,90,'243,233,198',.16);disc(c,84,92,25,'#f3e9c6');disc(c,75,85,23,'#0a1026');
  firework(c,t,.9,124,150,'232,190,96',1.15,3);firework(c,t,2,262,112,'110,235,160',1,9);firework(c,t,3.1,190,188,'255,226,160',1.3,17);
  firework(c,t,4,130,112,'240,130,120',.9,23);firework(c,t,4.6,286,178,'232,190,96',1.05,31);firework(c,t,5.2,170,96,'120,230,190',1,41);
  /* the great house: stepped deco tower, two wings, arched windows lighting one by one */
  c.save();c.translate(122,0);
  const K='#05070d',rim='rgba(216,181,102,.42)';
  const tree=(x,h)=>{c.fillStyle='#04060a';c.beginPath();c.moveTo(x,394);c.bezierCurveTo(x-9,394-h*.3,x-5,394-h*.8,x,394-h);c.bezierCurveTo(x+5,394-h*.8,x+9,394-h*.3,x,394);c.fill()};
  const block=(x,w,top)=>{c.fillStyle=K;c.fillRect(x,top,w,394-top);line(c,rim,.8,x,top,x+w,top)};
  block(-78,48,350);block(30,48,350);block(-33,66,326);block(-22,44,302);block(-13,26,284);block(-6,12,270);
  poly(c,K,[[-4,270],[0,250],[4,270]]);line(c,rim,.8,0,250,0,236);disc(c,0,235,1.6,`rgba(255,226,160,${.5+.5*Math.sin(t*3)})`);
  for(const x of[-78,-66,-54,-42,38,50,62,74]){c.fillStyle=K;c.fillRect(x-1.5,345,3,6);disc(c,x,345,2,K)}
  for(const x of[-33,-22,22,33]){line(c,rim,.8,x,x*x>600?326:302,x,394)}
  let n=0;
  const win=(x,y,w,h)=>{const on=sclamp((t-.4-sr(n,7)*2.6)*5),f=.82+.18*Math.sin(t*5+n*2);n++;if(!on)return;
    halo(c,x,y+h/2,h,'255,190,90',.2*on*f);c.fillStyle=`rgba(255,206,112,${on*f})`;c.beginPath();c.moveTo(x-w/2,y+h);c.lineTo(x-w/2,y+w/2);c.arc(x,y+w/2,w/2,Math.PI,0);c.lineTo(x+w/2,y+h);c.fill();
    line(c,`rgba(40,22,8,${on*.7})`,.7,x,y+1,x,y+h);line(c,`rgba(40,22,8,${on*.7})`,.7,x-w/2,y+h*.55,x+w/2,y+h*.55)};
  for(let i=0;i<4;i++){win(-71+i*11.5,357,6,13);win(-71+i*11.5,376,6,12);win(37+i*11.5,357,6,13);win(37+i*11.5,376,6,12)}
  for(const x of[-27,27]){win(x,334,6,15);win(x,356,6,15)}
  win(-12,311,7,19);win(0,307,8,23);win(12,311,7,19);win(0,286,6,12);
  for(const x of[-12,0,12])win(x,340,8,22);
  win(0,370,13,24);
  for(const x of[-19,-7,7,19]){c.fillStyle='#0b0f18';c.fillRect(x-1.5,366,3,28)}
  c.fillStyle='#0b0f18';c.fillRect(-23,363,46,3);
  for(const[x,h]of[[-92,44],[-84,30],[82,34],[92,50]])tree(x,h);
  /* terrace: a swag of party lights */
  for(let i=0;i<=30;i++){const x=-80+i*5.3,y=396+Math.sin((i%10)/10*Math.PI)*3.5;disc(c,x,y,1.1,`rgba(255,226,160,${sclamp(t-1)*(.55+.45*Math.sin(t*6+i*1.7))})`)}
  c.restore();
  /* far shore and the green light */
  poly(c,'#060a15',[[200,HZ],[236,378],[272,381],[298,372],[340,376],[420,368],[420,HZ]]);
  line(c,'#060a15',5,286,378,286,354);line(c,'#060a15',8,272,379,308,379);
  const pulse=Math.pow(Math.max(0,Math.sin((t-.3)*Math.PI/1.3)),6),g=sclamp(t*1.4)*(.45+.55*pulse);
  halo(c,286,350,44+pulse*80,'78,224,143',.75*g);disc(c,286,350,3.4+pulse*1.8,`rgba(214,255,228,${sclamp(.4+g)})`);
  if(pulse>.2){line(c,`rgba(160,255,200,${pulse*.6})`,1,286-30*pulse,350,286+30*pulse,350);line(c,`rgba(160,255,200,${pulse*.6})`,1,286,350-30*pulse,286,350+30*pulse)}
  /* water, with broken reflections */
  c.fillStyle=vgrad(c,HZ,640,'#122540','#070d1c','#04060c');c.fillRect(-60,HZ,480,260);
  for(let y=HZ+3;y<600;y+=4.5){const d=(y-HZ)/210;
    const gw=(3+26*d)*(.5+.5*Math.sin(y*.7-t*5))*g,gx=286+Math.sin(y*.19+t*2.4)*(2+d*16);
    c.fillStyle=`rgba(90,232,150,${.75*g*(1-d*.7)})`;c.fillRect(gx-gw/2,y,gw,1.7);
    for(let j=0;j<5;j++){const x=34+j*29+Math.sin(y*.25+t*2+j)*(3+d*10),w=(4+10*sr(j+y|0,2))*(1-d);c.fillStyle=`rgba(255,190,96,${.33*sclamp(t-.8)*(1-d)})`;if(Math.sin(y*.9+j*2+t*3)>.1)c.fillRect(x,y,w,1.4)}
    const x=sfrac(sr(y|0,4)+t*(.02+d*.05))*440-40;c.fillStyle=`rgba(150,185,235,${.16*(1-d*.6)})`;c.fillRect(x,y,8+d*26,1)}
  /* the dock, and a man reaching for the light */
  poly(c,'#010205',[[-60,520],[150,478],[172,486],[-60,562]]);line(c,'rgba(120,170,220,.35)',1.2,-60,520,150,478);
  for(const[x,y]of[[50,510],[104,500],[158,486]])line(c,'#010205',6,x,y,x,y+50);
  halo(c,140,425,75,'90,190,150',.16+.12*g);
  const reach=sease((t-1.5)/1.6),sway=Math.sin(t*2)*.9;
  c.save();c.translate(130,482);c.scale(1.6,1.6);
  /* green rim: the same outline, nudged toward the light, under the black */
  c.save();c.translate(.8,-.45);c.globalAlpha=sclamp(g);gatsbyMan(c,'#5fdc9a',reach,sway);c.restore();
  gatsbyMan(c,'#010206',reach,sway);
  c.restore();
}
scene('gatsby',(c,t)=>document.documentElement.dataset.look==='ivory'?champagneTower(c,t):gatsbyBay(c,t),3.5);

/* ================= Ivory: the champagne tower fills, tier by tier ================= */
function coupe(c,x,y,level,t,i){
  const W=27,bowl=()=>{c.beginPath();c.moveTo(x-W,y);c.bezierCurveTo(x-W,y+17,x-11,y+25,x,y+25);c.bezierCurveTo(x+11,y+25,x+W,y+17,x+W,y);c.closePath()};
  c.save();bowl();c.clip();c.fillStyle='rgba(255,255,255,.5)';c.fillRect(x-W,y,W*2,26);
  if(level>0){const top=y+25-22*level,wob=Math.sin(t*9+i)*1.6*(1-sclamp((level-.85)*6));
    c.fillStyle=vgrad(c,y,y+25,'#ffe9a0','#eab53e','#b97d16');c.beginPath();c.moveTo(x-W,y+30);c.lineTo(x-W,top+wob);c.quadraticCurveTo(x,top-wob*1.6,x+W,top-wob);c.lineTo(x+W,y+30);c.fill();
    for(let b=0;b<6;b++){const k=sfrac(t*(.7+sr(b,i)*.8)+sr(i,b));disc(c,x-16+sr(b,i+3)*32,y+23-k*(23-(top-y)),.9+sr(b,9)*.7,`rgba(255,255,240,${.85*(1-k)})`)}
    c.fillStyle='rgba(255,252,225,.85)';c.fillRect(x-W,top-1,W*2,1.6)}
  c.restore();
  c.strokeStyle='#8a6620';c.lineWidth=1.3;bowl();c.stroke();
  line(c,'rgba(255,255,255,.9)',2,x-W+5,y+5,x-12,y+18);
  line(c,'#9c7426',2.4,x,y+25,x,y+45);c.fillStyle='#b58a30';c.beginPath();c.ellipse(x,y+46,13,3,0,0,TAU);c.fill();
}
function champagneTower(c,t){
  c.fillStyle=vgrad(c,0,640,'#fbf6e6','#efe2bb','#e6d3a0','#f4ecd6');c.fillRect(-60,-20,480,680);
  c.save();c.translate(180,190);c.rotate(t*.07);for(let i=0;i<24;i++){c.rotate(TAU/24);c.fillStyle=i%2?'rgba(190,150,60,.09)':'rgba(255,255,255,.3)';c.beginPath();c.moveTo(0,0);c.lineTo(520,-42);c.lineTo(520,42);c.fill()}c.restore();
  halo(c,180,270,230,'255,236,170',.55*sclamp(t/3));
  /* deco arch */
  for(const[r,w]of[[196,2.4],[186,1],[172,.8]]){c.strokeStyle='#a9823a';c.lineWidth=w;const k=sout((t-.1)/1.3);c.beginPath();c.arc(180,252,r,Math.PI,Math.PI+Math.PI*k);c.stroke()}
  const rows=[[180],[149,211],[118,180,242],[87,149,211,273]],Y=[186,240,294,348];
  /* table */
  c.fillStyle=vgrad(c,398,470,'#fffaf0','#e4d5ae');c.fillRect(20,398,320,10);
  poly(c,'#f7efda',[[20,408],[340,408],[356,640],[4,640]]);
  for(let i=0;i<9;i++){const x=34+i*37;line(c,'rgba(150,120,60,.18)',5,x,412,x+(i-4)*7,640)}
  /* cascade: each tier starts when the one above brims */
  const start=[.75,1.75,2.7,3.6],level=r=>sclamp((t-start[r])/1.15);
  for(let r=3;r>=0;r--){
    rows[r].forEach((x,i)=>{coupe(c,x,Y[r],level(r)*(r?(.94+.06*sr(i,r)):1),t,r*5+i)});
    if(r<3&&t>start[r+1]-.25){const run=sclamp((t-start[r+1]+.25)*3);
      rows[r].forEach((x,i)=>{for(const s of[-1,1]){const x0=x+s*26,x1=x+s*31,y0=Y[r]+2,y1=Y[r+1]+3;
        const end=y0+(y1-y0)*run,wig=Math.sin(t*17+x+s)*.8;
        c.strokeStyle='rgba(226,170,48,.85)';c.lineWidth=2.8;c.beginPath();c.moveTo(x0,y0);c.quadraticCurveTo(x1+s*3+wig,y0+8,x1+wig,end);c.stroke();
        line(c,'rgba(255,248,205,.9)',.9,x1+wig,y0+14,x1+wig,end);
        if(run===1)for(let d=0;d<3;d++){const k=sfrac(t*2.6+d/3+sr(i,d));disc(c,x1+s*k*7+(d-1)*4,y1-Math.sin(k*Math.PI)*8,1.3*(1-k),'#f0c656')}}})}
  }
  /* the bottle swings in and pours */
  const tip=sease(t/.8),bx=262-tip*24,by=96+tip*14;
  c.save();c.translate(bx,by);c.rotate(-2.25+(1-tip)*.8);
  c.fillStyle=hgrad(c,-19,19,'#0c2a1c','#2f6b45','#123a26','#06180f');
  c.beginPath();c.moveTo(-8,-58);c.lineTo(8,-58);c.lineTo(9,-24);c.bezierCurveTo(10,-12,21,-10,21,8);c.lineTo(21,68);c.quadraticCurveTo(21,76,12,76);c.lineTo(-12,76);c.quadraticCurveTo(-21,76,-21,68);c.lineTo(-21,8);c.bezierCurveTo(-21,-10,-10,-12,-9,-24);c.closePath();c.fill();
  c.fillStyle=hgrad(c,-10,10,'#8a6414','#ffe9a3','#a87c22');c.fillRect(-9,-60,18,26);
  c.fillStyle='#f6eed6';c.fillRect(-21,18,42,34);c.strokeStyle='#a9823a';c.lineWidth=1;c.strokeRect(-17,22,34,26);
  c.fillStyle='#7a5a16';c.font='700 13px Georgia';c.textAlign='center';c.fillText('1922',0,40);
  line(c,'rgba(255,255,255,.55)',3,-13,6,-13,66);c.restore();
  if(t>.6){const mx=bx-46,my=by+37,a=1-sclamp((t-5.4)/.6);
    if(a>0){const end=Y[0]+25-22*level(0),run=sclamp((t-.6)*5),ex=180,ye=my+(end-my)*run;
      c.strokeStyle=`rgba(232,178,58,${a})`;c.lineWidth=4.2;c.beginPath();c.moveTo(mx,my);c.quadraticCurveTo(ex+6,my+6,ex+Math.sin(t*21),ye);c.stroke();
      c.strokeStyle=`rgba(255,246,200,${a})`;c.lineWidth=1.4;c.beginPath();c.moveTo(mx,my);c.quadraticCurveTo(ex+6,my+6,ex+Math.sin(t*21),ye);c.stroke();
      if(run===1)for(let d=0;d<9;d++){const k=sfrac(t*2.2+d/9);disc(c,ex+(sr(d,4)-.5)*44*k,end-Math.sin(k*Math.PI)*(10+sr(d,6)*18),1.8*(1-k),`rgba(240,196,80,${a})`)}}}
  /* sparkles */
  for(let i=0;i<26;i++){const k=sfrac(t*.55+sr(i,1)),x=sr(i,2)*340+10,y=110+sr(i,3)*300,s=Math.sin(k*Math.PI)*(3+sr(i,4)*6)*sclamp(t-1);
    if(s>0){line(c,'#c7982f',1,x-s,y,x+s,y);line(c,'#c7982f',1,x,y-s,x,y+s);disc(c,x,y,s*.22,'#fff')}}
}

/* ================= Dracula: the castle wakes ================= */
function wing(c,s,flap){
  /* one bat wing, s = side. Bones: shoulder, elbow, wrist, then three fingers with membrane between */
  const a=flap*.95,el=[s*16,-6-a*10],wr=[s*30,-10-a*24];
  const tips=[[s*52,-6-a*30],[s*44,8-a*16],[s*28,13-a*6]];
  c.beginPath();c.moveTo(0,-3);c.quadraticCurveTo(el[0]*.6,el[1]-4,el[0],el[1]);c.lineTo(wr[0],wr[1]);
  c.quadraticCurveTo((wr[0]+tips[0][0])/2,(wr[1]+tips[0][1])/2-6,tips[0][0],tips[0][1]);
  let prev=tips[0];for(const p of[tips[1],tips[2],[s*4,7]]){c.quadraticCurveTo((prev[0]+p[0])/2-s*2,(prev[1]+p[1])/2-6,p[0],p[1]);prev=p}
  c.closePath();c.fill();
  for(const p of tips)line(c,'rgba(190,60,75,.5)',.8,wr[0],wr[1],p[0],p[1]);
}
function liveBat(c,x,y,s,flap,tilt){
  c.save();c.translate(x,y);c.rotate(tilt);c.scale(s,s);c.fillStyle='#0a0305';
  wing(c,-1,flap);wing(c,1,flap);c.fillStyle='#0a0305';
  c.beginPath();c.ellipse(0,0,4.6,8,0,0,TAU);c.fill();c.beginPath();c.arc(0,-8,4,0,TAU);c.fill();
  poly(c,'#0a0305',[[-4,-9],[-4.5,-17],[-1,-11]]);poly(c,'#0a0305',[[4,-9],[4.5,-17],[1,-11]]);
  disc(c,-1.6,-8.5,.9,'#ffcc66');disc(c,1.6,-8.5,.9,'#ffcc66');c.restore();
}
function jag(c,t,at,x0,y0,y1,seed){
  const k=t-at;if(k<0||k>.42)return;
  const a=(k<.07?1:k<.13?.25:.9)*(1-k/.42);let x=x0,y=y0;
  c.shadowColor='#ffd6de';c.shadowBlur=18;
  for(let i=0;i<9;i++){const nx=x+(sr(i,seed)-.5)*46,ny=y+(y1-y0)/9;line(c,`rgba(255,238,242,${a})`,3.2-i*.25,x,y,nx,ny);
    if(i===3||i===5)line(c,`rgba(255,238,242,${a*.6})`,1,nx,ny,nx+(sr(i,seed+2)-.5)*90,ny+34);x=nx;y=ny}
  c.shadowBlur=0;
}
function draculaScene(c,t){
  const flashes=[.55,2.85,3.05,5.3];let lit=0;for(const f of flashes){const k=t-f;if(k>0&&k<.5)lit=Math.max(lit,(k<.07?1:k<.13?.2:.7)*(1-k/.5))}
  c.fillStyle=vgrad(c,0,520,'#09030a','#2a0a16','#571a20');c.fillRect(-60,-20,480,680);
  twinkle(c,t,60,260,'#f2dede',.8);
  const mx=214,my=176;halo(c,mx,my,190,'255,200,180',.3);
  disc(c,mx,my,76,'#f6ddc8');
  for(const[x,y,r]of[[-26,-22,14],[20,8,19],[-6,34,9],[34,-30,8],[-40,18,7]]){disc(c,mx+x,my+y,r,'rgba(170,110,100,.22)');disc(c,mx+x-1.5,my+y-1.5,r*.8,'rgba(246,221,200,.35)')}
  if(lit){c.fillStyle=`rgba(255,200,215,${lit*.35})`;c.fillRect(-60,-20,480,680)}
  jag(c,t,.55,74,-10,330,4);jag(c,t,2.85,318,-10,300,11);jag(c,t,5.3,100,-10,310,19);
  for(let i=0;i<6;i++){const x=sfrac(sr(i,1)+t*(.022+.012*(i%3)))*620-150,y=110+i*31;c.fillStyle=`rgba(${20+lit*90},${5+lit*50},${14+lit*60},${.62-i*.04})`;c.beginPath();for(let j=0;j<6;j++){c.ellipse(x+j*24,y+Math.sin(j*2+i)*7,30,9+sr(j,i)*9,0,0,TAU)}c.fill()}
  /* far crags, then the crag and castle */
  poly(c,'#2a0c13',[[-60,420],[-10,352],[30,392],[70,344],[118,414],[250,420],[300,338],[332,372],[360,330],[420,400],[420,640],[-60,640]]);
  const K='#0b0306';
  poly(c,K,[[18,640],[52,520],[78,478],[96,432],[112,404],[128,390],[262,386],[276,414],[266,440],[298,478],[312,540],[346,640]]);
  const tower=(x,w,top,base,roof)=>{c.fillStyle=K;c.fillRect(x-w/2,top,w,base-top);poly(c,K,[[x-w/2-4,top],[x,top-roof],[x+w/2+4,top]]);line(c,K,1.6,x,top-roof,x,top-roof-12);
    for(let i=0;i<3;i++)c.fillRect(x-w/2-2+i*(w/2),top-5,5,6)};
  tower(136,22,306,392,46);tower(166,30,268,392,62);tower(204,44,312,392,38);tower(240,26,286,392,54);tower(262,16,330,392,34);
  c.fillStyle=K;c.fillRect(126,350,142,42);for(let x=126;x<266;x+=12)c.fillRect(x,343,7,8);
  const windows=[[136,322],[136,350],[166,286],[166,316],[166,346],[194,330],[214,330],[204,356],[240,304],[240,336],[262,346],[150,368],[182,368],[228,368],[252,368]];
  windows.forEach(([x,y],i)=>{const on=sclamp((t-.8-sr(i,8)*2.4)*6);if(!on)return;const f=.75+.25*Math.sin(t*7+i*2.7)*Math.sin(t*3+i);
    c.fillStyle=`rgba(255,${168+i%3*14},70,${on*f})`;c.beginPath();c.moveTo(x-3.5,y+11);c.lineTo(x-3.5,y+3);c.arc(x,y+3,3.5,Math.PI,0);c.lineTo(x+3.5,y+11);c.fill();halo(c,x,y+6,14,'255,150,60',.22*on*f)});
  /* one window has someone in it */
  if(t>3.4){const k=sease((t-3.4)/.5);c.save();c.beginPath();c.rect(196,354,17,19);c.clip();c.fillStyle='#ffb45a';c.fillRect(196,354,17,19);disc(c,204.5,362+14*(1-k),3.6,K);poly(c,K,[[196,374+14*(1-k)],[200,365+14*(1-k)],[204.5,368+14*(1-k)],[209,365+14*(1-k)],[213,374+14*(1-k)]]);disc(c,203,361.5+14*(1-k),.7,'#ff3348');disc(c,206,361.5+14*(1-k),.7,'#ff3348');c.restore();halo(c,204,364,26,'255,150,60',.4*k)}
  /* winding path up, lit by lanterns */
  c.strokeStyle='rgba(120,50,52,.55)';c.lineWidth=5;c.beginPath();c.moveTo(184,392);c.bezierCurveTo(150,420,236,446,190,474);c.bezierCurveTo(130,510,250,534,180,600);c.stroke();
  [[176,404],[210,452],[160,498],[216,540],[182,588]].forEach(([x,y],i)=>{const on=sclamp((t-2.6+i*.32)*4);if(on){halo(c,x,y,16,'255,160,70',.55*on*(.8+.2*Math.sin(t*9+i)));disc(c,x,y,1.8,`rgba(255,220,150,${on})`)}});
  /* bats pour out of the tower */
  for(let i=0;i<18;i++){const k=(t-1.1-i*.12)/2.6;if(k<0||k>1.35)continue;
    const e=sout(k/1.1),ex=sr(i,1)*380-10,ey=40+sr(i,2)*330,x=166+(ex-166)*e+Math.sin(k*9+i)*20*k,y=210+(ey-210)*e-Math.sin(k*Math.PI)*60*sr(i,3)+Math.sin(k*13+i*2)*9;
    liveBat(c,x,y,(.15+e*(.35+sr(i,4)*.6)),Math.sin(t*(15+i%4*2)+i*1.7),Math.sin(k*7+i)*.25)}
  if(t>4.6){const k=sease((t-4.6)/1.7);liveBat(c,180+Math.sin(t*3)*6,120+k*170,.3+k*k*3.4,Math.sin(t*9),0)}
  /* iron gate swinging open in front */
  const open=sease((t-1.7)/2.2);
  for(const s of[-1,1]){c.save();c.translate(s<0?22:338,0);c.scale((1-open*.72)*(s<0?1:-1),1);
    for(let i=0;i<9;i++){const x=i*18,top=500-Math.sin(i/8*Math.PI/2)*48;line(c,'#030102',3.6,x,640,x,top);line(c,'rgba(200,100,115,.3)',.8,x-1.8,640,x-1.8,top);poly(c,'#030102',[[x-5,top+3],[x,top-13],[x+5,top+3]])}
    for(const y of[532,600])line(c,'#030102',4.5,0,y,146,y);line(c,'rgba(230,110,125,.35)',1,0,529.5,146,529.5);
    for(let i=0;i<8;i++){c.strokeStyle='#030102';c.lineWidth=2;c.beginPath();c.arc(i*18+9,566,9,0,TAU);c.stroke()}c.restore()}
  for(const x of[18,342]){c.fillStyle='#030102';c.fillRect(x-9,430,18,210);disc(c,x,426,9,'#030102')}
  for(let i=0;i<9;i++){const x=sfrac(sr(i,6)+t*(.04+.02*(i%3)))*540-90;halo(c,x,500+sr(i,7)*110,70,'200,120,140',.11)}
}
scene('dracula',draculaScene,3.9);

/* ================= Moby: the white whale takes the boat's measure ================= */
const seaY=(x,t,base,amp,len,sp,ph)=>base+Math.sin(x/len+t*sp+ph)*amp+Math.sin(x/(len*.43)-t*sp*1.4+ph*2)*amp*.45;
function seaLayer(c,t,base,amp,len,sp,ph,top,bottom,foam){
  c.fillStyle=vgrad(c,base-amp,base+120,top,bottom);c.beginPath();c.moveTo(-60,680);
  for(let x=-60;x<=420;x+=6)c.lineTo(x,seaY(x,t,base,amp,len,sp,ph));c.lineTo(420,680);c.fill();
  c.strokeStyle=foam;c.lineWidth=1.6;c.beginPath();for(let x=-60;x<=420;x+=6){const y=seaY(x,t,base,amp,len,sp,ph);x===-60?c.moveTo(x,y):c.lineTo(x,y)}c.stroke();
  for(let i=0;i<26;i++){const x=sfrac(sr(i,base)+t*.03*sp)*480-60,y=seaY(x,t,base,amp,len,sp,ph)+4+sr(i,3)*26;line(c,foam,1,x,y,x+6+sr(i,5)*12,y+Math.sin(x/len)*2)}
}
function splash(c,t,at,x,y,n,power,seed){
  const k=t-at;if(k<0||k>1.5)return;
  for(let i=0;i<n;i++){const vx=(sr(i,seed)-.5)*260*power,vy=-(90+sr(i,seed+1)*330)*power,px=x+vx*k,py=y+vy*k+430*k*k;if(py>y+30)continue;
    c.strokeStyle=`rgba(226,242,248,${.9*(1-k/1.5)})`;c.lineWidth=1+sr(i,seed+2)*2.4;c.lineCap='round';c.beginPath();c.moveTo(px,py);c.lineTo(px-vx*.025,py-(vy+860*k)*.025);c.stroke()}
  halo(c,x,y-10,70*power*(.5+k),'226,242,248',.45*(1-k/1.5));
}
/* a sperm whale: blunt head, facing left, centred on 0,0; bend flexes the tail */
function spermWhale(c,bend,jaw){
  const tx=150,ty=bend*46;
  c.fillStyle=vgrad(c,-58,52,'#f7f6ee','#d9ded8','#8fa6ab');
  c.beginPath();c.moveTo(-132,-36);c.bezierCurveTo(-116,-56,-40,-58,10,-50);c.bezierCurveTo(68,-42,108,-20+ty*.3,tx,-7+ty);
  c.lineTo(tx,7+ty);c.bezierCurveTo(108,20+ty*.4,60,44,4,46);c.bezierCurveTo(-30,47,-60,40,-78,32);c.lineTo(-126,22);c.bezierCurveTo(-142,16,-146,-20,-132,-36);c.fill();
  c.save();c.translate(tx-4,ty);c.rotate(bend*.55);c.beginPath();c.moveTo(0,-6);c.bezierCurveTo(18,-10,34,-36,58,-42);c.bezierCurveTo(48,-22,44,-8,36,0);c.bezierCurveTo(44,8,48,22,58,42);c.bezierCurveTo(34,36,18,10,0,6);c.fill();c.restore();
  c.save();c.translate(-70,30);c.rotate(-jaw*.28);c.fillStyle='#b9c6c4';c.beginPath();c.moveTo(10,0);c.lineTo(-62,-5);c.quadraticCurveTo(-60,5,-40,8);c.lineTo(6,14);c.fill();
  for(let i=0;i<8;i++)poly(c,'#fffdf2',[[-58+i*7,-3.5+i*.3],[-55.5+i*7,-9+i*.3],[-53+i*7,-3.3+i*.3]]);c.restore();
  line(c,'rgba(60,84,92,.8)',1.4,-132,20,-68,30);
  c.fillStyle='#a8b9bb';c.beginPath();c.moveTo(-34,22);c.quadraticCurveTo(-10,30,4,62+bend*8);c.quadraticCurveTo(-24,58,-48,30);c.fill();
  c.strokeStyle='rgba(70,95,102,.33)';c.lineWidth=.8;for(let i=0;i<22;i++){const x=-118+sr(i,3)*190,y=-34+sr(i,4)*54;c.beginPath();c.moveTo(x,y);c.quadraticCurveTo(x+9,y-3+sr(i,5)*6,x+14+sr(i,6)*16,y+sr(i,7)*5);c.stroke()}
  disc(c,-64,8,5.4,'#e9ece4');disc(c,-64.5,8,3.4,'#14232b');disc(c,-66,6.6,1.1,'#fff');
  c.strokeStyle='#3f5a64';c.lineWidth=1.3;c.beginPath();c.arc(-64,8,8.5,Math.PI*1.1,Math.PI*1.95);c.stroke();
  for(const x of[18,44])line(c,'rgba(90,105,110,.8)',2,x,-44+x*.1,x+13,-64+x*.1);    /* old harpoons */
}
function whaleboat(c,t,x,y,tilt){
  c.save();c.translate(x,y);c.rotate(tilt);
  const K='#05080d',stroke=Math.sin(t*4.4);
  /* four oarsmen pulling together: bent backs, sailor caps, sweeping oars */
  for(let i=0;i<4;i++){const rx=-28+i*20,lean=Math.sin(t*4.4-i*.07)*.5,sx=rx+Math.sin(lean)*17,sy=-4-Math.cos(lean)*17;
    c.fillStyle=K;c.beginPath();c.moveTo(rx-5,-3);c.bezierCurveTo(rx-8+lean*4,-11,sx-9,sy-1,sx-3,sy-4);c.bezierCurveTo(sx+5,sy-4,sx+6,sy+4,rx+5,-3);c.fill();
    const hx=sx+Math.sin(lean)*4+1,hy=sy-8;disc(c,hx,hy,4.3,K);
    c.beginPath();c.moveTo(hx-5,hy-2);c.quadraticCurveTo(hx-1,hy-9,hx+5,hy-4);c.lineTo(hx+7,hy-1.5);c.fill();
    const ox=rx+8+Math.sin(t*4.4)*13,oy=21-Math.max(0,Math.cos(t*4.4))*13,px=rx+10+Math.sin(t*4.4)*9;
    limb(c,K,[sx+1,sy],[(sx+px)/2,sy+9],[px,sy+4.5],5,3.6,2.6);
    line(c,'#141b26',1.9,px-4,sy+1,ox+18,oy);hand(c,K,px-1.5,sy+3,.75,.55,'grip');c.fillStyle='#141b26';c.beginPath();c.ellipse(ox+21,oy+3,8,2.4,.75,0,TAU);c.fill();
    line(c,'rgba(216,162,74,.55)',.8,sx+4,sy-2,rx+6,-7);
    if(Math.cos(t*4.4)<-.5)for(let d=0;d<5;d++)disc(c,ox+20+sr(d,i)*14-7,oy+2-sr(d,i+9)*7,.9,'rgba(215,236,245,.8)')}
  c.fillStyle=K;c.beginPath();c.moveTo(-64,-9);c.quadraticCurveTo(0,6,62,-11);c.quadraticCurveTo(52,16,28,17);c.lineTo(-36,17);c.quadraticCurveTo(-56,13,-64,-9);c.fill();
  line(c,'#d8a24a',1.4,-62,-7,60,-9);line(c,'rgba(216,162,74,.45)',.8,-52,2,52,0);line(c,'rgba(216,162,74,.3)',.8,-44,9,44,8);
  /* the harpooner in the bow */
  const rise=sease((t-2.2)/.8),thrown=t>3.55,back=sease((t-3)/.5);
  c.save();c.scale(-1,1); /* he stands in the right-hand end, facing the whale */
  limb(c,K,[-55,-22-rise*5],[-49,-13],[-52,-4],9,7,5);limb(c,K,[-54,-22-rise*5],[-42,-15],[-43,-4],9,7,5);
  const sx=-55+(thrown?-6:back*4),sy=-40-rise*6;limb(c,K,[-54,-21-rise*5],[(sx-54)/2-1,(sy-21)/2-2],[sx,sy],10,10,11);disc(c,sx-2,sy-10,5,K);
  const hx=thrown?sx-19:sx+3+back*10,hy=sy-7-(thrown?0:back*4),elb=thrown?[sx-10,sy-5]:[sx+8+back*3,sy+2-back*3];
  limb(c,K,[sx+1,sy],elb,[hx,hy],6.4,4.6,3.2);hand(c,K,hx,hy,Math.atan2(hy-elb[1],hx-elb[0]),.75,thrown?'open':'grip');
  limb(c,K,[sx-2,sy+1],thrown?[sx+9,sy+3]:[sx-9,sy+5],thrown?[sx+15,sy+9]:[sx-14,sy-1],6,4.2,3);
  if(!thrown){line(c,'#c9ced2',1.8,hx+22,hy-6,hx-34,hy+8);poly(c,'#e8edf0',[[hx-44,hy+11],[hx-33,hy+4],[hx-31,hy+11]])}
  c.restore();
  c.restore();
}
function mobyScene(c,t){
  let lit=0;for(const f of[.45,2.5]){const k=t-f;if(k>0&&k<.5)lit=Math.max(lit,(k<.07?1:k<.13?.2:.6)*(1-k/.5))}
  c.fillStyle=vgrad(c,0,440,'#050c18','#102b45','#2c5268');c.fillRect(-60,-20,480,680);
  if(lit){c.fillStyle=`rgba(200,230,245,${lit*.45})`;c.fillRect(-60,-20,480,680)}
  for(let i=0;i<16;i++){const x=sfrac(sr(i,1)+t*.025*(1+i%3))*580-110,y=20+sr(i,2)*190;halo(c,x,y,60+sr(i,3)*50,lit>.3?'150,180,200':'4,12,24',.5)}
  jag(c,t,.45,286,-10,370,31);jag(c,t,2.5,86,-10,372,37);
  seaLayer(c,t,372,9,46,1.3,0,'#1f4a63','#0c2538','rgba(196,226,238,.45)');
  seaLayer(c,t,402,12,58,1.6,2,'#1a425c','#0a2034','rgba(206,232,242,.55)');
  /* the whale: a hump goes by, then the breach, then she lies alongside */
  if(t<1.5){const x=390-t*230;c.save();c.beginPath();c.rect(-60,0,480,405);c.clip();c.translate(x+40,462-Math.sin(t/1.5*Math.PI)*30);c.rotate(.04);c.scale(.8,.8);spermWhale(c,Math.sin(t*3)*.2,0);c.restore();splash(c,t,.5,x-40,402,26,.45,51)}
  const k=(t-1.25)/2.05;
  if(k>0&&k<1){const x=272-k*190,y=520-Math.sin(k*Math.PI)*330,rot=.95-k*1.85;
    c.save();c.translate(x,y);c.rotate(rot);c.scale(1.02,1.02);spermWhale(c,Math.sin(t*5)*.45,sease(k*2.4));c.restore();
    for(let i=0;i<26;i++){const s=sfrac(t*1.7+sr(i,61));disc(c,x+(sr(i,62)-.5)*170,y+40+s*120,1+sr(i,63)*2.4,`rgba(224,240,248,${.85*(1-s)})`)}}
  splash(c,t,1.4,262,404,90,1.05,71);splash(c,t,3.15,92,406,120,1.25,81);
  if(t>3.5){const up=sback((t-3.5)/.9),y=520-up*112+Math.sin(t*2.2)*5;
    c.save();c.translate(222,y);c.rotate(Math.sin(t*1.7)*.04+.03);c.scale(.86,.86);spermWhale(c,Math.sin(t*2.6)*.35,.25+.2*Math.sin(t*2));c.restore();
    const s=t-4.3;if(s>0){const bx=146,by=y-36;
      for(let i=0;i<70;i++){const q=sfrac(s*1.1+sr(i,91));if(q>s*1.6)continue;const vx=(sr(i,92)-.62)*96,vy=-(180+sr(i,93)*120);disc(c,bx+vx*q,by+vy*q+250*q*q,1+sr(i,94)*2.6*(1-q),`rgba(232,246,252,${.9*(1-q)})`)}
      halo(c,bx-14,by-74,46,'232,246,252',.3*sclamp(s*2))}}
  seaLayer(c,t,438,15,52,2,4,'#163a55','#081a2c','rgba(220,240,248,.65)');
  const bx=120+Math.sin(t*.8)*5+sclamp(t/3)*10,by=seaY(bx,t,462,12,66,2.1,1)-10;
  whaleboat(c,t,bx+6,by,Math.atan2(seaY(bx+30,t,462,12,66,2.1,1)-seaY(bx-30,t,462,12,66,2.1,1),60)*.9);
  if(t>3.55){const u=sclamp((t-3.55)/.5),x0=bx+60,y0=by-56,x1=226,y1=404,hx=x0+(x1-x0)*u,hy=y0+(y1-y0)*u-Math.sin(u*Math.PI)*42;
    line(c,'#e8edf0',2,hx,hy,hx-(x1-x0)*.16,hy-(y1-y0)*.16+Math.cos(u*Math.PI)*10);
    c.strokeStyle='rgba(225,200,150,.85)';c.lineWidth=1.1;c.beginPath();c.moveTo(x0-14,by-20);c.quadraticCurveTo((x0+hx)/2,Math.max(y0,hy)+30*(1-u)+6,hx,hy);c.stroke()}
  seaLayer(c,t,490,17,70,2.3,1.2,'#0f2c44','#040d18','rgba(226,244,250,.55)');
  c.lineWidth=1;for(let i=0;i<110;i++){const y=sfrac(sr(i,41)+t*(1.3+sr(i,42)*.5))*700-30,x=sr(i,43)*520-100+y*.2;line(c,`rgba(180,215,232,${.16+.2*sr(i,44)})`,1,x,y,x+4,y+17)}
}
scene('moby',mobyScene,4.6);

/* ================= Austen: the last dance at the assembly rooms ================= */
function candleFlame(c,x,y,t,i,s=1){
  const f=1+.16*Math.sin(t*11+i*3)+.08*Math.sin(t*23+i);halo(c,x,y-5*s,24*s,'255,200,110',.45*f);
  c.fillStyle='#ffb648';c.beginPath();c.moveTo(x-2.6*s,y-3*s);c.quadraticCurveTo(x-1*s,y-8*s,x+Math.sin(t*9+i)*1.2,y-12*s*f);c.quadraticCurveTo(x+3.4*s,y-7*s,x+2.6*s,y-3*s);c.quadraticCurveTo(x,y+1*s,x-2.6*s,y-3*s);c.fill();disc(c,x,y-3*s,1.4*s,'#fff3c4');
}
/* a waltzing pair seen from the side; turn goes round and round, so they swap places and foreshorten */
function couple(c,x,y,s,t,phase,gown,coat){
  const a=t*2.5+phase,side=Math.cos(a),bob=Math.abs(Math.sin(a*1.5))*3,flare=1+.2*Math.abs(Math.sin(a));
  c.save();c.translate(x,y);c.scale(s,s);
  c.fillStyle='rgba(60,40,20,.2)';c.beginPath();c.ellipse(0,1,46,6,0,0,TAU);c.fill();
  c.translate(0,-bob);
  const gx=side*15,mx=-side*15,dir=gx>mx?1:-1;
  const man=()=>{const step=Math.sin(a*3)*6,swing=Math.sin(a*2)*5,shape=(col,d)=>{c.fillStyle=col;c.fill(new Path2D(d))};
    /* tapered breeches, stockings and buckled shoes */
    for(const[side,foot]of[[-1,mx-5+step],[1,mx+6-step]]){c.fillStyle='#2a2130';bone(c,mx+side*3,-52,(mx+side*3+foot)/2,-27,9,6);c.fillStyle='#efe6d4';bone(c,(mx+side*3+foot)/2,-27,foot,-4,5.5,3.2);
      shape('#1b1620',`M${foot-3},-5Q${foot+dir*3},-7 ${foot+dir*8},-1L${foot+dir*7},1L${foot-3},1Z`);c.fillStyle='#d8b566';c.fillRect(foot+dir*2-1,-4,2.4,2)}
    /* tailcoat: broad shoulders, nipped waist, tails swinging behind */
    shape(coat,`M${mx-dir*3},-90C${mx-dir*12},-87 ${mx-dir*10},-78 ${mx-dir*7},-64C${mx-dir*9},-48 ${mx-dir*14-swing},-34 ${mx-dir*13-swing},-24C${mx-dir*6},-32 ${mx-dir*3},-44 ${mx},-52L${mx+dir*7},-56C${mx+dir*6},-68 ${mx+dir*11},-78 ${mx+dir*9},-87C${mx+dir*6},-91 ${mx},-92 ${mx-dir*3},-90Z`);
    shape('#f7f1e2',`M${mx+dir*1},-90L${mx+dir*7},-88L${mx+dir*6},-58L${mx+dir*2},-70Z`);line(c,'rgba(255,255,255,.22)',.9,mx+dir*1,-90,mx+dir*5,-60);
    for(let i=0;i<3;i++)disc(c,mx+dir*4.5,-72+i*5,.9,'#d8b566');
    shape('#fbf7ec',`M${mx-1},-93L${mx+dir*6},-92L${mx+dir*3},-84Z`);
    disc(c,mx+dir,-99,7.6,'#eccdae');
    shape('#4a3524',`M${mx+dir*8},-103C${mx+dir*6},-111 ${mx-dir*8},-112 ${mx-dir*8},-100C${mx-dir*9},-95 ${mx-dir*6},-92 ${mx-dir*4},-93C${mx-dir*3},-99 ${mx-dir*2},-103 ${mx+dir*8},-103Z`)};
  const lady=()=>{const swish=Math.sin(a*2)*9*flare;
    c.fillStyle=gown;c.beginPath();c.moveTo(gx-6,-68);c.bezierCurveTo(gx-13,-48,gx-27*flare+swish*.4,-20,gx-30*flare+swish,0);
    for(let i=0;i<6;i++){const u=(i+1)/6;c.quadraticCurveTo(gx+swish+(-30+60*(u-1/12))*flare,6+Math.sin(a*3+i)*2,gx+swish+(-30+60*u)*flare,Math.sin(a*2+i)*2)}
    c.bezierCurveTo(gx+27*flare+swish*.4,-20,gx+13,-48,gx+6,-68);c.fill();
    for(let i=-2;i<=2;i++){c.strokeStyle='rgba(255,255,255,.35)';c.lineWidth=1.2;c.beginPath();c.moveTo(gx+i*2,-66);c.quadraticCurveTo(gx+i*9*flare,-36,gx+i*12*flare+swish,-2);c.stroke()}
    poly(c,gown,[[gx-7,-86],[gx+7,-86],[gx+6,-66],[gx-6,-66]]);line(c,'#fff5da',2.4,gx-6,-68,gx+6,-68);
    disc(c,gx-7.5,-83,4.6,gown);disc(c,gx+7.5,-83,4.6,gown);line(c,'rgba(255,255,255,.5)',.8,gx-10,-85,gx-6,-86);line(c,'rgba(255,255,255,.5)',.8,gx+6,-86,gx+10,-85);
    c.fillStyle='#eccdae';bone(c,gx,-86,gx,-92,4,4);disc(c,gx,-98,7.4,'#eccdae');
    disc(c,gx+dir*3,-103,7,'#7a4a28');disc(c,gx+dir*8,-101,4.4,'#7a4a28');line(c,gown,2,gx-4,-106,gx+7,-105)};
  if(Math.sin(a)>0){lady();man()}else{man();lady()}
  /* clasped hands raised, his other hand at her waist, hers resting on his shoulder */
  const cx=(mx+gx)/2,white='#f4ead8';
  limb(c,coat,[mx+dir*6,-84],[cx-dir*4,-83],[cx-dir*1.2,-95],7,5,3.4);
  limb(c,'#eccdae',[gx-dir*6,-83],[cx+dir*3.5,-84],[cx+dir*1.2,-95],4.4,3.2,2.4);
  hand(c,'#eccdae',cx+dir*1.2,-95,Math.atan2(-3,-dir),.6,'grip',dir);hand(c,white,cx-dir*1.2,-95,Math.atan2(-3,dir),.64,'grip',-dir);
  limb(c,coat,[mx+dir*3,-82],[cx,-70],[gx-dir*5,-71],6.4,4.4,3);hand(c,white,gx-dir*5,-71,dir>0?0:Math.PI,.62,'rest',dir);
  c.restore();
}
function ballroom(c,t){
  c.fillStyle=vgrad(c,0,430,'#dfe6d8','#f1ead6','#f7eedb');c.fillRect(-60,-20,480,680);
  /* tall windows: evening outside, curtains */
  for(const x of[66,180,294]){
    c.save();c.beginPath();c.moveTo(x-38,372);c.lineTo(x-38,186);c.arc(x,186,38,Math.PI,0);c.lineTo(x+38,372);c.closePath();
    c.fillStyle=vgrad(c,148,372,'#35456e','#8f7aa0','#eeb592');c.fill();c.clip();
    for(let i=0;i<14;i++){const sx=x-36+sr(i,x)*72,sy=160+sr(i,x+1)*90;disc(c,sx,sy,.9,`rgba(255,250,230,${.4+.5*Math.abs(Math.sin(t*2+i))})`)}
    if(x===180){disc(c,x+12,192,13,'#fdf3d4');halo(c,x+12,192,40,'253,243,212',.5)}
    for(let i=0;i<5;i++){disc(c,x-38+i*19,372-sr(i,x+2)*34,18+sr(i,x+3)*9,'#3d5a48')}
    line(c,'#f7f1e0',2.4,x,148,x,372);for(const y of[186,232,278,324])line(c,'#f7f1e0',2.4,x-38,y,x+38,y);c.restore();
    c.strokeStyle='#b89858';c.lineWidth=3;c.beginPath();c.moveTo(x-39,372);c.lineTo(x-39,186);c.arc(x,186,39,Math.PI,0);c.lineTo(x+39,372);c.stroke();
    for(const d of[-1,1]){const sway=Math.sin(t*1.3+x+d)*3;c.fillStyle='#94495c';c.beginPath();c.moveTo(x+d*46,140);c.lineTo(x+d*26,142);c.bezierCurveTo(x+d*22,210,x+d*44,246,x+d*38+sway,266);c.bezierCurveTo(x+d*26,310,x+d*28+sway,350,x+d*30+sway,374);c.lineTo(x+d*48,374);c.fill();
      line(c,'#d7b56a',3,x+d*35+sway*.5,264,x+d*48,262)}
    c.fillStyle='#7e3a4d';for(let i=0;i<5;i++){c.beginPath();c.arc(x-36+i*18,139,11,0,Math.PI);c.fill()}
  }
  c.fillStyle='#e6dcc0';c.fillRect(-60,372,480,14);
  /* polished floor with reflections */
  c.fillStyle=vgrad(c,386,600,'#c59a66','#8d6540','#6b4a30');c.fillRect(-60,386,480,260);
  for(let i=-9;i<=9;i++)line(c,'rgba(70,42,20,.3)',1,180+i*22,386,180+i*88,650);
  for(let j=0;j<8;j++){const y=386+j*j*4.4+6;line(c,'rgba(70,42,20,.2)',1,-60,y,420,y)}
  for(const x of[66,180,294])halo(c,x,420,74,'255,226,180',.3);
  /* chandelier, swinging */
  c.save();c.translate(180,-6);c.rotate(Math.sin(t*1.5)*.035);
  line(c,'#9c7c3c',2,0,0,0,66);
  for(const[y,w,n]of[[78,44,5],[112,86,8]]){c.strokeStyle='#b89040';c.lineWidth=2.4;c.beginPath();c.ellipse(0,y,w,9,0,0,TAU);c.stroke();
    for(let i=0;i<n;i++){const a=i/n*TAU+t*.12,x=Math.cos(a)*w,yy=y+Math.sin(a)*9;line(c,'#fbf5e2',3.4,x,yy,x,yy-12);candleFlame(c,x,yy-12,t,i+y,.8);
      const d=10+Math.sin(t*3+i)*1.5;line(c,'rgba(150,170,190,.8)',.8,x,yy,x,yy+d);poly(c,`rgba(225,240,250,${.7+.3*Math.sin(t*6+i*2)})`,[[x,yy+d],[x+3,yy+d+5],[x,yy+d+10],[x-3,yy+d+5]])}
    for(let i=-3;i<=3;i++)line(c,'#b89040',1,0,y-30,i*w/3.3,y+4)}
  disc(c,0,124,7,'#c9a454');c.restore();
  const enter=sout(t/1.4);
  couple(c,94-(1-enter)*90+Math.sin(t*.9)*10,440,.82,t,2.1,'#b8cbb0','#3d4a5c');
  couple(c,268+(1-enter)*90+Math.sin(t*.9+2)*10,436,.8,t,4.4,'#e8d39a','#54412f');
  couple(c,180+Math.sin(t*1.1)*42,508,1.28,t,0,'#d98b9b','#24304a');
  for(let i=0;i<34;i++){const k=sfrac(sr(i,1)+t*(.11+.05*sr(i,2))),x=sr(i,3)*400-20+Math.sin(t*2+i)*14,y=-20+k*560;
    c.save();c.translate(x,y);c.rotate(t*2+i);c.scale(1,.35+.55*Math.abs(Math.sin(t*3+i)));c.fillStyle=i%3?'#cf7488':'#f0bfc8';c.beginPath();c.moveTo(-5,0);c.quadraticCurveTo(0,-5.5,5,0);c.quadraticCurveTo(0,5.5,-5,0);c.fill();c.restore()}
}
scene('austen',ballroom,3);

/* ================= Hemingway: the old man and the marlin ================= */
function marlin(c,bend,t){
  /* facing left, about 190 long; bend curls the body */
  const spine=u=>[-92+u*170,Math.sin(u*Math.PI)*bend*-20+u*u*bend*16],th=u=>u<.3?3+u/.3*25:28*Math.pow(1-(u-.3)/.7,1.15)+3.5;
  const top=[],bot=[];for(let i=0;i<=20;i++){const u=i/20,[x,y]=spine(u);top.push([x,y-th(u)*.8]);bot.push([x,y+th(u)*.75])}
  line(c,'#1c3d52',3.6,spine(0)[0]-58,spine(0)[1]-2,spine(.04)[0],spine(0)[1]);
  poly(c,'#14384f',[spine(.22).map((v,i)=>i?v-20:v),[spine(.28)[0],spine(.28)[1]-56],[spine(.5)[0],spine(.5)[1]-30],[spine(.68)[0],spine(.68)[1]-14]]);
  for(let i=0;i<5;i++)line(c,'rgba(150,200,215,.6)',.8,spine(.25+i*.08)[0],spine(.25+i*.08)[1]-22,spine(.28+i*.05)[0],spine(.28)[1]-50+i*7);
  const g=c.createLinearGradient(0,-28,0,26);g.addColorStop(0,'#123a57');g.addColorStop(.42,'#2f7490');g.addColorStop(.56,'#cfe3e0');g.addColorStop(1,'#f4f1e4');
  poly(c,g,[...top,...bot.reverse()]);
  for(let i=0;i<9;i++){const u=.28+i*.065,[x,y]=spine(u);line(c,'rgba(120,190,215,.75)',2,x,y-th(u)*.55,x+4,y+th(u)*.1)}
  const[ex,ey]=spine(.99),a=bend*.5+Math.sin(t*14)*.16;c.save();c.translate(ex,ey);c.rotate(a);c.fillStyle='#14384f';c.beginPath();c.moveTo(-3,-4);c.quadraticCurveTo(14,-10,28,-40);c.quadraticCurveTo(22,-10,14,0);c.quadraticCurveTo(22,10,28,40);c.quadraticCurveTo(14,10,-3,4);c.fill();c.restore();
  const[px,py]=spine(.34);poly(c,'#1c4a63',[[px,py+8],[px+36,py+40+bend*6],[px+14,py+12]]);
  disc(c,spine(.14)[0],spine(.14)[1]-4,5,'#f6e7b0');disc(c,spine(.14)[0]-1,spine(.14)[1]-4,2.8,'#0d1b24');line(c,'#0d2533',1,spine(.02)[0],spine(.02)[1]+3,spine(.14)[0],spine(.14)[1]+7);
}
function hemingwayScene(c,t){
  const HZ=350;
  c.fillStyle=vgrad(c,0,HZ,'#f3dfae','#f1b869','#e8814a');c.fillRect(-60,-20,480,HZ+20);
  const sx=118,sy=292+t*7;c.save();c.translate(sx,sy);c.rotate(t*.08);for(let i=0;i<22;i++){c.rotate(TAU/22);poly(c,`rgba(255,236,180,${i%2?.14:.26})`,[[62,-7],[330,0],[62,7]])}c.restore();
  halo(c,sx,sy,150,'255,230,150',.7);disc(c,sx,sy,56,'#f9d27a');disc(c,sx,sy,47,'#f2a14e');
  for(const[y,len,v,o]of[[86,160,9,40],[138,110,14,260],[196,190,6,150],[252,120,11,380]]){const x=sfrac((o+t*v)/620)*620-180;c.fillStyle='rgba(176,88,66,.42)';c.beginPath();c.moveTo(x,y);c.quadraticCurveTo(x+len*.5,y-13,x+len,y);c.quadraticCurveTo(x+len*.5,y+5,x,y);c.fill()}
  for(let i=0;i<6;i++){const x=sfrac(sr(i,2)+t*(.05+.02*sr(i,3)))*460-50,y=80+sr(i,4)*140+Math.sin(t*2+i)*6,f=Math.sin(t*9+i*2)*5,w=9+sr(i,5)*5;c.strokeStyle='#4c2c22';c.lineWidth=1.8;c.beginPath();c.moveTo(x-w,y-f);c.quadraticCurveTo(x-w/2,y-6,x,y);c.quadraticCurveTo(x+w/2,y-6,x+w,y-f);c.stroke()}
  poly(c,'#9a5a55',[[-60,HZ],[-10,336],[30,342],[52,330],[84,HZ]]);
  c.fillStyle=vgrad(c,HZ,640,'#d9895a','#3f7d86','#14414f');c.fillRect(-60,HZ,480,300);
  for(let y=HZ+3;y<600;y+=5){const d=(y-HZ)/250,w=(14+70*d)*(.5+.5*Math.sin(y*.8-t*6));c.fillStyle=`rgba(255,226,150,${.85*(1-d*.8)})`;c.fillRect(sx-w/2+Math.sin(y*.23+t*3)*(3+d*18),y,w,1.8);
    const x=sfrac(sr(y|0,4)+t*(.03+d*.08))*460-50;c.fillStyle=`rgba(250,238,210,${.35*(1-d*.5)})`;c.fillRect(x,y,6+d*30,1.2+d)}
  seaLayer(c,t,396,4,34,1.8,1,'rgba(72,135,140,.75)','rgba(30,84,96,.75)','rgba(250,236,205,.55)');
  /* two leaps: the first far and clean, the second near, shaking the hook */
  const leap=(from,dur,x0,x1,h,s,dir)=>{const k=(t-from)/dur;if(k<0||k>1)return null;const x=x0+(x1-x0)*k,y=470-Math.sin(k*Math.PI)*h,rot=(k-.5)*1.7+Math.sin(k*14)*.12;
    c.save();c.translate(x,y);c.scale(dir,1);c.rotate(rot*1);c.scale(s,s);marlin(c,Math.sin(k*11)*.85,t);c.restore();
    for(let i=0;i<22;i++){const q=sfrac(t*1.9+sr(i,71));disc(c,x+(sr(i,72)-.5)*130*s,y+24*s+q*90,.9+sr(i,73)*2.2,`rgba(255,248,225,${.9*(1-q)*sclamp(1.4-k)})`)}
    return{x:x+dir*-92*s*Math.cos(rot),y:y-Math.sin(rot)*92*s}};
  const a=leap(.5,2,276,158,270,.74,1),b=leap(3.1,2.3,246,190,318,.96,1);
  splash(c,t,.55,310,470,60,.75,101);splash(c,t,2.45,170,470,70,.85,111);splash(c,t,3.15,312,478,90,1,121);splash(c,t,5.35,190,478,130,1.2,131);
  seaLayer(c,t,462,8,44,2.2,3,'#2c6a75','#123b4a','rgba(250,236,205,.6)');
  /* the skiff */
  const bx=112+Math.sin(t*.9)*4,by=seaY(bx,t,488,8,48,2.2,3)-6,tilt=Math.atan2(seaY(bx+34,t,488,8,48,2.2,3)-seaY(bx-34,t,488,8,48,2.2,3),68)*.8;
  c.save();c.translate(bx,by);c.rotate(tilt);
  const K='#2a150f',pull=.5+.5*Math.sin(t*3.3);c.fillStyle=c.strokeStyle=K;
  line(c,K,2.6,-34,4,-22,-96);c.fillStyle='rgba(246,232,200,.95)';c.beginPath();c.moveTo(-23,-92);c.quadraticCurveTo(-62+Math.sin(t*2)*3,-60,-58,-28);c.lineTo(-30,-30);c.fill();line(c,'#8a5a3a',1,-23,-92,-30,-30);
  /* the old man: braced legs, bent back, rolled shirt, frayed straw hat */
  const lean=pull*11,shx=8-lean,shy=-34+pull*2,hx=11-pull*13,hy=-48+pull*3,sh=(col,d)=>{c.fillStyle=col;c.fill(new Path2D(d))};
  c.fillStyle='#4a2a1e';bone(c,4,-4,22,-13,11,8);bone(c,22,-13,34,4,8,6);sh(K,'M32,2L41,5L40,8L31,7Z');
  sh('#6e3a2a',`M${-5},-2C${-9},-18 ${shx-13},${shy-3} ${shx-2},${shy-8}C${shx+9},${shy-10} ${shx+11},${shy+4} ${shx+6},${shy+11}C${13},-12 ${13},-7 ${12},-2Z`);
  line(c,'rgba(255,214,150,.75)',1.1,shx+7,shy+1,12,-5);
  c.fillStyle='#8a4a30';bone(c,hx-1,hy+5,shx+2,shy-4,6,7);disc(c,hx,hy,6.4,'#8a4a30');
  sh('#e9e0cf',`M${hx-2},${hy+2}Q${hx+2},${hy+11} ${hx+8},${hy+3}Q${hx+4},${hy+4} ${hx-2},${hy+2}Z`);
  c.beginPath();c.ellipse(hx,hy-4,13,3.2,-.18-pull*.15,0,TAU);c.fillStyle='#e8cd8a';c.fill();
  sh('#d9b974',`M${hx-6},${hy-5}C${hx-6},${hy-14} ${hx+6},${hy-14} ${hx+6},${hy-6}Z`);line(c,'#8a5a3a',1.6,hx-6,hy-6,hx+6,hy-7);
  const grip=[30-pull*12,-26-pull*6],el=[(shx+2+grip[0])/2-2,(shy+grip[1])/2+9];
  limb(c,'#8a4a30',[shx+2,shy],el,grip,7.4,5.2,3.8);limb(c,'#6e3a2a',[shx+1,shy-.5],[(shx+2+el[0])/2,(shy+el[1])/2+.6],[el[0]-(el[0]-shx)*.18,el[1]-(el[1]-shy)*.18],8.2,7,5.8);
  const tip=[72-pull*10,-70+pull*20];c.strokeStyle='#5a3318';c.lineWidth=2.8;c.beginPath();c.moveTo(grip[0]-8,grip[1]+8);c.quadraticCurveTo(grip[0]+30,grip[1]-44-pull*8,tip[0],tip[1]);c.stroke();hand(c,'#8a4a30',grip[0]-1.5,grip[1]+1.5,-.75,.82,'grip');
  c.fillStyle=K;c.beginPath();c.moveTo(-60,-8);c.quadraticCurveTo(0,4,60,-12);c.quadraticCurveTo(48,16,26,18);c.lineTo(-36,18);c.quadraticCurveTo(-54,12,-60,-8);c.fill();line(c,'#e8cd8a',2,-58,-6,58,-10);line(c,'rgba(232,205,138,.6)',1,-52,4,50,0);
  c.restore();
  const to=b||a,rx=bx+tip[0]*Math.cos(tilt)-tip[1]*Math.sin(tilt),ry=by+tip[0]*Math.sin(tilt)+tip[1]*Math.cos(tilt);
  c.strokeStyle='rgba(60,30,20,.85)';c.lineWidth=.9;c.beginPath();c.moveTo(rx,ry);
  if(to)c.quadraticCurveTo((rx+to.x)/2,(ry+to.y)/2+14*(1-pull),to.x,to.y);else c.quadraticCurveTo(rx+46,ry+30,240+Math.sin(t*2)*10,470);c.stroke();
  seaLayer(c,t,528,11,58,2.6,5,'#1c5260','#0b2a36','rgba(250,236,205,.45)');
}
scene('hemingway',hemingwayScene,4.2);

/* ================= Casino night: the wheel, the deal, the drink ================= */
function playingCard(c,x,y,rot,face,label,suit){
  c.save();c.translate(x,y);c.rotate(rot);c.scale(Math.max(.03,Math.abs(face)),1);
  const r=()=>{c.beginPath();c.roundRect(-27,-40,54,80,6)};
  c.fillStyle='rgba(0,0,0,.45)';c.save();c.translate(3,6);r();c.fill();c.restore();
  if(face>0){c.fillStyle=vgrad(c,-40,40,'#ffffff','#f1e9d8');r();c.fill();const red=suit==='♥'||suit==='♦';c.fillStyle=red?'#b3202f':'#121215';c.textAlign='center';
    c.font='700 15px Georgia';c.fillText(label,-17,-23);c.font='12px Georgia';c.fillText(suit,-17,-11);c.font='34px Georgia';c.fillText(suit,4,18);c.strokeStyle='#c9a04c';c.lineWidth=1;c.beginPath();c.roundRect(-23,-36,46,72,4);c.stroke()}
  else{c.fillStyle='#6e1220';r();c.fill();c.strokeStyle='#d6b15c';c.lineWidth=1.6;c.beginPath();c.roundRect(-22,-35,44,70,4);c.stroke();c.save();c.beginPath();c.rect(-20,-33,40,66);c.clip();for(let i=-80;i<80;i+=9){line(c,'rgba(214,177,92,.55)',.8,i,-36,i+50,36);line(c,'rgba(214,177,92,.55)',.8,i+50,-36,i,36)}c.restore()}
  c.restore();
}
function chip(c,x,y,col,tilt=1){
  c.fillStyle='rgba(0,0,0,.4)';c.beginPath();c.ellipse(x,y+5,17,6,0,0,TAU);c.fill();
  c.fillStyle=col;c.beginPath();c.ellipse(x,y+3,17,17*.42*tilt,0,0,TAU);c.fill();c.fillRect(x-17,y,34,3);
  c.beginPath();c.ellipse(x,y,17,17*.42*tilt,0,0,TAU);c.fill();
  c.strokeStyle='#f7f3e8';c.lineWidth=3;c.setLineDash([6,8]);c.beginPath();c.ellipse(x,y,14,14*.42*tilt,0,0,TAU);c.stroke();c.setLineDash([]);
  c.lineWidth=.8;c.beginPath();c.ellipse(x,y,8,8*.42*tilt,0,0,TAU);c.stroke();
}
function roulette(c,t,x,y,R){
  const nums=[0,32,15,19,4,21,2,25,17,34,6,27,13,36,11,30,8,23,10,5,24,16,33,1,20,14,31,9,22,18,29,7,28,12,35,3,26];
  const spin=t*2.1-t*t*.11,sq=.52,seg=TAU/37;
  const ring=(r,col,dy=0)=>{c.fillStyle=col;c.beginPath();c.ellipse(x,y+dy,r,r*sq,0,0,TAU);c.fill()};
  ring(R*1.2,'#140a04',16);ring(R*1.2,vgrad(c,y-R*.6,y+R*.6,'#8a5526','#3a1e0a'));ring(R*1.08,'#1d0e05');
  c.strokeStyle=hgrad(c,x-R,x+R,'#7a5a1e','#fdf1c4','#8c6826','#f6e2a2','#7a5a1e');c.lineWidth=3;c.beginPath();c.ellipse(x,y,R*1.2,R*1.2*sq,0,0,TAU);c.stroke();
  c.save();c.translate(x,y);c.scale(1,sq);c.rotate(spin);
  for(let i=0;i<37;i++){const a=i*seg;c.fillStyle=i===0?'#1d7a4a':i%2?'#b3202f':'#141418';c.beginPath();c.arc(0,0,R*.96,a-seg/2,a+seg/2);c.arc(0,0,R*.66,a+seg/2,a-seg/2,true);c.fill();
    line(c,'#d6b15c',.7,Math.cos(a+seg/2)*R*.66,Math.sin(a+seg/2)*R*.66,Math.cos(a+seg/2)*R*.96,Math.sin(a+seg/2)*R*.96);
    c.save();c.rotate(a+Math.PI/2);c.fillStyle='#fff';c.font='700 7.5px Georgia';c.textAlign='center';c.fillText(nums[i],0,-R*.85);c.restore()}
  for(const r of[.96,.66,.52]){c.strokeStyle='#d6b15c';c.lineWidth=1.6;c.beginPath();c.arc(0,0,R*r,0,TAU);c.stroke()}
  disc(c,0,0,R*.52,'#4a2a10');for(let i=0;i<12;i++){c.rotate(TAU/12);poly(c,'rgba(214,177,92,.28)',[[R*.15,0],[R*.5,-6],[R*.5,6]])}
  c.restore();
  for(let i=0;i<4;i++){const a=spin+i*TAU/4,ex=x+Math.cos(a)*R*.34,ey=y-12+Math.sin(a)*R*.34*sq;line(c,'#e9cd85',4,x,y-12,ex,ey);disc(c,ex,ey,5,'#f6e2a2')}
  disc(c,x,y-14,10,'#d6b15c');disc(c,x-3,y-17,3,'#fff6d0');
  /* the ball runs the other way, slows, drops in */
  const k=sclamp(t/4.4),land=spin+0*seg,free=-t*7.5+t*t*.62,drop=sease((t-3.2)/1.2);
  const delta=((land-free)%TAU+TAU)%TAU,a=t>4.4?land:free+delta*drop,br=R*(1.07-.26*drop)+(drop>0&&drop<1?Math.abs(Math.sin(t*24))*5*(1-drop):0);
  disc(c,x+Math.cos(a)*br,y+Math.sin(a)*br*sq-4*(1-drop),5,'#fff');halo(c,x+Math.cos(a)*br,y+Math.sin(a)*br*sq,14,'255,255,255',.5);
  if(t>4.4){const s=t-4.4;halo(c,x+Math.cos(a)*br,y+Math.sin(a)*br*sq,34+s*20,'120,240,170',.55*(.6+.4*Math.sin(s*9)))}
}
function casino(c,t){
  c.fillStyle=vgrad(c,0,640,'#050506','#120c10','#0a3022','#06180f');c.fillRect(-60,-20,480,680);
  /* velvet drapes and lamps */
  for(let i=0;i<14;i++){const x=-50+i*34,w=Math.sin(t*.8+i)*2;c.fillStyle=hgrad(c,x,x+34,'#22070c','#5a1420','#22070c');c.beginPath();c.moveTo(x,-20);c.lineTo(x+34,-20);c.quadraticCurveTo(x+30+w,90,x+34,190-Math.sin(i*.9)*8);c.quadraticCurveTo(x+17,208,x,190-Math.sin(i*.9)*8);c.fill()}
  for(const[x,d]of[[70,0],[290,1.7]]){const sw=Math.sin(t*1.2+d)*22;c.save();c.globalAlpha=.13;poly(c,'#fff3cf',[[x,-10],[x+sw-62,380],[x+sw+62,380]]);c.restore()}
  /* the table */
  c.fillStyle='#0d4a31';c.beginPath();c.ellipse(180,520,250,250,0,0,TAU);c.fill();halo(c,180,360,230,'70,190,120',.28);
  c.strokeStyle='#c9a04c';c.lineWidth=2.4;c.beginPath();c.ellipse(180,520,238,238,0,0,TAU);c.stroke();c.lineWidth=1;c.beginPath();c.ellipse(180,520,226,226,0,0,TAU);c.stroke();
  roulette(c,t,180,178,104);
  /* five cards dealt from the shoe, then turned over */
  const hand=[['10','♠'],['J','♠'],['Q','♠'],['K','♠'],['A','♠']];
  hand.forEach(([l,s],i)=>{const k=sout((t-.5-i*.28)/.55);if(t<.5+i*.28)return;const u=i-2,tx=180+u*48,ty=334+u*u*5,x=370+(tx-370)*k,y=130+(ty-130)*k-Math.sin(k*Math.PI)*60,flip=sclamp((t-2.3-i*.3)/.4),face=-Math.cos(flip*Math.PI);
    const lift=Math.sin(flip*Math.PI)*16+(t>4.6?sease((t-4.6-i*.07)/.3)*10:0);
    if(t>4.5)halo(c,x,y-lift,46,'255,220,120',.35*sease((t-4.5)*2));
    playingCard(c,x,y-lift,u*.13+(1-k)*4,face,l,s)});
  /* chips stacking up */
  const stacks=[[62,470,'#b3202f',6],[104,488,'#c9a04c',4],[268,484,'#1d6a86',5],[308,462,'#22222a',7]];
  stacks.forEach(([x,y,col,n],j)=>{for(let i=0;i<n;i++){const at=1.2+j*.25+i*.22,k=sclamp((t-at)/.3);if(t<at)break;chip(c,x+Math.sin(i*2.3+j)*1.6,y-i*6-(1-k*k)*130,col)}});
  /* a martini slides into place */
  const m=sout((t-3.6)/1),mx=400-(400-180)*m,my=456;
  if(t>3.6){c.save();c.translate(mx,my);c.rotate((1-m)*.12);
    c.fillStyle='rgba(0,0,0,.4)';c.beginPath();c.ellipse(0,32,28,6,0,0,TAU);c.fill();
    poly(c,'rgba(214,240,235,.22)',[[-34,-52],[34,-52],[0,-14]]);const slosh=Math.sin(t*11)*4*(1-m);poly(c,'rgba(220,238,190,.6)',[[-27,-43-slosh],[27,-43+slosh],[0,-15]]);
    c.strokeStyle='rgba(255,255,255,.9)';c.lineWidth=1.6;c.beginPath();c.moveTo(-34,-52);c.lineTo(0,-14);c.lineTo(34,-52);c.closePath();c.moveTo(0,-14);c.lineTo(0,28);c.stroke();c.beginPath();c.ellipse(0,30,22,4,0,0,TAU);c.stroke();
    line(c,'#c9a04c',1.4,20,-66,-8,-30);disc(c,-2,-37,6.5,'#6f8a2c');disc(c,-3,-38,2,'#b3202f');line(c,'rgba(255,255,255,.8)',2,-25,-47,-8,-27);c.restore()}
  for(let i=0;i<20;i++){const k=sfrac(t*.7+sr(i,1)),s=Math.sin(k*Math.PI)*(2+sr(i,4)*5)*sclamp((t-4.4)*2),x=sr(i,2)*320+20,y=90+sr(i,3)*380;if(s>0){line(c,'#ffe7a0',1,x-s,y,x+s,y);line(c,'#ffe7a0',1,x,y-s,x,y+s)}}
}
scene('bond',casino,4.9);

/* ================= Murakami: two moons, a night train, a cat ================= */
function liveMoon(c,x,y,r,a,b){
  halo(c,x,y,r*3,a[1],.3);const g=c.createRadialGradient(x-r*.35,y-r*.4,r*.1,x,y,r);g.addColorStop(0,a[0]);g.addColorStop(1,b);disc(c,x,y,r,g);
  for(let i=0;i<8;i++){const an=sr(i,r)*TAU,d=sr(i,r+1)*.7*r;disc(c,x+Math.cos(an)*d,y+Math.sin(an)*d,r*(.06+sr(i,r+2)*.12),'rgba(70,60,40,.14)')}
}
function tokyoNight(c,t){
  c.fillStyle=vgrad(c,0,480,'#070c22','#131f4a','#2b3a6e','#4a5590');c.fillRect(-60,-20,480,680);
  twinkle(c,t,140,330,'#eef1ff');
  liveMoon(c,104,160-(1-sout(t/2))*40,46,['#fff6cc','240,199,94'],'#d9a93e');liveMoon(c,262,212+(1-sout(t/2.4))*40,23,['#e8fbe9','159,214,168'],'#6aa878');
  /* fish begin to fall out of a clear sky */
  for(let i=0;i<16;i++){const k=t-3-sr(i,1)*2.2;if(k<0)continue;const x=40+sr(i,2)*290+Math.sin(k*4+i)*10,y=-30+k*k*95+k*40;if(y>330)continue;egStamp(c,'fig-fish',x,y,36,23,1.4+Math.sin(k*7+i)*.6,i%2?1:-1)}
  /* the city, two layers of lit windows */
  for(const[base,h,w,col,seed,lit]of[[400,110,30,'#151f45',3,.3],[428,140,42,'#0b1130',9,.45]]){
    for(let i=-2;i<14;i++){const x=i*w-10,hh=34+sr(i,seed)*h;c.fillStyle=col;c.fillRect(x,base-hh,w-3,hh+40);if(sr(i,seed+1)>.6)line(c,col,2,x+w/2,base-hh,x+w/2,base-hh-14);
      for(let r=0;r<hh/11-1;r++)for(let k=0;k<(w-8)/8;k++){const v=sr(i*31+r*7+k,seed);if(v>lit)continue;const off=sr(i+r+k,seed+5)>.93&&Math.sin(t*2+v*50)<0;if(off)continue;c.fillStyle=v<lit*.25?'rgba(160,215,255,.75)':'rgba(255,205,120,.8)';c.fillRect(x+4+k*8,base-hh+6+r*11,3.6,5)}}
    if(seed===3&&Math.floor(t*2)%2)disc(c,286,base-h-8,2.4,'#ff6a6a')}
  /* the last train */
  const tx=-440+sclamp((t-.7)/3.6)*900,ty=426;
  c.fillStyle='#0a0f28';c.fillRect(-60,ty+22,480,7);for(let x=-40;x<420;x+=52)c.fillRect(x,ty+28,8,26);
  for(let car=0;car<3;car++){const x=tx+car*122;c.fillStyle=vgrad(c,ty-8,ty+22,'#c9d0e8','#6f7aa8');c.beginPath();c.roundRect(x,ty-8,116,30,car===2?[4,16,4,4]:4);c.fill();c.fillStyle='#e2797f';c.fillRect(x,ty+12,116,3);
    for(let i=0;i<7;i++){const wx=x+8+i*15;c.fillStyle='#ffe2a0';c.fillRect(wx,ty-2,10,11);if(sr(car*9+i,4)>.55){disc(c,wx+5,ty+4,2.6,'#35395e');c.fillStyle='#35395e';c.fillRect(wx+1.5,ty+6,7,3)}}}
  if(t>.7&&t<4.3)halo(c,tx+366,ty+8,70,'255,230,170',.4);
  /* the wall she walks on, and a record turning in the window below */
  c.fillStyle=vgrad(c,476,560,'#3a4a7a','#141d3c');c.fillRect(-60,476,480,184);line(c,'#8b98c8',2.4,-60,477,420,477);
  for(let r=0;r<7;r++)for(let i=-1;i<9;i++){c.strokeStyle='rgba(150,165,215,.2)';c.lineWidth=1;c.strokeRect(i*58+(r%2)*29-30,480+r*22,58,22)}
  for(let i=0;i<5;i++){const x=sfrac(sr(i,3)+t*.05)*500-70;halo(c,x,470,60,'120,140,210',.14)}
  nightCat(c,t);
  for(let i=0;i<9;i++){const k=sfrac(t*.3+i/9);c.fillStyle=`rgba(240,199,94,${Math.sin(k*Math.PI)*sclamp(t-1.4)})`;c.font=`${13+i%3*5}px Georgia`;c.textAlign='center';c.fillText(i%2?'♪':'♫',56+i*31+Math.sin(k*8+i)*12,372-k*130)}
  for(let i=0;i<40;i++){const y=sfrac(sr(i,6)+t*(1.1+sr(i,7)*.4))*660-20,x=sr(i,8)*440-40;line(c,'rgba(160,190,240,.22)',1,x,y,x-3,y+13)}
}
scene('murakami',tokyoNight,3.2);

/* ================= 1984: the city, the screen, and the man it finds ================= */
function walker(c,x,y,s,phase,col){
  c.save();c.translate(x,y);c.scale(s,s);c.fillStyle=c.strokeStyle=col;
  const a=Math.sin(phase),b=Math.sin(phase+Math.PI),up=v=>Math.max(0,Math.cos(phase+v))*4;
  const sh=d=>{c.fillStyle=col;c.fill(new Path2D(d))};
  /* legs and polished boots */
  for(const[sw,v]of[[a,0],[b,Math.PI]]){const kx=sw*6,ky=-17,fx=sw*12,fy=-up(v);bone(c,0,-33,kx,ky,8,5.5);bone(c,kx,ky,fx,fy-3,5.5,4);sh(`M${fx-3.5},${fy-9}L${fx+3},${fy-9}L${fx+3},${fy-4}Q${fx+9},${fy-3} ${fx+9},${fy}L${fx-4},${fy}Z`)}
  /* overcoat: turned collar, belt, hem swinging with the stride; hands in pockets */
  const h=a*2.4;
  sh(`M-3,-64C-10,-62 -11,-56 -9,-48L-7,-42C-9,-34 ${-12-h},-24 ${-14-h},-16C-5,-13 5,-20 ${13-h},-15C11,-28 8,-36 7,-42L9,-52C11,-60 7,-64 3,-65Z`);
  sh('M-4,-65L-8,-70L0,-66L7,-71L5,-63Z');
  line(c,'rgba(235,230,215,.5)',1.1,-7,-42,7,-42);line(c,'rgba(235,230,215,.28)',.8,1,-63,3,-20);
  bone(c,-1,-58,-6+b*3,-47,6,4.6);bone(c,-6+b*3,-47,2,-39,4.6,3.8);
  /* head with a brimmed hat pulled low */
  sh('M-3,-70C-4,-78 8,-79 8,-72L9,-69L7,-68C7,-64 2,-63 0,-65C-2,-66 -3,-68 -3,-70Z');
  sh('M-10,-75Q1,-79 13,-74Q12,-72 6,-73L-6,-73Q-10,-73 -10,-75Z');sh('M-5,-75C-6,-84 8,-85 8,-75Z');
  line(c,'#a8131a',1.6,-5,-76,8,-76);c.restore();
}
function orwellCity(c,t){
  const RED='#a8131a',INK='#141414';
  c.fillStyle=vgrad(c,0,470,'#8d8a82','#c9c5ba','#e2ded3');c.fillRect(-60,-20,480,680);
  c.save();c.translate(180,190);for(let i=0;i<30;i++){c.rotate(TAU/30);if(i%2)poly(c,'rgba(168,19,26,.2)',[[0,0],[520,-40],[520,40]])}c.restore();
  /* chimney smoke and the Ministry: a white pyramid */
  for(let i=0;i<4;i++){const x=[38,70,300,334][i];c.fillStyle='#55524b';c.fillRect(x,250-i%2*30,11,200);for(let j=0;j<7;j++){const k=sfrac(t*.16+j/7+i*.13);halo(c,x+6+k*46+Math.sin(j+t)*5,244-i%2*30-k*130,8+k*28,'60,58,52',.5*(1-k))}}
  poly(c,'#f4f1e6',[[84,420],[132,150],[228,150],[276,420]]);for(let y=170;y<400;y+=16)line(c,'rgba(0,0,0,.2)',1,132-(y-150)*.178,y,228+(y-150)*.178,y);
  c.fillStyle=RED;c.fillRect(132,140,96,10);c.fillRect(176,104,8,36);
  /* the telescreen on its face */
  const open=sease((t-.6)/.5)*(1-.95*Math.max(0,1-Math.abs(t-3.3)/.14))*(1-.95*Math.max(0,1-Math.abs(t-5.6)/.12));
  c.fillStyle=INK;c.beginPath();c.roundRect(92,188,176,128,10);c.fill();c.fillStyle='#e9e7e0';c.fillRect(100,196,160,112);
  c.save();c.beginPath();c.rect(100,196,160,112);c.clip();c.translate(180,252);
  const found=sease((t-3.6)/.4),lx=found?(-.55+0*t):Math.sin(t*1.9)*.9,look=(1-found)*Math.sin(t*1.9)+found*-.75;
  c.save();c.scale(1,Math.max(.04,open));c.fillStyle='#fffef8';c.beginPath();c.moveTo(-72,0);c.quadraticCurveTo(0,-62,72,0);c.quadraticCurveTo(0,56,-72,0);c.fill();
  c.save();c.clip();const ix=look*24,iy=found*9;const g=c.createRadialGradient(ix,iy,4,ix,iy,30);g.addColorStop(0,'#ff5a4a');g.addColorStop(.6,RED);g.addColorStop(1,'#4c0409');disc(c,ix,iy,30,g);
  for(let i=0;i<40;i++){const a=i/40*TAU;line(c,'rgba(255,215,205,.45)',.8,ix+Math.cos(a)*14,iy+Math.sin(a)*14,ix+Math.cos(a+.06)*28,iy+Math.sin(a+.06)*28)}
  disc(c,ix,iy,13-found*5,'#0c0c0c');disc(c,ix+9,iy-9,4.5,'#fff');c.restore();
  c.strokeStyle=INK;c.lineWidth=4;c.beginPath();c.moveTo(-76,0);c.quadraticCurveTo(0,-68,76,0);c.stroke();c.lineWidth=2;c.beginPath();c.moveTo(-72,0);c.quadraticCurveTo(0,58,72,0);c.stroke();
  for(let i=1;i<10;i++){const u=i/10,x=-72+144*u,y=-Math.sin(u*Math.PI)*32;line(c,INK,2.4,x,y,x+(u-.5)*16,y-12)}
  c.restore();
  for(let y=-56+(t*30%6);y<56;y+=6){c.fillStyle='rgba(20,20,20,.08)';c.fillRect(-80,y,160,2)}
  const roll=(t*70)%150-20;c.fillStyle='rgba(255,255,255,.22)';c.fillRect(-80,-56+roll,160,9);c.restore();
  if(t>4.1){c.save();c.translate(180,334);const k=sback((t-4.1)/.45);c.scale(k,k);c.rotate(-.04);c.fillStyle=RED;c.fillRect(-78,-15,156,30);c.fillStyle='#f4f1e6';c.font='700 17px Oswald,Impact,sans-serif';c.textAlign='center';c.fillText('NOTED',0,6);c.restore()}
  /* blocks either side, with posters and watching windows */
  for(const s of[-1,1]){c.save();if(s>0){c.translate(360,0);c.scale(-1,1)}
    poly(c,'#4a4740',[[-60,120],[52,190],[52,470],[-60,500]]);poly(c,'#38352f',[[52,230],[96,258],[96,458],[52,470]]);
    for(let r=0;r<9;r++)for(let k=0;k<3;k++){const x=4+k*16,y=206+r*27+k*3;c.fillStyle=sr(r*7+k,s+3)<.22?'#e8d9a0':'#1f1d19';c.fillRect(x,y,8,13)}
    for(const[x,y]of[[62,268],[62,330]]){c.fillStyle='#e9e7e0';c.fillRect(x,y,26,36);disc(c,x+13,y+15,8,RED);disc(c,x+13,y+15,3,INK);c.fillStyle=INK;c.fillRect(x+4,y+28,18,3)}
    c.restore()}
  /* street */
  c.fillStyle=vgrad(c,455,640,'#77736a','#3a3833');poly(c,c.fillStyle,[[-60,500],[96,455],[264,455],[420,500],[420,660],[-60,660]]);
  for(let i=0;i<7;i++){const y=462+i*i*4;line(c,'rgba(0,0,0,.25)',1,-60,y,420,y)}
  const stop=3.55,wx=t<stop?44+t*34:44+stop*34,phase=t<stop?t*6.4:stop*6.4+(Math.PI-(stop*6.4%Math.PI));
  /* two searchlights hunting, then locking on */
  const beam=(sx,aim)=>{const g=c.createLinearGradient(sx,40,aim,482);g.addColorStop(0,'rgba(255,252,225,.05)');g.addColorStop(1,'rgba(255,252,225,.6)');poly(c,g,[[sx-5,40],[sx+5,40],[aim+34,482],[aim-34,482]]);c.fillStyle='rgba(255,252,225,.55)';c.beginPath();c.ellipse(aim,482,34,8,0,0,TAU);c.fill()};
  const lock=sease((t-2.9)/.65);
  beam(16,(180+Math.sin(t*2.1)*130)*(1-lock)+wx*lock);beam(344,(180+Math.sin(t*1.6+2.4)*130)*(1-lock)+wx*lock);
  c.fillStyle='rgba(0,0,0,.35)';c.beginPath();c.ellipse(wx,484,22,4,0,0,TAU);c.fill();
  walker(c,wx,482,1.15,phase,'#0d0d0c');
  /* an airship patrols overhead */
  const ax=-120+t*68,ay=62+Math.sin(t*1.4)*3;c.fillStyle='#2a2824';c.beginPath();c.ellipse(ax,ay,56,17,0,0,TAU);c.fill();poly(c,'#2a2824',[[ax-46,ay],[ax-70,ay-16],[ax-66,ay+16]]);c.fillRect(ax-13,ay+15,26,8);c.fillStyle=RED;c.fillRect(ax-30,ay-4,62,8);
  if(t>3.55&&t<4)  {c.fillStyle=`rgba(168,19,26,${.3*(1-(t-3.55)/.45)})`;c.fillRect(-60,-20,480,680)}
  for(let i=0;i<90;i++){c.fillStyle=`rgba(20,20,20,${sr(i,Math.floor(t*18))*.18})`;c.fillRect(sr(i,Math.floor(t*18)+2)*400-20,sr(i,Math.floor(t*18)+3)*640,1+sr(i,3)*7,1)}
}
scene('orwell',orwellCity,4.6);

/* ================= Lot 49: the underground post ================= */
function envelopeAt(c,x,y,rot,s,flip=1){
  c.save();c.translate(x,y);c.rotate(rot);c.scale(s,s*flip);c.fillStyle='rgba(30,10,30,.28)';c.fillRect(-15,-8,32,21);c.fillStyle='#fdf3d8';c.fillRect(-17,-11,32,21);
  c.strokeStyle='#4a2a5c';c.lineWidth=1;c.strokeRect(-17,-11,32,21);c.beginPath();c.moveTo(-17,-11);c.lineTo(-1,2);c.lineTo(15,-11);c.stroke();disc(c,-1,2,3,'#c65312');c.fillStyle='#76298a';c.fillRect(7,-9,6,7);c.restore();
}
/* a muted post horn drawn as one continuous line, so it can write itself on the wall */
const HORN=(()=>{const p=[],b=(x0,y0,x1,y1,x2,y2,x3,y3)=>{for(let i=0;i<=24;i++){const u=i/24,v=1-u;p.push([v*v*v*x0+3*v*v*u*x1+3*v*u*u*x2+u*u*u*x3,v*v*v*y0+3*v*v*u*y1+3*v*u*u*y2+u*u*u*y3])}};
  b(-66,-10,-66,0,-66,0,-66,10);b(-66,10,-52,4,-30,2,-18,2);b(-18,2,-18,-30,30,-30,30,0);b(30,0,30,30,-18,30,-18,2);b(-18,2,0,0,20,0,42,-6);b(42,-6,56,-12,64,-20,70,-30);b(70,-30,80,-10,80,22,70,40);b(70,40,62,22,50,8,30,6);b(30,6,0,2,-40,8,-66,-10);return p})();
function postHorn(c,x,y,s,k,col,w){
  const n=Math.floor(sclamp(k)*(HORN.length-1));if(n<1)return;c.save();c.translate(x,y);c.scale(s,s);c.strokeStyle=col;c.lineWidth=w;c.lineCap=c.lineJoin='round';
  c.beginPath();for(let i=0;i<=n;i++)c[i?'lineTo':'moveTo'](...HORN[i]);c.stroke();c.restore();
}
function lot49Scene(c,t){
  c.fillStyle=vgrad(c,0,410,'#3a1d5c','#8b2f7a','#d8563a','#f2b04a');c.fillRect(-60,-20,480,680);
  for(let r=290;r>40;r-=27){const col=['rgba(232,166,44,.2)','rgba(118,41,138,.22)','rgba(243,231,195,.14)'][(r/27|0)%3];c.strokeStyle=col;c.lineWidth=12;c.beginPath();for(let i=0;i<=90;i++){const a=i/90*TAU,rr=r+Math.sin(a*8+t*2+r*.07)*6;const x=180+Math.cos(a)*rr,y=196+Math.sin(a)*rr*.86;i?c.lineTo(x,y):c.moveTo(x,y)}c.stroke()}
  twinkle(c,t,40,120,'#fff3d0',.8);
  /* hills, a radio mast broadcasting, palms */
  poly(c,'#4c1f4e',[[-60,372],[30,324],[96,356],[170,312],[250,352],[318,318],[420,366],[420,420],[-60,420]]);
  const mx=302;for(let i=0;i<8;i++){line(c,'#1d0c28',1.4,mx-14+i*1.6,320-i*18,mx+14-i*1.6-1.6,302-i*18);line(c,'#1d0c28',1.4,mx+14-i*1.6,320-i*18,mx-14+i*1.6+1.6,302-i*18)}line(c,'#1d0c28',2,mx-14,320,mx,170);line(c,'#1d0c28',2,mx+14,320,mx,170);
  if(Math.floor(t*3)%2)disc(c,mx,168,3.4,'#ff6a4a');for(let i=0;i<3;i++){const k=sfrac(t*.6+i/3);c.strokeStyle=`rgba(255,235,180,${1-k})`;c.lineWidth=2;for(const d of[0,Math.PI]){c.beginPath();c.arc(mx,170,8+k*56,d-.6,d+.6);c.stroke()}}
  const palm=(x,y,h,d)=>{const sw=Math.sin(t*1.7+d)*3;c.strokeStyle='#160820';c.lineWidth=6;c.lineCap='round';c.beginPath();c.moveTo(x,y);c.quadraticCurveTo(x+d*9,y-h*.5,x+d*4+sw,y-h);c.stroke();for(let i=0;i<7;i++){const a=-Math.PI+i*Math.PI/6,ex=x+d*4+sw+Math.cos(a)*34,ey=y-h+Math.sin(a)*14+14;c.lineWidth=3;c.beginPath();c.moveTo(x+d*4+sw,y-h);c.quadraticCurveTo((x+d*4+sw+ex)/2,y-h-16+Math.sin(a)*8,ex,ey+Math.sin(t*3+i)*2);c.stroke()}};
  palm(48,396,120,1);palm(84,400,82,-1);palm(334,398,96,-1);
  /* the freeway, with traffic */
  c.fillStyle='#24102e';c.fillRect(-60,394,480,42);for(let x=-60+((-t*80)%40);x<420;x+=40){c.fillStyle='#f2b04a';c.fillRect(x,414,18,2)}
  for(const[v,d,o,col,y]of[[96,1,0,'#f3e7c3',409],[130,-1,210,'#c65312',429],[74,1,330,'#76298a',409]]){const x=sfrac((o+t*v*d)/520)*520-80;c.save();c.translate(x,y);c.scale(d,1);c.fillStyle=col;c.beginPath();c.moveTo(-28,0);c.quadraticCurveTo(-26,-9,-12,-10);c.quadraticCurveTo(-6,-21,8,-20);c.quadraticCurveTo(17,-19,21,-10);c.quadraticCurveTo(30,-8,30,0);c.closePath();c.fill();c.fillStyle='#bfe0e6';c.fillRect(-4,-17,11,7);for(const wx of[-16,18]){disc(c,wx,0,6,'#0d0510');disc(c,wx,0,2.4,'#c9b9cf');line(c,'#0d0510',1,wx,0,wx+Math.cos(t*16)*5,Math.sin(t*16)*5)}halo(c,33,-3,22,'255,240,180',.7);c.restore()}
  /* a wall, and somebody's symbol writing itself across it */
  c.fillStyle=vgrad(c,436,600,'#e8cf9a','#b98f62');c.fillRect(-60,436,480,224);c.fillStyle='#8a5a3a';c.fillRect(-60,436,480,6);
  for(let r=0;r<9;r++)for(let i=-1;i<8;i++){c.strokeStyle='rgba(120,70,40,.28)';c.lineWidth=1;c.strokeRect(i*62+(r%2)*31-30,444+r*19,62,19)}
  /* the big one, neon, in the sky */
  const draw=sease((t-.6)/2.4),fl=t>3.2&&sr(Math.floor(t*16),2)<.07?.35:1;
  c.save();c.shadowColor='#ffe39a';c.shadowBlur=22;c.globalAlpha=fl;postHorn(c,180,214,1.55,draw,'#ffcf5a',8);c.shadowBlur=8;postHorn(c,180,214,1.55,draw,'#fff8df',2.6);c.restore();
  if(draw<1&&draw>0){const p=HORN[Math.floor(draw*(HORN.length-1))];halo(c,180+p[0]*1.55,214+p[1]*1.55,24,'255,250,220',.9)}
  postHorn(c,296,472,.36,sclamp((t-3.2)/.8),'#4a2a5c',7);postHorn(c,60,466,.28,sclamp((t-4)/.8),'#8a2f3a',8);
  /* mailbox marked W.A.S.T.E., its lid flapping as letters pour in */
  const bx=180,by=468,flap=t>1.6?Math.abs(Math.sin(t*9))*.5:0;
  c.fillStyle='rgba(30,10,30,.3)';c.beginPath();c.ellipse(bx,by+78,40,6,0,0,TAU);c.fill();c.fillStyle='#2a1c3c';c.fillRect(bx-24,by+40,6,38);c.fillRect(bx+18,by+40,6,38);
  c.fillStyle=hgrad(c,bx-34,bx+34,'#1c4a4e','#3f8a86','#1c4a4e');c.beginPath();c.moveTo(bx-34,by+46);c.lineTo(bx-34,by);c.arc(bx,by,34,Math.PI,0);c.lineTo(bx+34,by+46);c.closePath();c.fill();
  c.fillStyle='#0d2224';c.fillRect(bx-22,by-6,44,8);c.save();c.translate(bx-22,by-6);c.rotate(-flap);c.fillStyle='#5aa8a2';c.fillRect(0,-3,44,4);c.restore();
  c.fillStyle='#f3e7c3';c.font='700 13px Georgia';c.textAlign='center';c.fillText('W.A.S.T.E.',bx,by+26);
  for(let i=0;i<22;i++){const k=(t-1.4-i*.19)/1.15;if(k<0||k>1)continue;const side=i%2?1:-1,x0=180+side*(150+sr(i,1)*60),y0=80+sr(i,2)*260,cx=180+side*30,cy=y0-90;
    const u=sease(k),v=1-u,x=v*v*x0+2*v*u*cx+u*u*bx,y=v*v*y0+2*v*u*cy+u*u*(by-4);envelopeAt(c,x,y,side*(1-u)*3+Math.sin(k*9)*.3,1.25-u*.55,Math.cos(k*11+i)*.4+.7)}
}
scene('lot49',lot49Scene,4.2);

/* ================= White Noise: the aisle, and what is outside ================= */
function aisleScene(c,t){
  const VX=180,VY=252,z0=t*1.15;
  c.fillStyle='#eef3f1';c.fillRect(-60,-20,480,680);
  /* end window: the airborne event rolls in behind the glass */
  const wx=VX-58,wy=VY-62,ww=116,wh=106;c.save();c.beginPath();c.rect(wx,wy,ww,wh);c.clip();
  c.fillStyle=vgrad(c,wy,wy+wh,'#a9cdd0','#e8ecd8');c.fillRect(wx,wy,ww,wh);
  const grow=sease((t-.8)/4);
  for(let i=0;i<34;i++){const a=sr(i,1),x=wx-90+grow*140+sr(i,2)*100+Math.sin(t*.9+i)*6,y=wy+14+sr(i,3)*64+Math.cos(t*1.1+i*2)*4,r=(9+a*19)*(.5+grow);const g=c.createRadialGradient(x-r*.3,y-r*.4,r*.1,x,y,r);g.addColorStop(0,'#6f8f8a');g.addColorStop(1,'rgba(24,44,46,.93)');disc(c,x,y,r,g)}
  if(t>2.6)halo(c,wx+60+Math.sin(t*3)*8,wy+44,36,'225,70,120',.75*(.5+.5*Math.sin(t*7)));
  c.restore();c.strokeStyle='#6a807c';c.lineWidth=5;c.strokeRect(wx,wy,ww,wh);line(c,'#6a807c',3,VX,wy,VX,wy+wh);
  /* floor and ceiling in perspective, sliding toward the shopper */
  const P=(x,y,z)=>[VX+x/z,VY+y/z],quad=(col,a,b,cc,d)=>poly(c,col,[a,b,cc,d]);
  quad('#d7dfdd',[wx,wy+wh],[wx+ww,wy+wh],[470,660],[-110,660]);quad('#f8fbfa',[wx,wy],[wx+ww,wy],[470,-30],[-110,-30]);
  for(let i=18;i>=0;i--){const z=.55+((i*.34-z0)%6.46+6.46)%6.46;if(z<.55)continue;
    line(c,'rgba(90,115,112,.35)',1,...P(-160,330,z),...P(160,330,z));
    if(i%2&&z<3){const flick=sr(i,Math.floor(t*12))<.05?.3:1;poly(c,`rgba(255,255,255,${flick})`,[P(-46,-205,z),P(46,-205,z),P(46,-205,z+.16),P(-46,-205,z+.16)]);const[lx,ly]=P(0,-200,z);halo(c,lx,ly,70/z,'255,255,255',.5*flick)}}
  for(const x of[-80,0,80])line(c,'rgba(90,115,112,.3)',1,...P(x,330,.55),...P(x,330,7));
  /* shelves, drawn far to near */
  const cols=['#0d6d62','#c22f5c','#2b5d8a','#caa02c','#e8e8e0','#3a8a4a'];
  const bays=[];for(let i=0;i<13;i++){const z=((i*.52-z0)%6.76+6.76)%6.76+.62;bays.push([z,i])}
  bays.sort((a,b)=>b[0]-a[0]);
  for(const[z,i]of bays){const z2=z+.46,fade=sclamp((7-z)/2);c.globalAlpha=fade;
    for(const s of[-1,1]){const X=s*158;
      poly(c,'#b9c8c5',[P(X,-70,z),P(X,-70,z2),P(X,330,z2),P(X,330,z)]);
      for(let row=0;row<5;row++){const y=-50+row*78;
        poly(c,'#f4f8f7',[P(X*.93,y+50,z),P(X*.93,y+50,z2),P(X*.93,y+60,z2),P(X*.93,y+60,z)]);
        for(let k=0;k<3;k++){const a=z+.02+k*.145,b=a+.115,v=sr(i*17+row*5+k,s+4),h=v>.5?48:36,col=cols[(i*3+row+k*2+(s>0?1:0))%6];
          poly(c,col,[P(X*.93,y+50-h,a),P(X*.93,y+50-h,b),P(X*.93,y+50,b),P(X*.93,y+50,a)]);
          poly(c,'rgba(255,255,255,.82)',[P(X*.928,y+50-h*.66,a),P(X*.928,y+50-h*.66,b),P(X*.928,y+50-h*.34,b),P(X*.928,y+50-h*.34,a)]);
          if(v>.5)poly(c,col,[P(X*.93,y+50-h-9,a+.035),P(X*.93,y+50-h-9,b-.035),P(X*.93,y+50-h,b-.035),P(X*.93,y+50-h,a+.035)])}}}
    c.globalAlpha=1}
  /* siren and public address */
  const on=sclamp((t-2.4)*3);
  if(on){const a=t*6;for(let i=0;i<2;i++){const an=a+i*Math.PI,g=c.createRadialGradient(VX,54,4,VX,54,300);g.addColorStop(0,`rgba(225,60,110,${.45*on})`);g.addColorStop(1,'rgba(225,60,110,0)');c.fillStyle=g;c.beginPath();c.moveTo(VX,54);c.arc(VX,54,300,an-.24,an+.24);c.fill()}
    c.fillStyle='#37474a';c.fillRect(VX-22,56,44,9);c.fillStyle='#e0426f';c.beginPath();c.arc(VX,56,17,Math.PI,0);c.fill();line(c,'rgba(255,255,255,.8)',3,VX-9,50,VX-5,43);halo(c,VX,48,40,'255,120,160',.8*on)}
  /* the public address words scroll across the foot of the window */
  if(t>3){c.save();c.beginPath();c.rect(VX-90,VY+56,180,22);c.clip();c.fillStyle='#1c2628';c.fillRect(VX-90,VY+56,180,22);c.fillStyle='#ff8fae';c.font='700 13px monospace';c.textAlign='left';c.fillText('SHELTER IN PLACE  \u00b7  AIRBORNE EVENT  \u00b7  SHELTER IN PLACE',VX-60-(t-3)*60,VY+72);c.restore()}
  /* the trolley, rattling ahead of you */
  const bx=180+Math.sin(t*2.3)*4,by=470+Math.abs(Math.sin(t*9))*2.2;
  c.strokeStyle='#44575a';c.lineWidth=2;c.beginPath();c.moveTo(bx-62,by-44);c.lineTo(bx+62,by-44);c.lineTo(bx+46,by+22);c.lineTo(bx-46,by+22);c.closePath();c.stroke();
  for(let i=1;i<9;i++)line(c,'#6a8082',1,bx-62+i*13.8,by-44,bx-46+i*10.2,by+22);for(const y of[-22,0])line(c,'#6a8082',1,bx-57+(y+22)*.24,by+y,bx+57-(y+22)*.24,by+y);
  for(const[dx,col,h]of[[-30,'#2b5d8a',46],[-6,'#0d6d62',62],[18,'#c22f5c',40],[36,'#caa02c',52]]){c.fillStyle=col;c.beginPath();c.roundRect(bx+dx-8,by-44-h+26,17,h,3);c.fill();c.fillRect(bx+dx-3,by-44-h+14,7,13);c.fillStyle='#fff';c.fillRect(bx+dx-8,by-44-h*.3,17,11)}
  line(c,'#c22f5c',6,bx-70,by-50,bx+70,by-50);for(const x of[-40,40]){line(c,'#44575a',3,bx+x,by+22,bx+x,by+44);disc(c,bx+x,by+48,6,'#1c2628')}
  for(let i=0;i<70;i++){c.fillStyle=`rgba(40,60,60,${sr(i,Math.floor(t*15))*.14})`;c.fillRect(sr(i,Math.floor(t*15)+5)*400-20,sr(i,Math.floor(t*15)+9)*640,2+sr(i,2)*10,1.2)}
}
scene('noise',aisleScene,3.8);
