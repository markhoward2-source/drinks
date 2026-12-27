/* Movement in The Study: a living banner on the theme's game, drifting pieces inside every game scene,
   themed bursts for a right answer, and a pour from the house on the results page. Loads last. */
const LIVE_CROP={gatsby:218,dracula:70,moby:205,austen:250,hemingway:215,bond:70,murakami:150,meridian:130,orwell:80,lot49:100,noise:30,melway:150,lola:200};
function liveBanner(){
  const tile=parlour.querySelector('.tile.feature:not(.wordtile)'),img=tile?.querySelector('img');if(!img||calm())return;
  const f=fam(),show=SHOW[f];if(!show?.sky)return;
  const cv=document.createElement('canvas');cv.className='banner';cv.setAttribute('aria-hidden','true');img.replaceWith(cv);
  const W=360,H=270,r=Math.min(2,devicePixelRatio||1);cv.width=W*r;cv.height=H*r;const c=cv.getContext('2d');c.scale(r,r);
  const ink=css('--ink'),draw=t=>{c.save();c.clearRect(0,0,W,H);c.translate(0,-(LIVE_CROP[f]||100));show.sky(c,t,ink);c.restore()};
  draw(2.5);let began;animateCanvas(cv,t=>{began??=t;draw((2.5+t-began)%14)});
}
/* a few pieces drifting inside each game's picture */
const SCENE_BOXES='.crypt,.ocean,.water,.barx,.aisle,.felt,.table,.counter,.rig,.trail,.dossier,.dock,.stakes,.tray,.dark,.can,.band,.cards,.casks,.mixer';
function dressScene(box){
  if(calm()||box.dataset.alive||box.parentElement?.closest('[data-alive]'))return;box.dataset.alive=1;
  if(getComputedStyle(box).position==='static')box.style.position='relative';
  const cv=document.createElement('canvas');cv.className='motes';cv.setAttribute('aria-hidden','true');box.append(cv);let c,w,h;
  animateCanvasInDialog(cv,t=>{if(cv.clientWidth!==w||cv.clientHeight!==h){w=cv.clientWidth;h=cv.clientHeight;const r=Math.min(2,devicePixelRatio||1);cv.width=w*r;cv.height=h*r;c=cv.getContext('2d');c.scale(r,r)}
    if(!w||!h)return;const f=fam(),d=DRIFT[f]||DRIFT.gatsby;c.clearRect(0,0,w,h);
    for(let i=0;i<7;i++){const x=sfrac(sr(i,14)+t*d[0]/(w+40))*(w+40)-20+Math.sin(t+i)*d[2],y=sfrac(sr(i,16)+t*d[1]/(h+40))*(h+40)-20;c.save();c.globalAlpha=.22*sclamp(Math.sin(sclamp((y+20)/(h+40))*Math.PI)*1.5);c.translate(x,y);c.rotate(Math.sin(t*.8+i)*.5);(BIT[f]||BIT.gatsby)(c,i,t);c.restore()}});
}
function animateCanvasInDialog(cv,draw){
  let start,last=0;const step=now=>{if(!cv.isConnected)return;start??=now;if(now-last>32&&!document.hidden&&(cv.clientWidth||!cv.width)){last=now;draw((now-start)/1000)}requestAnimationFrame(step)};requestAnimationFrame(step);
}
/* right answer: a ring and the theme's own pieces */
burst=function(at,n=18){
  if(calm())return;const b=at.getBoundingClientRect(),x=b.left+b.width/2,y=b.top+b.height/2;
  const cv=document.createElement('canvas');cv.className='burst';cv.setAttribute('aria-hidden','true');parlour.append(cv);
  const w=innerWidth,h=innerHeight,r=Math.min(2,devicePixelRatio||1);cv.width=w*r;cv.height=h*r;const c=cv.getContext('2d');c.scale(r,r);
  const f=fam(),gold=css('--gold');let start;
  const step=now=>{if(!cv.isConnected)return;start??=now;const k=(now-start)/1000;c.clearRect(0,0,w,h);
    const q=sclamp(k/.55);if(q<1){c.globalAlpha=1-q;c.strokeStyle=gold;c.lineWidth=3*(1-q)+.5;c.beginPath();c.arc(x,y,14+sout(q)*90,0,TAU);c.stroke()}
    for(let i=0;i<n;i++){const a=i/n*TAU+sr(i,21),v=90+sr(i,22)*200,go=(1-Math.exp(-3.4*k))/3.4;c.save();c.globalAlpha=sclamp((1-k/1.1)*1.7);c.translate(x+Math.cos(a)*v*go,y+Math.sin(a)*v*go+170*k*k);c.rotate(a+k*(sr(i,23)*8-4));(BIT[f]||BIT.gatsby)(c,i,k);c.restore()}
    if(k<1.1)requestAnimationFrame(step);else cv.remove()};
  requestAnimationFrame(step);
};
/* results: the house pours a full one for a good round and leaves the glass waiting otherwise */
function housePour(ring){
  if(ring.parentElement.querySelector('.reward'))return;
  const pc=parseInt(ring.querySelector('.arc')?.getAttribute('stroke-dasharray'))||0;
  const cv=document.createElement('canvas');cv.className='reward';cv.setAttribute('role','img');cv.setAttribute('aria-label',pc>=50?'The house pours you one':'An empty glass, waiting');ring.before(cv);
  const r=Math.min(2,devicePixelRatio||1);cv.width=PW*r;cv.height=PH*r;const c=cv.getContext('2d');c.scale(r,r);
  const kind={gatsby:'Sparkling',dracula:'Red wine',moby:'Rum',austen:'Cocktail',hemingway:'Rum',bond:'Cocktail',murakami:'Whisky',meridian:'Tequila',orwell:'Gin',lot49:'Beer',noise:'Cider & ginger beer',melway:'Beer',lola:'Rum'}[fam()];
  const draw=t=>{c.save();pourFrame(c,t,lookNow(),kind,pc<50);c.restore()};
  if(calm()){draw(5);return}draw(0);animateCanvasInDialog(cv,draw);
}
let dressing=false;
new MutationObserver(()=>{if(dressing)return;dressing=true;queueMicrotask(()=>{dressing=false;
  liveBanner();
  parlour.querySelectorAll(SCENE_BOXES).forEach(dressScene);
  const ring=parlour.querySelector('.ring');if(ring)housePour(ring);
})}).observe(parlour,{childList:true,subtree:true});

