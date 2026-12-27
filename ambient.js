/* Small movement, held to the same standard as the big scenes: the header, the save seal, the bare shelf.
   Each theme has one particle; the header drifts it and the save seal throws it. */
const fam=()=>family()||'gatsby';
const BIT={
  gatsby(c,i,t){const s=3+sr(i,2)*3;poly(c,i%3?'#e9c46a':'#fff2c4',[[0,-s*1.6],[s*.55,0],[0,s*1.6],[-s*.55,0]]);if(i%4===0){line(c,'#fff6d8',.8,-s*2.2,0,s*2.2,0)}},
  dracula(c,i,t){if(i%4===0){liveBat(c,0,0,.5,Math.sin(t*14+i),0);return}const s=2.4+sr(i,2)*2;c.fillStyle='#b3122a';c.beginPath();c.moveTo(0,-s*2.2);c.quadraticCurveTo(s*1.5,s*.2,0,s);c.quadraticCurveTo(-s*1.5,s*.2,0,-s*2.2);c.fill();disc(c,-s*.3,0,s*.25,'rgba(255,255,255,.7)')},
  moby(c,i){const s=2+sr(i,2)*3.5;c.strokeStyle='rgba(190,230,240,.95)';c.lineWidth=1.3;c.beginPath();c.arc(0,0,s,0,TAU);c.stroke();disc(c,-s*.35,-s*.35,s*.28,'#fff')},
  austen(c,i){const s=4+sr(i,2)*3;c.fillStyle=['#d88a96','#eab6bd','#c9707f'][i%3];c.beginPath();c.ellipse(0,0,s,s*.62,0,0,TAU);c.fill();line(c,'rgba(255,255,255,.6)',.8,-s*.5,0,s*.6,0)},
  hemingway(c,i){const s=4+sr(i,2)*3;c.fillStyle=i%2?'#5a9a3e':'#d98a3a';c.beginPath();c.moveTo(-s,0);c.quadraticCurveTo(0,-s*.8,s,0);c.quadraticCurveTo(0,s*.8,-s,0);c.fill();line(c,'rgba(40,60,20,.6)',.8,-s,0,s,0)},
  bond(c,i){if(i%3===0){chip(c,0,0,['#b3202f','#c9a04c','#1d6a86'][(i/3|0)%3]);return}c.fillStyle=i%2?'#d6b15c':'#d0404e';c.font=`${11+sr(i,2)*7}px Georgia`;c.textAlign='center';c.fillText('♠♥♦♣'[i%4],0,4)},
  murakami(c,i){c.fillStyle=i%3?'#f0c75e':'#a8e0b4';c.font=`${12+sr(i,2)*8}px Georgia`;c.textAlign='center';c.fillText(i%2?'♪':'♫',0,4)},
  meridian(c,i,t){const s=1.4+sr(i,2)*2;halo(c,0,0,s*4,'255,130,50',.55*(.6+.4*Math.sin(t*7+i)));disc(c,0,0,s,'#ffd08a')},
  orwell(c,i){const s=3+sr(i,2)*4;c.fillStyle=['#a8131a','#141414','#f4f1e6'][i%3];c.fillRect(-s,-s*.6,s*2,s*1.2);if(i%3===2)line(c,'#141414',.7,-s*.6,0,s*.6,0)},
  lot49(c,i,t){envelopeAt(c,0,0,0,.42+sr(i,2)*.22,Math.cos(t*4+i)*.35+.7)},
  noise(c,i){const s=2+sr(i,2)*4;c.fillStyle=['#c22f5c','#0d6d62','#111'][i%3];if(i%2)for(let k=0;k<4;k++)c.fillRect(k*2.6-5,-s,k%2?.8:1.8,s*2);else c.fillRect(-s*.6,-s*.6,s*1.2,s*1.2)}
};
/* header drift: [speed across, speed down, sway, turn] */
const DRIFT={gatsby:[0,-14,8,.6],dracula:[10,16,6,0],moby:[4,-20,10,0],austen:[12,20,18,1.4],hemingway:[16,13,14,1.1],bond:[0,15,6,.8],murakami:[8,-16,14,.2],meridian:[34,-9,8,0],orwell:[20,22,6,2],lot49:[38,6,12,.15],noise:[-18,0,3,0]};
function drift(c,t,w,h){
  const f=fam(),d=DRIFT[f]||DRIFT.gatsby;c.clearRect(0,0,w,h);
  for(let i=0;i<11;i++){const sp=.6+sr(i,3)*.8,x=sfrac(sr(i,4)+t*d[0]*sp/(w+40))*(w+40)-20+Math.sin(t*(.7+sr(i,5))+i)*d[2],y=sfrac(sr(i,6)+t*d[1]*sp/(h+40))*(h+40)-20;
    /* keep the middle, where the name sits, quiet */
    const mid=Math.abs(x-w/2)/(w/2),fade=sclamp(Math.sin(sclamp((y+20)/(h+20))*Math.PI)*1.3)*(.05+.7*sclamp((mid-.55)*2.8));
    c.save();c.globalAlpha=fade;c.translate(x,y);c.rotate(Math.sin(t*.8+i)*.5+t*d[3]*(i%2?1:-1)*.5);(BIT[f]||BIT.gatsby)(c,i,t);c.restore()}
}
/* one loop for whatever canvas is on show; it stops itself when the canvas goes */
function animateCanvas(cv,draw){
  let start,last=0;const step=now=>{if(!cv.isConnected)return;start??=now;if(now-last>32&&!document.hidden&&(cv.clientWidth||!cv.width)&&!document.querySelector('.egg,dialog[open]')){last=now;draw((now-start)/1000)}requestAnimationFrame(step)};requestAnimationFrame(step);
}
function dressLive(){
  fx.replaceChildren();if(calm())return;
  const cv=document.createElement('canvas');cv.className='drift';fx.append(cv);let c,w,h;
  animateCanvas(cv,t=>{if(cv.clientWidth!==w||cv.clientHeight!==h){w=cv.clientWidth;h=cv.clientHeight;const r=Math.min(2,devicePixelRatio||1);cv.width=w*r;cv.height=h*r;c=cv.getContext('2d');c.scale(r,r)}if(w)drift(c,t,w,h)});
}
new MutationObserver(dressLive).observe(document.documentElement,{attributeFilter:['data-look']});
dressLive();

