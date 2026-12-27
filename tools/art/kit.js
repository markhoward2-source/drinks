/* drawing helpers for the illustrations (run once at build time, output is committed) */
const TAU=Math.PI*2;
let seed=7;const R=(a=0,b=1)=>{seed=(seed*16807)%2147483647;return a+(seed-1)/2147483646*(b-a)};
const P=d=>new Path2D(d);
const lg=(c,x1,y1,x2,y2,...s)=>{const g=c.createLinearGradient(x1,y1,x2,y2);s.forEach((v,i)=>g.addColorStop(i/(s.length-1),v));return g};
const rg=(c,x,y,r0,r1,...s)=>{const g=c.createRadialGradient(x,y,r0,x,y,r1);s.forEach((v,i)=>g.addColorStop(i/(s.length-1),v));return g};
const fill=(c,p,s,rule)=>{c.fillStyle=s;c.fill(typeof p==='string'?P(p):p,rule||'nonzero')};
const line=(c,p,s,w)=>{c.strokeStyle=s;c.lineWidth=w;c.lineCap=c.lineJoin='round';c.stroke(typeof p==='string'?P(p):p)};
const clip=(c,p,fn)=>{c.save();c.clip(typeof p==='string'?P(p):p);fn();c.restore()};
const dot=(c,x,y,r,s)=>{c.fillStyle=s;c.beginPath();c.arc(x,y,Math.max(.05,r),0,TAU);c.fill()};
const ell=(c,x,y,rx,ry,s,rot=0)=>{c.fillStyle=s;c.beginPath();c.ellipse(x,y,rx,ry,rot,0,TAU);c.fill()};
const at=(c,x,y,rot,fn,sc=1)=>{c.save();c.translate(x,y);c.rotate(rot);c.scale(sc,sc);fn();c.restore()};
/* tapered brush stroke along a cubic curve: the thing that stops shapes looking like blocks */
function brush(c,x0,y0,x1,y1,x2,y2,x3,y3,w0,w1,col,wm){
  const L=[],Rr=[];for(let i=0;i<=40;i++){const t=i/40,u=1-t;
    const x=u*u*u*x0+3*u*u*t*x1+3*u*t*t*x2+t*t*t*x3,y=u*u*u*y0+3*u*u*t*y1+3*u*t*t*y2+t*t*t*y3;
    const dx=3*u*u*(x1-x0)+6*u*t*(x2-x1)+3*t*t*(x3-x2),dy=3*u*u*(y1-y0)+6*u*t*(y2-y1)+3*t*t*(y3-y2),n=Math.hypot(dx,dy)||1;
    const w=(w0+(w1-w0)*t+(wm?Math.sin(t*Math.PI)*wm:0))/2;L.push([x-dy/n*w,y+dx/n*w]);Rr.push([x+dy/n*w,y-dx/n*w])}
  c.fillStyle=col;c.beginPath();[...L,...Rr.reverse()].forEach(([x,y],i)=>i?c.lineTo(x,y):c.moveTo(x,y));c.closePath();c.fill();
}
/* engraving lines clipped to a shape; width(t) thins them toward the light */
function hatch(c,shape,angle,gap,col,width,box,wob=0){
  const[x,y,w,h]=box,cx=x+w/2,cy=y+h/2,d=Math.hypot(w,h)/2;
  clip(c,shape,()=>{c.translate(cx,cy);c.rotate(angle);
    for(let v=-d;v<=d;v+=gap){const k=(v+d)/(2*d),W=typeof width==='function'?width(k):width;if(W<=0)continue;
      c.strokeStyle=col;c.lineWidth=W;c.beginPath();for(let u=-d;u<=d;u+=8){const yy=v+Math.sin(u*.05+v*.3)*wob;u===-d?c.moveTo(u,yy):c.lineTo(u,yy)}c.stroke()}});
}
function stipple(c,shape,box,n,col,r0=.35,r1=1,bias){const[x,y,w,h]=box;clip(c,shape,()=>{for(let i=0;i<n;i++){const px=R(x,x+w),py=R(y,y+h);if(bias&&R()>bias((px-x)/w,(py-y)/h))continue;dot(c,px,py,R(r0,r1),col)}})}
/* paper/print grain over whatever is already painted */
function grain(c,n,a=.12){c.save();c.setTransform(1,0,0,1,0,0);c.globalCompositeOperation='source-atop';const{width:w,height:h}=c.canvas;for(let i=0;i<n;i++){c.fillStyle=R()>.5?`rgba(255,255,255,${a})`:`rgba(0,0,0,${a})`;c.fillRect(R(0,w),R(0,h),R(1,3),R(1,3))}c.restore()}
const glow=(c,x,y,r,col)=>{const g=rg(c,x,y,0,r,col,col.replace(/[\d.]+\)$/,'0)'));dot(c,x,y,r,g)};