/* the live creatures inside the games: the same whale and marlin as the Easter eggs */
function creature(w,h,cls,draw){
  const cv=document.createElement('canvas'),r=Math.min(2,devicePixelRatio||1),c=cv.getContext('2d');cv.width=w*r;cv.height=h*r;cv.className=cls;cv.setAttribute('aria-hidden','true');
  const paint=t=>{c.setTransform(r,0,0,r,0,0);c.clearRect(0,0,w,h);draw(c,t)};paint(0);
  if(!calm())requestAnimationFrame(()=>animateCanvasInDialog(cv,paint));
  return cv;
}
const gameWhale=()=>creature(370,150,'quarry',(c,t)=>{
  c.translate(150,78+Math.sin(t*1.6)*4);c.rotate(Math.sin(t*1.1)*.025);spermWhale(c,Math.sin(t*2.2)*.35,.18+.14*Math.sin(t*1.7));
  const k=(t%3.4)/1.3;if(k<1)for(let i=0;i<26;i++){const q=sfrac(k+sr(i,91));disc(c,-104+(sr(i,92)-.5)*44*q,-48-Math.sin(q*Math.PI*.6)*30*(.5+sr(i,93)),1+1.8*(1-q),`rgba(232,246,252,${.85*(1-q)*(1-k)})`)}
});
function reefFish(c,t,tone){
  const[top,mid,belly]=[['#1f5f8b','#54a7c4','#f1ead2'],['#8a3b24','#d9793f','#ffe9bd'],['#2f6a52','#66ad86','#eef2d4']][tone],wag=Math.sin(t*9+tone*2)*.34;
  c.save();c.translate(34,0);c.rotate(wag);c.fillStyle=top;c.fill(new Path2D('M0,-3C10,-6 18,-20 30,-22C25,-12 24,-6 20,0C24,6 25,12 30,22C18,20 10,6 0,3Z'));c.restore();
  c.fillStyle=top;c.fill(new Path2D('M-22,-20C-8,-34 14,-30 22,-12L0,-16Z'));
  c.fillStyle=vgrad(c,-22,22,top,mid,belly);c.fill(new Path2D('M-52,0C-40,-24 6,-30 38,-4L38,4C6,28 -38,24 -52,0Z'));
  c.strokeStyle='rgba(255,255,255,.28)';c.lineWidth=1;for(let i=0;i<4;i++){c.beginPath();c.arc(-22+i*13,0,11,-1,1);c.stroke()}
  c.strokeStyle='rgba(10,30,40,.55)';c.beginPath();c.arc(-38,1,14,-1.1,1.1);c.stroke();
  c.fillStyle=mid;c.save();c.translate(-22,6);c.rotate(.5+Math.sin(t*6)*.25);c.beginPath();c.ellipse(9,0,11,4.5,0,0,TAU);c.fill();c.restore();
  disc(c,-38,-5,4.6,'#fdfaf0');disc(c,-39,-5,2.7,'#0d1a20');disc(c,-40,-6,.9,'#fff');line(c,'rgba(10,30,40,.7)',1,-52,1,-45,3);
}
/* both face right, to match the way they swim */
const gameFish=k=>creature(200,96,'fishart',(c,t)=>{
  if(k%3){c.translate(100,48+Math.sin(t*2+k)*3);c.scale(-1.15,1.15);reefFish(c,t+k,k%3)}
  else{c.translate(86,52+Math.sin(t*2+k)*3);c.scale(-.66,.66);marlin(c,Math.sin(t*6+k)*.45,t)}
});