/* the bare shelf: the theme's own room with an empty glass, waiting */
function liveEmpty(){
  const img=document.querySelector('.empty img.plate');if(!img)return;
  const cv=document.createElement('canvas');cv.className='room';cv.setAttribute('aria-hidden','true');img.replaceWith(cv);
  const r=Math.min(2,devicePixelRatio||1);cv.width=PW*r;cv.height=PH*r;const c=cv.getContext('2d');c.scale(r,r);
  const draw=t=>{c.save();pourFrame(c,t,document.documentElement.dataset.look,'',true);c.restore()};
  draw(calm()?5:0);if(!calm())animateCanvas(cv,draw);else setTimeout(()=>draw(5),400);
}
new MutationObserver(liveEmpty).observe(document.querySelector('main')||document.body,{childList:true,subtree:true});
liveEmpty();

/* the seal pressed when a drink is saved: it lands, rings out and throws the theme's pieces */
function stamp(){
  document.querySelector('.stamp')?.remove();document.querySelector('.burst')?.remove();
  const s=el('div','stamp');s.setAttribute('role','status');s.setAttribute('aria-label','Saved');s.innerHTML=seal('seal');document.body.append(s);
  if(calm()){s.animate([{opacity:1},{opacity:1}],{duration:700}).onfinish=()=>s.remove();return}
  s.animate([{opacity:0,transform:'scale(2.4) rotate(-24deg)'},{opacity:1,transform:'scale(.86) rotate(3deg)',offset:.16},{transform:'scale(1.08) rotate(-1deg)',offset:.24},{opacity:1,transform:'scale(1) rotate(0)',offset:.32},{opacity:1,transform:'scale(1.02)',offset:.76},{opacity:0,transform:'scale(1.1) translateY(-18px)'}],{duration:1800,easing:'ease-out'}).onfinish=()=>s.remove();
  const cv=document.createElement('canvas');cv.className='burst';cv.setAttribute('aria-hidden','true');document.body.append(cv);
  const w=innerWidth,h=innerHeight,r=Math.min(2,devicePixelRatio||1),x=w/2,y=h*.44;cv.width=w*r;cv.height=h*r;const c=cv.getContext('2d');c.scale(r,r);
  const f=fam(),glow=css('--glow')||'#fff',gold=css('--gold')||'#c9a04c';let start;
  const step=now=>{if(!cv.isConnected)return;start??=now;const t=(now-start)/1000,k=t-.26;c.clearRect(0,0,w,h);
    if(k>0){const a=Math.max(0,1-k/1.3);
      for(const[d,col,lw]of[[0,gold,3],[.14,glow,1.6]]){const q=sclamp((k-d)/.7);if(q>0&&q<1){c.globalAlpha=1-q;c.strokeStyle=col;c.lineWidth=lw;c.beginPath();c.arc(x,y,48+sout(q)*120,0,TAU);c.stroke()}}
      c.globalAlpha=a*.55;c.save();c.translate(x,y);c.rotate(k*.5);for(let i=0;i<16;i++){c.rotate(TAU/16);const len=60+sout(sclamp(k/.5))*(i%2?50:80);line(c,gold,i%2?1:2,54,0,len,0)}c.restore();
      for(let i=0;i<30;i++){const an=i/30*TAU+sr(i,7)*.4,v=150+sr(i,8)*230,go=(1-Math.exp(-3.2*k))/3.2,px=x+Math.cos(an)*(44+v*go),py=y+Math.sin(an)*(44+v*go)+190*k*k;
        c.save();c.globalAlpha=sclamp(a*1.6);c.translate(px,py);c.rotate(an+k*(sr(i,9)*8-4));(BIT[f]||BIT.gatsby)(c,i,t);c.restore()}
      c.globalAlpha=1}
    if(t<1.7)requestAnimationFrame(step);else cv.remove()};
  requestAnimationFrame(step);
}

/* a long quote in a wide face gets a smaller size, so the header never changes height or clips */
function fitQuote(){
  const q=$('quote'),span=q.firstElementChild||q;q.style.fontSize=q.style.lineHeight='';let s=parseFloat(getComputedStyle(q).fontSize);
  while(span.offsetHeight>q.clientHeight&&s>10){s-=.5;q.style.fontSize=s+'px';q.style.lineHeight='1.3'}
}
new MutationObserver(()=>requestAnimationFrame(fitQuote)).observe($('quote'),{childList:true});
document.fonts.ready.then(fitQuote);
