/* Movement in The Study: a living banner on the theme's game, drifting pieces inside every game scene,
   themed bursts for a right answer, and a pour from the house on the results page. Loads last. */
const LIVE_CROP={gatsby:218,dracula:70,moby:205,austen:250,hemingway:215,bond:70,murakami:150,meridian:130,orwell:80,lot49:100,noise:30};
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
  const kind={gatsby:'Sparkling',dracula:'Red wine',moby:'Rum',austen:'Cocktail',hemingway:'Rum',bond:'Cocktail',murakami:'Whisky',meridian:'Tequila',orwell:'Gin',lot49:'Beer',noise:'Cider & ginger beer'}[fam()];
  const draw=t=>{c.save();pourFrame(c,t,lookNow(),kind,pc<50);c.restore()};
  if(calm()){draw(5);return}draw(0);animateCanvasInDialog(cv,draw);
}
let dressing=false;
new MutationObserver(()=>{if(dressing)return;dressing=true;queueMicrotask(()=>{dressing=false;
  liveBanner();
  parlour.querySelectorAll(SCENE_BOXES).forEach(dressScene);
  const ring=parlour.querySelector('.ring');if(ring)housePour(ring);
})}).observe(parlour,{childList:true,subtree:true});
