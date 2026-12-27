/* one painted emblem per theme, 400 x 300 */
const HERO={};
const gold=(c,x1,y1,x2,y2)=>lg(c,x1,y1,x2,y2,'#7a5a1e','#f6e2a2','#b98d38','#fdf1c4','#8c6826');
/* deco champagne coupe before a sunburst */
HERO.gatsby=c=>{
  for(let i=0;i<=18;i++){const a=Math.PI+i/18*Math.PI,len=i%2?150:188;at(c,200,205,a,()=>fill(c,`M28 -1.2L${len} -5L${len+10} 0L${len} 5L28 1.2Z`,gold(c,28,0,len,0)))}
  for(const r of[64,74]){c.beginPath();c.arc(200,205,r,Math.PI,0);line(c,new Path2D(),'#000',0);c.strokeStyle=gold(c,120,140,280,200);c.lineWidth=r===64?3:1.2;c.beginPath();c.arc(200,205,r,Math.PI,0);c.stroke()}
  glow(c,200,135,95,'rgba(78,224,143,.55)');
  const bowl='M128 112C130 170 168 188 196 190L204 190C232 188 270 170 272 112Z';
  fill(c,bowl,'rgba(14,20,24,.82)');
  clip(c,bowl,()=>{fill(c,'M110 130Q155 122 200 131T290 128L290 200L110 200Z',lg(c,0,125,0,192,'#fff0b8','#e2ab3e','#8a5a14'));
    for(let i=0;i<70;i++){const x=R(140,260),y=R(136,186);c.strokeStyle='rgba(255,252,225,'+R(.4,.95)+')';c.lineWidth=.9;c.beginPath();c.arc(x,y,R(.8,2.8),0,TAU);c.stroke()}
    brush(c,142,118,146,150,160,170,182,182,7,1,'rgba(255,255,255,.55)')});
  line(c,bowl,gold(c,128,110,272,190),3.4);ell(c,200,112,72,7,'rgba(255,255,255,.10)');c.strokeStyle=gold(c,128,100,272,125);c.lineWidth=2.6;c.beginPath();c.ellipse(200,112,72,7,0,0,TAU);c.stroke();
  fill(c,'M196 189C198 215 196 232 192 248C186 256 164 259 150 262Q200 274 250 262C236 259 214 256 208 248C204 232 202 215 204 189Z',gold(c,150,190,250,268));
  for(let i=0;i<22;i++){const x=R(150,250),y=R(20,105),r=R(1.5,6);c.strokeStyle=gold(c,x-r,y-r,x+r,y+r);c.lineWidth=1.2;c.beginPath();c.arc(x,y,r,0,TAU);c.stroke();dot(c,x-r*.35,y-r*.35,r*.18,'#fff6d0')}
  for(const x of[96,304]){fill(c,`M${x} 268l8 -8 8 8 -8 8z`,gold(c,x,260,x+16,276))}
  for(const y of[266,272])line(c,`M112 ${y}H142M258 ${y}H290`,gold(c,112,y,290,y),1.6);
  grain(c,5000,.08);
};
/* a tower of coupes with champagne cascading */
HERO.champagne=c=>{
  glow(c,200,150,148,'rgba(246,214,130,.45)');
  const coupe=(x,y,s)=>at(c,x,y,0,()=>{const b='M-34 0C-33 24-14 32 0 32S33 24 34 0Z';
    fill(c,b,'rgba(255,250,235,.55)');clip(c,b,()=>fill(c,'M-40 7Q-18 3 0 8T40 6V40H-40Z',lg(c,0,6,0,32,'#ffe9a6','#d99a2b')));
    line(c,b,'#8c6826',1.7);c.strokeStyle='#8c6826';c.beginPath();c.ellipse(0,0,34,4,0,0,TAU);c.stroke();
    brush(c,-27,5,-25,19,-16,25,-6,28,4,.5,'rgba(255,255,255,.9)');
    fill(c,'M-2.5 32C-1 42-2 48-4 53Q-10 57-17 58H17Q10 57 4 53C2 48 1 42 2.500 32Z',gold(c,-17,32,17,58));},s);
  for(let row=0;row<4;row++)for(let i=0;i<=row;i++)coupe(200+(i-row/2)*72,62+row*57,1);
  for(let row=0;row<3;row++)for(let i=0;i<=row;i++)for(const s of[-1,1]){const x=200+(i-row/2)*72+s*30,y=64+row*57;
    brush(c,x,y,x+s*9,y+14,x+s*9,y+34,x+s*7,y+58,3.5,1,'rgba(240,190,70,.85)');for(let k=0;k<4;k++)dot(c,x+s*R(4,16),y+R(20,62),R(.8,2),'#e0a93a')}
  /* bottle pouring from above */
  at(c,282,28,-2.05,()=>{const bt='M-15 44C-15 26-7 22-6 8V-26H6V8C7 22 15 26 15 44V108Q15 114 9 114H-9Q-15 114-15 108Z';
    fill(c,bt,lg(c,-15,0,15,0,'#0e2b1d','#3f7a55','#123524','#0a1f14'));fill(c,'M-6.500-26H6.500V-6L4 2H-4L-6.500-6Z',gold(c,-6,-26,6,0));
    fill(c,'M-15 54H15V92H-15Z','#f4ead0');line(c,'M-11 60H11M-11 86H11',gold(c,-11,60,11,86),1.5);fill(c,'M0 65l8 8-8 8-8-8z',gold(c,-8,65,8,81));
    brush(c,-9,30,-10,60,-10,80,-9,108,3,1,'rgba(255,255,255,.35)')});
  brush(c,258,42,226,46,208,52,202,66,3,6,'#efbc45');for(let i=0;i<26;i++)dot(c,R(188,222),R(40,70),R(.6,2.4),'#f3cc6a');
  grain(c,4000,.07);
};
/* engraved castle on a crag under a great moon */
HERO.dracula=c=>{
  glow(c,252,92,90,'rgba(224,70,90,.5)');dot(c,252,92,62,rg(c,234,76,6,70,'#fdf3e2','#e8cfb4','#c99a86'));
  for(const[x,y,r]of[[236,70,11],[272,104,15],[240,118,7],[280,72,6],[258,86,4]]){dot(c,x,y,r,'rgba(150,90,80,.22)')}
  const crag='M20 300C40 270 78 266 92 236C104 214 118 220 130 196L150 188L262 188L276 204C292 214 290 232 312 242C338 256 350 282 384 300Z';
  fill(c,crag,lg(c,0,190,0,300,'#2b0d13','#0b0304'));
  for(let i=0;i<60;i++){const x=R(60,340),y=R(205,295);brush(c,x,y,x+R(-6,6),y+10,x+R(-10,10),y+22,x+R(-12,12),y+R(26,46),R(1,3),.2,'rgba(224,110,110,.28)')}
  const tower=(x,w,top,base,spire)=>{const body=`M${x-w/2} ${base}L${x-w/2+2} ${top}H${x+w/2-2}L${x+w/2} ${base}Z`;fill(c,body,lg(c,x-w/2,0,x+w/2,0,'#3a141b','#17070a','#0b0304'));
    for(let y=top+6;y<base;y+=7)line(c,`M${x-w/2+2} ${y}h${w*R(.2,.5)}`,'rgba(232,160,150,.22)',.8);
    fill(c,`M${x-w/2-4} ${top+2}Q${x-w/6} ${top-spire*.35} ${x} ${top-spire}Q${x+w/6} ${top-spire*.35} ${x+w/2+4} ${top+2}Z`,lg(c,x-w/2,0,x+w/2,0,'#511a24','#12050a'));
    line(c,`M${x} ${top-spire}v-9M${x-3} ${top-spire-6}h6`,'#1a070b',1.6);
    for(let y=top+14;y<base-14;y+=26){fill(c,`M${x-3} ${y+10}V${y+2}Q${x} ${y-4} ${x+3} ${y+2}V${y+10}Z`,'#ffb35c');glow(c,x,y+3,11,'rgba(255,150,70,.5)')}};
  tower(150,28,128,196,52);tower(252,24,146,194,40);tower(178,34,98,192,74);tower(222,20,120,192,56);
  const keep='M136 194V160h8v-7h9v7h10v-7h9v7h10v-7h9v7h10v-7h9v7h10v-7h9v7h10v-7h9v7h10v-7h9v7h8v34Z';fill(c,keep,'#14060a');
  for(let i=0;i<8;i++){fill(c,`M${146+i*14} 180v-9q3-5 6 0v9z`,i%3===1?'#ffb35c':'#3a141b')}
  brush(c,92,300,130,258,190,246,192,196,26,5,'#1c080d');for(let i=0;i<16;i++)line(c,`M${116+i*4.600} ${286-i*5.6}l14 3`,'rgba(232,160,150,.3)',1);
  const bat=(x,y,s,r)=>at(c,x,y,r,()=>fill(c,'M0 3C-3-1-4-6-3-9L0-6L3-9C4-6 3-1 0 3M-2-1C-10-12-22-10-30-2C-24-4-21-2-20 2C-16-2-12-1-11 4C-7 0-4 1-2 4ZM2-1C10-12 22-10 30-2C24-4 21-2 20 2C16-2 12-1 11 4C7 0 4 1 2 4Z','#12050a'),s);
  bat(86,86,1.1,-.2);bat(122,54,.7,.15);bat(318,156,.85,.3);bat(62,140,.55,0);bat(336,52,.6,-.3);
  grain(c,6000,.1);
};
/* engraved sperm whale breaching out of a lined sea */
const whaleBody=c=>{
  const body='M22 166C24 108 72 86 138 88C206 90 250 118 292 150C312 166 330 156 340 134C344 122 346 108 338 96C356 100 364 110 366 120C372 106 386 98 396 100C388 110 388 124 378 140C368 162 350 190 322 198C290 206 270 190 246 200C196 232 90 232 46 204C30 194 22 182 22 166Z';
  fill(c,body,lg(c,0,90,0,225,'#fbf7ea','#dfe2d6','#8ea3ad','#4d6676'));
  hatch(c,body,-.06,4.2,'rgba(12,34,54,.55)',k=>Math.max(0,(k-.46)*3.4),[20,80,380,160],2.2);
  hatch(c,body,1.1,5,'rgba(12,34,54,.35)',k=>Math.max(0,(k-.62)*3),[20,80,380,160],1.5);
  stipple(c,body,[22,88,370,130],900,'rgba(20,46,66,.5)',.4,1.1,(u,v)=>v*.6);
  line(c,body,'#0c2236',2.2);
  brush(c,30,182,70,196,112,190,152,166,1,1,'#0c2236',3.5);for(let i=0;i<13;i++){const x=40+i*8.500;line(c,`M${x} ${188+Math.sin(i*.25)*3-i*1.3}l1 6`,'#0c2236',1.6)}
  dot(c,128,158,7,'#f7f3e4');dot(c,128,158,4.600,'#0c2236');dot(c,126.500,156.500,1.4,'#fff');brush(c,115,152,122,144,136,144,143,152,.6,.6,'#0c2236',2.6);
  const fin='M172 196C180 222 206 242 232 244C218 228 214 212 214 196Z';fill(c,fin,lg(c,180,196,230,244,'#c9d2cc','#4d6676'));hatch(c,fin,.8,4,'rgba(12,34,54,.6)',1,[170,190,70,60]);line(c,fin,'#0c2236',2);
  for(let i=0;i<7;i++)brush(c,58+i*5,112+i*2,90+i*6,98+i*4,122+i*8,100+i*5,160+i*10,112+i*5,.3,.3,'rgba(12,34,54,.35)',1.4);
};
HERO.moby=c=>{
  at(c,6,20,-.07,()=>whaleBody(c),.94);
  for(let i=-3;i<=3;i++){brush(c,100,102,100+i*6,64,100+i*14,34,100+i*26,40+Math.abs(i)*12,5,.4,'#d9f0f6');for(let k=0;k<5;k++)dot(c,100+i*R(16,34),R(18,64),R(1,3),'#e8f7fb')}
  for(let row=0;row<5;row++){const y=218+row*18,col=['#2b6b86','#1f5873','#17465f','#10354c','#0a2438'][row];
    let d=`M-10 ${y}`;for(let x=-10;x<410;x+=52){const o=row%2*26;d+=`C${x+14+o} ${y-18} ${x+34+o} ${y-18} ${x+36+o} ${y-4}C${x+40+o} ${y+6} ${x+46+o} ${y+4} ${x+52+o} ${y}`}
    fill(c,d+'L440 310L-40 310Z',col);for(let x=-10;x<410;x+=52){const o=row%2*26;for(let k=0;k<3;k++)brush(c,x+6+o+k*4,y-2+k*4,x+18+o,y-13+k*5,x+30+o,y-13+k*5,x+34+o,y-3+k*4,.2,.2,'rgba(220,240,246,.6)',1.4)}}
  grain(c,6000,.1);
};
/* Regency wreath of roses around a decanter */
function leaf(c,x,y,r,s,col){at(c,x,y,r,()=>{const d='M0 0C8-9 24-11 34 0C24 11 8 9 0 0Z';fill(c,d,lg(c,0,-8,0,8,col,'#2f4a38'));line(c,'M2 0Q17-2 31 0','rgba(245,240,227,.65)',.9);for(let i=1;i<4;i++)line(c,`M${i*7} 0l6 -5M${i*7} 0l6 5`,'rgba(245,240,227,.4)',.6)},s)}
function rose(c,x,y,s){at(c,x,y,R(0,TAU),()=>{for(let ring=0;ring<4;ring++){const n=[6,5,4,3][ring],rr=20-ring*4.600;for(let i=0;i<n;i++){at(c,0,0,i/n*TAU+ring*.7,()=>{const d=`M0 0C${-rr*.9} ${-rr*.35} ${-rr*.7} ${-rr*1.15} 0 ${-rr}C${rr*.7} ${-rr*1.15} ${rr*.9} ${-rr*.35} 0 0Z`;fill(c,d,rg(c,0,0,0,rr*1.1,'#6e2638',['#c87184','#bd6276','#a94e63','#94495c'][ring],['#f0bcc4','#e6a5b0','#d68c9a','#c06c7e'][ring]));line(c,d,'rgba(110,38,56,.45)',.7)})}}dot(c,0,0,2.4,'#e8c36a')},s)}
HERO.austen=c=>{
  for(let i=0;i<34;i++){const a=i/34*TAU,x=200+Math.cos(a)*132,y=150+Math.sin(a)*122;leaf(c,x,y,a+Math.PI/2+R(-.7,.7),R(.75,1.1),i%2?'#8aa58a':'#6f8f72');
    if(i%2){line(c,`M${x} ${y}q${R(-20,20)} ${R(-20,20)} ${R(-22,22)} ${R(-22,22)}`,'#4d6b55',1)}}
  const dec='M186 92h28v6l-6 4v26c0 14 34 26 34 58v34q0 12-12 12h-60q-12 0-12-12v-34c0-32 34-44 34-58v-26l-6-4z';
  fill(c,dec,'rgba(255,253,246,.75)');clip(c,dec,()=>{fill(c,'M140 174q30-5 60 0t64 0V240H140Z',lg(c,0,170,0,232,'#c4586e','#6e2638'));for(let x=150;x<256;x+=11)line(c,`M${x} 176L${x+22} 232M${x+22} 176L${x} 232`,'rgba(255,245,235,.28)',1)});
  line(c,dec,'#4d6b55',2);dot(c,200,80,13,rg(c,195,75,1,15,'#fffdf6','#cfd9c9','#6f8f72'));line(c,'M194 90h12','#4d6b55',3);brush(c,172,180,166,196,166,210,172,224,5,1,'rgba(255,255,255,.75)');
  for(const[x,y,s]of[[84,80,1.1],[108,56,.75],[318,218,1.15],[292,244,.8],[70,212,.85],[330,86,.9]])rose(c,x,y,s);
  brush(c,150,262,176,280,224,250,250,262,.5,.5,'#94495c',4);brush(c,160,268,186,252,216,284,242,270,.4,.4,'#94495c',3);
  grain(c,4000,.07);
};
/* leaping marlin, woodcut style */
const marlinBody=c=>{
  const body='M6 112C40 106 70 100 98 92C128 62 190 52 240 70C272 82 298 100 318 108C332 88 350 70 372 58C366 82 356 104 342 118C356 134 366 156 374 182C352 168 332 148 316 132C286 146 240 166 180 158C142 154 110 138 92 116C66 116 36 116 6 112Z';
  const sail='M112 80C130 34 160 20 188 10C184 30 192 44 214 62C228 58 240 62 252 74C204 58 150 62 112 80Z';
  fill(c,sail,lg(c,0,10,0,80,'#2f7b8c','#123a48'));for(let i=0;i<10;i++)brush(c,122+i*13,76-Math.min(i,4)*3,134+i*11,56-i,150+i*8,36+i*2,184+i*4,16+i*5,2,.3,'rgba(234,221,189,.55)');line(c,sail,'#14222a',2);
  fill(c,body,lg(c,0,62,0,164,'#10303e','#1f5a6b','#6fa3ab','#f1e6c6','#fbf3da'));
  hatch(c,body,-.12,4,'rgba(16,30,38,.55)',k=>Math.max(0,(.46-k)*4),[0,50,380,140],1.5);
  for(let i=0;i<11;i++){const x=132+i*15;brush(c,x,70+Math.abs(i-4)*3,x+5,88,x+2,102,x-4,116,4.500,.5,'rgba(120,200,210,.55)')}
  brush(c,96,110,170,118,240,110,316,120,.4,.4,'rgba(16,40,52,.55)',3);stipple(c,body,[92,108,240,52],420,'rgba(50,70,70,.45)',.4,1,(u,v)=>v);
  line(c,body,'#14222a',2.2);
  for(const d of['M158 136C158 164 142 188 120 198C140 182 138 160 136 138Z','M242 156C252 170 256 186 250 198C268 182 266 164 264 150Z']){fill(c,d,'#17424f');line(c,d,'#14222a',1.6)}
  dot(c,118,100,8,'#f4ead1');dot(c,117,100,5,'#14222a');dot(c,115.500,98.500,1.6,'#fff');line(c,'M92 114Q112 118 128 108','#14222a',2);brush(c,142,88,156,104,154,124,140,140,.3,.3,'#14222a',3);
};
HERO.hemingway=c=>{
  for(let i=0;i<22;i++){at(c,286,96,i/22*TAU,()=>fill(c,'M58 -4L150 0L58 4Z','rgba(200,90,44,.5)'))}dot(c,286,96,52,rg(c,272,80,4,60,'#f7c56a','#e07a35','#a23c22'));
  at(c,14,62,.3,()=>at(c,0,0,-.62,()=>0));at(c,30,108,-.34,()=>marlinBody(c),.92);
  for(let row=0;row<4;row++){const y=232+row*19;let d=`M-10 ${y}`;for(let x=-10;x<420;x+=40)d+=`q20 ${row%2?-13:-17} 40 0`;fill(c,d+'L420 310H-10Z',['#4d8a96','#2f6f80','#245767','#173f4c'][row]);
    for(let x=0;x<400;x+=40)brush(c,x+4,y+1,x+12,y-6,x+22,y-7,x+30,y-2,.2,.2,'rgba(244,234,209,.75)',2)}
  for(let i=0;i<60;i++){const x=R(215,320),y=R(180,245);brush(c,268,238,(268+x)/2,y-24,x,y-6,x,y,2.5,.2,'rgba(244,238,215,.55)');dot(c,x,y,R(.8,2.6),'#fbf5e0')}
  for(const[x,y,s]of[[60,52,1],[96,34,.7],[140,62,.55]])at(c,x,y,0,()=>{brush(c,-22,-4,-14,-14,-6,-8,0,0,.5,3,'#2b2118');brush(c,0,0,6,-8,14,-14,22,-4,3,.5,'#2b2118')},s);
  grain(c,7000,.11);
};
/* martini glass with a fan of cards and chips */
function card(c,rank,suit,red){fill(c,'M-30 -46Q-30 -52 -24 -52H24Q30 -52 30 -46V46Q30 52 24 52H-24Q-30 52 -30 46Z',lg(c,-30,-52,30,52,'#fffdf7','#e4ddcc'));line(c,'M-24 -45H24V45H-24Z','#c9a04c',1);
  c.fillStyle=red?'#a5202f':'#121216';c.textAlign='center';c.font='700 16px Georgia';c.fillText(rank,-19,-31);c.font='15px Georgia';c.fillText(suit,-19,-16);c.font='40px Georgia';c.fillText(suit,3,14)}
function chip(c,x,y,col,sq=.42){for(let k=3;k>=0;k--){ell(c,x,y-k*6+18,26,26*sq,'#08080a');ell(c,x,y-k*6+15,26,26*sq,col);for(let i=0;i<8;i++){c.strokeStyle='#f2efe8';c.lineWidth=4;c.beginPath();c.ellipse(x,y-k*6+15,23,23*sq,0,i*TAU/8,i*TAU/8+.28);c.stroke()}c.strokeStyle='rgba(255,255,255,.55)';c.lineWidth=1;c.beginPath();c.ellipse(x,y-k*6+15,14,14*sq,0,0,TAU);c.stroke()}}
HERO.bond=c=>{
  glow(c,200,150,148,'rgba(214,177,92,.35)');
  [['10','♠'],['J','♠'],['Q','♠'],['K','♠'],['A','♠']].forEach(([r,s],i)=>at(c,200,292,(i-2)*.33,()=>{c.translate(0,-148);c.shadowColor='rgba(0,0,0,.6)';c.shadowBlur=14;card(c,r,s,false)}));
  const v='M126 84H274L204 170Q200 174 196 170Z';fill(c,v,'rgba(226,236,240,.28)');
  clip(c,v,()=>{fill(c,'M110 104H290V180H110Z',lg(c,0,104,0,172,'rgba(236,246,230,.92)','rgba(170,196,170,.85)'));brush(c,146,96,160,120,176,142,192,162,6,1,'rgba(255,255,255,.75)')});
  line(c,v,lg(c,126,84,274,170,'#fff','#8c9296','#fff','#70767a'),2.6);
  c.strokeStyle='#e8ecee';c.lineWidth=2.2;c.beginPath();c.ellipse(200,84,74,6,0,0,TAU);c.stroke();
  fill(c,'M197 171C199 200 198 228 195 244Q190 252 160 258Q200 268 240 258Q210 252 205 244C202 228 201 200 203 171Z',lg(c,160,0,240,0,'#6e7478','#f4f7f8','#8c9296','#e8ecee','#60666a'));
  line(c,'M238 62L188 132','#c9a04c',2);for(const[x,y]of[[196,120],[207,106]]){ell(c,x,y,9,11,rg(c,x-3,y-4,1,12,'#c6d46a','#6f7f24','#3c4712'),.6);dot(c,x+2,y-3,2.400,'#b8303e')}
  chip(c,82,238,'#b8303e');chip(c,318,246,'#1d5c46');chip(c,292,266,'#c9a04c');
  grain(c,4000,.08);
};
/* a white cat on a spinning record under two moons */
const catShape=(c,col)=>{
  brush(c,58,112,18,112,6,72,24,44,15,7,col,3);
  fill(c,'M54 122C42 92 62 66 100 64C126 62 146 70 160 66C166 58 168 50 170 40C172 32 176 24 178 14C186 20 192 26 196 30C202 28 208 28 214 29C220 22 228 16 236 12C236 24 238 34 236 42C242 52 242 66 230 76C222 82 212 84 204 86C198 98 196 110 196 130C196 138 198 144 206 148Q200 154 190 150C182 148 182 138 180 128C178 116 176 108 172 102C152 108 126 108 108 104C104 116 100 126 100 134C100 142 104 146 110 148Q104 154 94 151C86 148 86 140 88 130C88 122 86 116 82 112C74 120 70 128 70 136C70 142 74 146 80 149Q72 154 64 150C56 146 58 136 60 128Z',col);
  brush(c,98,72,122,66,146,78,166,72,.2,.2,'rgba(120,130,170,.35)',5);brush(c,74,86,66,100,68,112,76,122,.3,.3,'rgba(120,130,170,.35)',5);
  fill(c,'M181 21L187 31L180 37Z','#e8a7ad');fill(c,'M233 19L233 32L225 28Z','#e8a7ad');
  for(const x of[198,221]){ell(c,x,48,5.500,4.300,'#f0c75e',-.1);ell(c,x,48,1.5,4,'#101a33')}
  fill(c,'M207 57h7l-3.500 4z','#c9646e');line(c,'M210.500 61q-3 5-8 3M210.500 61q3 5 8 3','#7a6a80',1.1);
  for(const s of[-1,1])for(let i=0;i<3;i++)brush(c,210+s*9,60+i*3,210+s*20,58+i*5,210+s*30,56+i*8,210+s*40,58+i*10,1,.2,'#cfd5ee');
};
HERO.murakami=c=>{
  dot(c,86,70,34,rg(c,74,58,4,40,'#fff2c4','#f0c75e','#c99a34'));glow(c,86,70,70,'rgba(240,199,94,.3)');dot(c,322,56,18,rg(c,316,50,2,22,'#d8f4dc','#9fd6a8','#5f9a70'));
  for(const[x,y,r]of[[76,62,6],[98,82,8],[92,56,3]])dot(c,x,y,r,'rgba(150,110,30,.2)');
  for(let i=0;i<90;i++)dot(c,R(0,400),R(0,180),R(.4,1.3),'rgba(238,240,250,'+R(.3,.9)+')');
  ell(c,200,244,158,44,'#05070f');ell(c,200,236,158,44,lg(c,42,0,358,0,'#0c0e18','#2b3047','#07080f','#242a40','#0c0e18'));
  for(let r=.96;r>.4;r-=.045){c.strokeStyle=`rgba(190,200,240,${R(.07,.2)})`;c.lineWidth=.8;c.beginPath();c.ellipse(200,236,158*r,44*r,0,0,TAU);c.stroke()}
  ell(c,200,236,52,14.500,'#e2797f');ell(c,200,236,4,1.4,'#0c0e18');
  at(c,66,82,0,()=>catShape(c,lg(c,30,10,200,160,'#ffffff','#e6e9f8','#b9c0e0')),1.04);
  line(c,'M370 196L322 214L298 230','#c8cde2',4);fill(c,'M290 226l16 -4 4 10 -16 6z','#e8ecf8');dot(c,370,196,9,'#8b90a8');
  for(const[x,y,s]of[[336,130,24],[362,100,18],[44,158,20]]){c.fillStyle='#f0c75e';c.font=s+'px Georgia';c.fillText('♪',x,y)}
  grain(c,4000,.07);
};
/* rider against a huge sun, dry-brush desert */
const riderShape=(c,col)=>{
  brush(c,108,96,80,92,62,112,56,156,16,1,col,6);brush(c,106,98,88,104,78,124,76,150,8,.5,col);
  fill(c,'M100 98C108 80 134 80 154 88C174 92 186 88 196 74C204 62 212 46 224 38L226 24L233 36L238 27L239 40C248 48 258 66 268 80C272 88 264 94 256 90C248 86 240 78 232 72C226 84 224 100 214 114C204 126 194 128 180 126C160 132 134 132 118 124C106 120 98 110 100 98Z',col);
  for(let i=0;i<8;i++)brush(c,224-i*3.400,38+i*5,210-i*4,40+i*7,202-i*4,48+i*7,196-i*5,58+i*7,4,.3,col);
  const leg=(a,b,d,e,f,g)=>{brush(c,a,b,a,b+10,d,e-10,d,e,13,6,col);brush(c,d,e,d,e+8,f,g-10,f,g,6,4,col);fill(c,`M${f-5} ${g-2}h10l3 8h-14z`,col)};
  leg(118,114,104,142,112,170);leg(132,118,142,146,130,172);leg(196,112,210,138,200,170);leg(206,104,234,120,226,146);
  fill(c,'M150 90C148 66 152 50 164 46C176 46 182 60 182 72L176 76L172 68L174 92Z',col);dot(c,166,38,9,col);
  fill(c,'M144 33C154 36 178 36 190 31C188 28 180 28 176 28C176 16 172 12 166 14C159 13 156 18 156 28C152 29 146 30 144 33Z',col);
  brush(c,166,82,172,104,188,106,186,128,11,5,col);brush(c,170,62,186,70,198,74,212,66,7,4,col);line(c,'M212 66Q226 62 250 84',col,1.5);brush(c,154,58,136,66,128,80,134,96,4,1,col,8);line(c,'M132 92L192 40',col,3);
};
HERO.meridian=c=>{
  dot(c,200,130,108,lg(c,0,22,0,240,'#ffd27a','#ff7a2c','#c22d14','#6b1406'));
  for(let i=0;i<9;i++){const y=132+i*i*1.3;c.save();c.globalCompositeOperation='destination-out';fill(c,`M60 ${y}Q200 ${y-4} 340 ${y}v${1+i*.55}Q200 ${y-2+i*.55} 60 ${y+1+i*.55}z`,'#000');c.restore()}
  fill(c,'M0 226L30 224L48 188L96 186L112 224L150 228L168 212L196 212L214 230H260L280 200L292 196L330 198L346 228L400 232V300H0Z',lg(c,0,188,0,260,'#4a170b','#1c0a05'));
  fill(c,'M0 262C70 246 130 272 210 258C280 246 340 262 400 254V300H0Z',lg(c,0,248,0,300,'#2a0f07','#0d0503'));
  at(c,66,78,0,()=>riderShape(c,'#140703'),.98);
  for(let i=0;i<140;i++){const x=R(10,390),y=R(252,296);brush(c,x,y,x+R(-3,3),y-4,x+R(-6,6),y-7,x+R(-9,9),y-R(5,14),1.8,.2,'#0b0402')}
  const cactus=(x,y,s)=>at(c,x,y,0,()=>{brush(c,0,0,-1,-26,1,-48,0,-70,12,9,'#140703');brush(c,0,-28,-18,-28,-18,-34,-18,-52,8,6,'#140703');brush(c,1,-40,18,-40,17,-46,17,-62,7,5,'#140703');dot(c,0,-70,4.500,'#140703');dot(c,-18,-52,3,'#140703');dot(c,17,-62,2.5,'#140703')},s);
  cactus(40,262,1);cactus(360,252,.75);
  for(const[x,y,s]of[[70,56,.8],[106,40,.55],[330,72,.7]])at(c,x,y,0,()=>{brush(c,-24,4,-16,-10,-6,-6,0,0,.5,4,'#2a0a04');brush(c,0,0,6,-8,16,-12,24,2,4,.5,'#2a0a04')},s);
  grain(c,8000,.12);
};
/* constructivist poster eye */
HERO.orwell=c=>{
  for(let i=0;i<24;i++)if(i%2)at(c,200,150,i/24*TAU,()=>fill(c,'M0 0L260 -34L260 34Z','#a8131a'));
  dot(c,200,150,118,'#e9e7e0');c.strokeStyle='#151515';c.lineWidth=9;c.beginPath();c.arc(200,150,118,0,TAU);c.stroke();c.lineWidth=2;c.beginPath();c.arc(200,150,106,0,TAU);c.stroke();
  const eye='M92 150C130 92 186 80 200 82C236 84 282 108 310 150C272 204 228 218 200 218C160 216 120 196 92 150Z';
  fill(c,eye,rg(c,200,150,10,120,'#fffefa','#ece8dc','#b9b4a6'));
  clip(c,eye,()=>{dot(c,200,150,54,rg(c,200,150,8,56,'#e23a3a','#a8131a','#5c060b'));for(let i=0;i<60;i++)at(c,200,150,i/60*TAU,()=>line(c,`M26 0L${R(38,52)} 0`,'rgba(255,220,210,.45)',1.1));dot(c,200,150,24,'#0c0c0c');dot(c,216,135,9,'#fff');dot(c,190,162,3.500,'rgba(255,255,255,.6)');
    fill(c,'M92 150C130 92 186 80 200 82C236 84 282 108 310 150C272 112 236 108 200 108C160 108 124 118 92 150Z','rgba(21,21,21,.28)')});
  brush(c,84,152,128,74,268,74,318,152,3,3,'#151515',13);brush(c,92,150,140,228,258,230,310,150,2,2,'#151515',5);
  for(let i=0;i<9;i++){const t=(i+.5)/9,x=100+t*200,y=150-Math.sin(t*Math.PI)*62;brush(c,x,y,x+(t-.5)*10,y-9,x+(t-.5)*22,y-16,x+(t-.5)*34,y-20,5,.4,'#151515')}
  brush(c,104,108,152,48,252,48,298,108,4,4,'#151515',16);
  stipple(c,P('M0 0H400V300H0Z'),[0,0,400,300],2600,'rgba(21,21,21,.5)',.5,1.3,(u,v)=>Math.max(0,v-.45));
  grain(c,6000,.12);
};
/* sixties poster: muted brass post horn inside warped rings */
const hornShape=c=>{
  const brass=lg(c,70,60,330,220,'#8a5a10','#ffe39a','#c58a22','#fff0bd','#8a5a10');
  const tube=(w,col)=>{line(c,'M112 150C112 92 204 92 204 150S112 208 112 150',col,w);line(c,'M60 150C90 150 96 150 118 150C160 146 210 150 268 146',col,w)};
  tube(22,'#2a1c3c');tube(16,brass);tube(3,'rgba(255,255,255,.55)');
  const bell='M262 134C290 130 318 108 340 78C352 108 354 188 340 222C318 190 292 164 262 160Z';fill(c,bell,brass);line(c,bell,'#2a1c3c',3);
  ell(c,343,150,13,72,lg(c,330,80,356,220,'#4a2a08','#8a5a10','#2a1c3c'));c.strokeStyle='#ffe39a';c.lineWidth=2.5;c.beginPath();c.ellipse(343,150,13,72,0,0,TAU);c.stroke();
  for(const x of[124,150]){fill(c,`M${x} 138h9v24h-9z`,brass);line(c,`M${x} 138h9v24h-9z`,'#2a1c3c',1.5)}
  fill(c,'M62 139C50 139 42 134 36 134V166C42 166 50 161 62 161Z',brass);line(c,'M62 139C50 139 42 134 36 134V166C42 166 50 161 62 161Z','#2a1c3c',2.5);
  brush(c,272,142,298,136,316,120,334,96,6,1,'rgba(255,255,255,.7)');
};
HERO.lot49=c=>{
  clip(c,P('M200 8C296 8 372 70 372 150S296 292 200 292S28 230 28 150S104 8 200 8Z'),()=>{
    for(let r=240;r>10;r-=17){const col=['#76298a','#c65312','#e8a62c','#f3e7c3','#b8356c'][((r/17)|0)%5];c.beginPath();for(let i=0;i<=120;i++){const a=i/120*TAU,rr=r+Math.sin(a*7+r*.11)*9;const x=200+Math.cos(a)*rr*1.15,y=150+Math.sin(a)*rr*.86;i?c.lineTo(x,y):c.moveTo(x,y)}c.fillStyle=col;c.fill()}});
  c.shadowColor='rgba(42,28,60,.6)';c.shadowBlur=12;c.shadowOffsetY=6;at(c,3,0,0,()=>hornShape(c));c.shadowColor='transparent';
  for(const[x,y,r]of[[70,66,-.3],[314,44,.25],[96,238,.2],[292,244,-.2]])at(c,x,y,r,()=>{fill(c,'M-24-16h48v32h-48z','#fbf3d9');line(c,'M-24-16h48v32h-48zM-24-16L0 3L24-16M-24 16L-6-1M24 16L6-1','#2a1c3c',2);dot(c,0,5,4.500,'#c65312')});
  grain(c,5000,.1);
};
/* supermarket shelf under the billowing cloud */
function billow(c,puffs,a,b){
  const all=new Path2D(),edge=[];for(const[x,y,r]of puffs){all.moveTo(x+r,y);all.arc(x,y,r,0,TAU);for(let i=0;i<14;i++){const g=i/14*TAU+R(-.2,.2),rr=r*R(.16,.34),px=x+Math.cos(g)*r*.9,py=y+Math.sin(g)*r*.9;edge.push([px,py,rr]);all.moveTo(px+rr,py);all.arc(px,py,rr,0,TAU)}}
  const ys=puffs.flatMap(p=>[p[1]-p[2],p[1]+p[2]]);
  fill(c,all,lg(c,0,Math.min(...ys),0,Math.max(...ys),a,b));
  clip(c,all,()=>{for(const[x,y,r]of[...puffs,...edge]){dot(c,x-r*.18,y-r*.3,r,rg(c,x-r*.35,y-r*.5,0,r*1.05,'rgba(225,240,235,.34)','rgba(225,240,235,.06)','rgba(225,240,235,0)'));
      dot(c,x+r*.15,y+r*.45,r*.9,rg(c,x+r*.15,y+r*.55,0,r*.9,'rgba(8,20,22,.3)','rgba(8,20,22,0)'))}
    for(let i=0;i<puffs.length*5;i++){const[x,y,r]=puffs[i%puffs.length];brush(c,x-r*R(.2,.8),y+r*R(-.6,.6),x,y-r*R(.2,.9),x+r*.4,y+r*R(-.6,.3),x+r*R(.3,.8),y+r*R(-.3,.5),.3,.3,'rgba(230,244,238,.14)',R(2,6))}});
}
HERO.noise=c=>{
  billow(c,[[120,92,34],[158,66,44],[212,58,52],[262,78,40],[296,104,28],[96,116,22],[180,100,40],[236,108,36],[142,112,30]],'#8ea6a0','#26393a');
  glow(c,236,66,56,'rgba(194,47,92,.65)');
  const can=(x,y,w,h,a,b,label)=>{fill(c,`M${x} ${y+5}Q${x+w/2} ${y+11} ${x+w} ${y+5}V${y+h-4}Q${x+w/2} ${y+h+3} ${x} ${y+h-4}Z`,lg(c,x,0,x+w,0,b,a,b));ell(c,x+w/2,y+5,w/2,4.500,lg(c,x,0,x+w,0,'#8e9a9a','#f4f8f8','#8e9a9a'));
    fill(c,`M${x} ${y+h*.34}Q${x+w/2} ${y+h*.34+6} ${x+w} ${y+h*.34}V${y+h*.72}Q${x+w/2} ${y+h*.72+6} ${x} ${y+h*.72}Z`,'rgba(255,255,255,.9)');c.fillStyle=b;c.textAlign='center';c.font='700 9px Arial';c.fillText(label,x+w/2,y+h*.57+3)};
  const bottle=(x,y,a,b)=>{const d=`M${x+8} ${y}h10v14c0 6 8 9 8 18v38q0 4-4 4h-18q-4 0-4-4v-38c0-9 8-12 8-18z`;fill(c,d,lg(c,x,0,x+26,0,b,a,b));fill(c,`M${x} ${y+40}h26v18h-26z`,'#f3f6f5');fill(c,`M${x+8} ${y-3}h10v6h-10z`,'#c22f5c');brush(c,x+5,y+32,x+4,y+44,x+4,y+58,x+5,y+68,2.5,1,'rgba(255,255,255,.5)')};
  const shelf=y=>{fill(c,`M36 ${y}H364V${y+9}H36Z`,lg(c,0,y,0,y+9,'#e8efed','#8fa29e'));for(let x=50;x<350;x+=40){fill(c,`M${x} ${y+1.500}h24v6h-24z`,'#fff');for(let k=0;k<9;k++)fill(c,`M${x+3+k*2} ${y+2.500}h${k%3?1:.5}v4h-${k%3?1:.5}z`,'#111')}};
  ['#0d6d62','#c22f5c','#2b5d8a','#caa02c','#0d6d62','#c22f5c','#2b5d8a','#caa02c'].forEach((col,i)=>{if(i%3===2)bottle(48+i*39,130,col,'#10242a');else can(46+i*39,160,30,48,col,'#10242a',['SODA','BEER','CIDER','TONIC'][i%4])});
  shelf(208);
  ['#caa02c','#2b5d8a','#c22f5c','#0d6d62','#caa02c','#2b5d8a','#c22f5c','#0d6d62'].forEach((col,i)=>{if(i%3===0)bottle(48+i*39,214,col,'#10242a');else can(46+i*39,244,30,48,col,'#10242a',['ALE','GIN','RUM','LAGER'][i%4])});
  shelf(292);
  grain(c,5000,.1);
};
HERO.melway=c=>{
  const card='M40 46L150 28L250 52L360 30V250L250 272L150 248L40 270Z';c.shadowColor='rgba(40,30,0,.35)';c.shadowBlur=14;c.shadowOffsetY=8;fill(c,card,'#fbf5de');c.shadowColor='transparent';
  clip(c,card,()=>{for(let i=0;i<14;i++)fill(c,`M${R(40,330)} ${R(30,240)}h${R(24,60)}v${R(18,40)}h-${R(24,60)}z`,'#c2df9c');line(c,'M30 210C110 160 190 260 370 170','#8cc7e6',20);
    for(let x=48;x<360;x+=26){line(c,`M${x} 20L${x+R(-10,10)} 280`,'#8d8a72',5);line(c,`M${x} 20L${x+R(-10,10)} 280`,'#fff',3)}for(let y=52;y<270;y+=28){line(c,`M30 ${y}L370 ${y+R(-9,9)}`,'#8d8a72',5);line(c,`M30 ${y}L370 ${y+R(-9,9)}`,'#fff',3)}
    for(const[d,col]of[['M30 108C130 92 230 138 370 118','#f0a019'],['M224 20C210 110 236 180 226 280','#e4512f']]){line(c,d,'#7a5a18',11);line(c,d,col,8)}
    c.setLineDash([11,8]);line(c,'M76 228V170H150V136H232V90H300','#c22a1c',6);c.setLineDash([])});
  for(const x of[150,250]){fill(c,`M${x-9} 28h18v244h-18z`,lg(c,x-9,0,x+9,0,'rgba(90,70,20,0)','rgba(90,70,20,.22)','rgba(255,255,255,.28)','rgba(90,70,20,0)'))}
  line(c,card,'#5a5236',2);fill(c,'M300 90C282 68 284 48 300 48C316 48 318 68 300 90Z','#c22a1c');dot(c,300,62,6,'#fff');dot(c,76,228,7,'#1b6a9a');dot(c,76,228,3,'#fff');grain(c,6000,.1);
};
HERO.lola=c=>{
  dot(c,200,150,134,rg(c,200,120,10,140,'#2c5260','#162830','rgba(18,23,27,0)'));
  ell(c,200,258,150,18,'rgba(0,0,0,.4)');
  fill(c,'M96 214V128Q96 100 126 98H250Q272 98 286 122L308 158Q326 164 326 178V214Z',lg(c,0,98,0,216,'#ffab52','#ee7a22','#a04a0e'));line(c,'M96 214V128Q96 100 126 98H250Q272 98 286 122L308 158Q326 164 326 178V214Z','#4a2206',3);
  for(const[x,w]of[[110,44],[160,44],[210,40]]){fill(c,`M${x} 112h${w}v34h-${w}z`,lg(c,x,112,x+w,146,'#48646e','#131c22'));line(c,`M${x+7} 119h14`,'rgba(255,255,255,.4)',2)}
  fill(c,'M258 112H268L294 146H258Z','#24363e');line(c,'M98 164H322','#f8e8c8',5);dot(c,320,178,5,'#ffe9a0');
  stipple(c,P('M96 170H326V214H96Z'),[96,170,230,44],500,'rgba(100,40,8,.5)',.6,2.4);
  for(const x of[136,278]){fill(c,`M${x-28} 240Q${x-34} 200 ${x} 204Q${x+34} 200 ${x+28} 240Q${x} 246 ${x-28} 240Z`,'#121212');dot(c,x,226,11,'#8d8f8a');dot(c,x,226,4,'#2a2c28')}
  line(c,'M52 214L40 258M76 214L90 258','#4a361c',6);ell(c,64,158,42,62,lg(c,22,0,106,0,'#6a4a1c','#f0d48a','#8a6428'));ell(c,64,158,34,54,lg(c,0,104,0,212,'#c9e0e6','#4b6a78','#1f313c'));
  line(c,'M76 124C54 122 48 140 50 150L40 166L52 170L50 180L56 184C56 196 68 198 76 194','#fff8ea',3);dot(c,58,150,2.6,'#fff8ea');line(c,'M76 124C96 132 92 158 86 174C94 188 90 200 92 204','#fff8ea',3);
  dot(c,330,56,16,'#eef2e4');for(let i=0;i<40;i++)dot(c,R(30,370),R(14,88),R(.5,1.5),'rgba(232,240,255,.8)');grain(c,5000,.1);
};
/* figures that move inside the Easter eggs, drawn in the egg's own 360 x 640 coordinates: [x, y, w, h, draw] */
function swell(c,y,h,col,foam,o){let d=`M-80 ${y}`;for(let x=-80;x<440;x+=60)d+=`C${x+16+o} ${y-24} ${x+40+o} ${y-22} ${x+40+o} ${y-7}C${x+44+o} ${y+5} ${x+54+o} ${y+4} ${x+60} ${y}`;
  fill(c,d+`V${y+h}H-80Z`,lg(c,0,y-20,0,y+h,col[0],col[1]));
  for(let x=-80;x<440;x+=60){for(let k=0;k<4;k++)brush(c,x+4+o+k*5,y-2+k*5,x+18+o,y-17+k*6,x+36+o,y-17+k*6,x+40+o,y-6+k*5,.2,.2,foam,1.7-k*.3);
    for(let k=0;k<5;k++)dot(c,x+o+R(30,48),y-R(6,22),R(.6,2),foam)}}
const vulture=c=>{fill(c,'M0 2C-4-3-10-7-18-8C-24-9-30-5-36 1C-31-2-28-1-27 2C-23-1-20 0-19 3C-15 0-11 1-9 4C-6 2-3 3 0 8C3 3 6 2 9 4C11 1 15 0 19 3C20 0 23-1 27 2C28-1 31-2 36 1C30-5 24-9 18-8C10-7 4-3 0 2Z','#150804')};
const batShape=c=>{const d='M0 6C-3 2-6-6-4-13L0-8L4-13C6-6 3 2 0 6ZM-3-3C-12-20-32-20-46-6C-37-9-32-5-32 2C-26-5-20-3-18 4C-13-2-8-1-5 6C-4 2-3 0-3-3ZM3-3C12-20 32-20 46-6C37-9 32-5 32 2C26-5 20-3 18 4C13-2 8-1 5 6C4 2 3 0 3-3Z';
  fill(c,d,lg(c,0,-18,0,8,'#7a2432','#16060a'));line(c,d,'#e8707c',.7);for(const s of[-1,1])for(const[x,y]of[[18,4],[32,2],[46,-6]])line(c,`M${s*3} -4Q${s*x*.6} ${-16} ${s*x} ${y}`,'rgba(232,112,124,.55)',.7);
  dot(c,-1.6,-5,.9,'#ffdf9a');dot(c,1.6,-5,.9,'#ffdf9a')};
const rays=(c,x,y,n,r0,r1,col,half=.45)=>{for(let i=0;i<n;i++)at(c,x,y,i/n*TAU,()=>{const a=TAU/n*half;fill(c,`M${r0} 0L${r1*Math.cos(a)} ${-r1*Math.sin(a)}L${r1*Math.cos(a)} ${r1*Math.sin(a)}Z`,col)})};
const envelope=c=>{c.shadowColor='rgba(20,10,35,.45)';c.shadowBlur=5;c.shadowOffsetY=3;fill(c,'M-26-17h52v34h-52z',lg(c,-26,-17,26,17,'#fffaf0','#e8d7a6'));c.shadowColor='transparent';
  line(c,'M-26 17L-5-1M26 17L5-1','#b39654',.8);fill(c,'M-26-17L0 5L26-17Z',lg(c,0,-17,0,5,'#f3e3b4','#fbf3d9'));line(c,'M-26-17h52v34h-52zM-26-17L0 5L26-17','#2a1c3c',1.4);dot(c,0,5,5.5,rg(c,-2,3,0,7,'#f08a3c','#c65312','#7c2e06'));line(c,'M-2 3q4 0 1 4','#ffd2a8',.8);
  fill(c,'M13-13h9v10h-9z','#76298a');line(c,'M13-13h9v10h-9z','#fff',.6)};
const wheel=c=>{for(let i=5;i>0;i--)ell(c,0,i*1.6,112,112,'rgba(0,0,0,.14)');
  dot(c,0,0,112,rg(c,-40,-40,10,160,'#7a4a20','#3a1f0c','#1a0d05'));c.strokeStyle=lg(c,-112,-112,112,112,'#7a5a1e','#fdf1c4','#8c6826','#f6e2a2','#7a5a1e');c.lineWidth=5;c.beginPath();c.arc(0,0,110,0,TAU);c.stroke();c.lineWidth=2;c.beginPath();c.arc(0,0,96,0,TAU);c.stroke();
  const num=[0,32,15,19,4,21,2,25,17,34,6,27,13,36,11,30,8,23,10,5,24,16,33,1,20,14,31,9,22,18,29,7,28,12,35,3,26];
  num.forEach((n,i)=>at(c,0,0,i/37*TAU,()=>{const a=TAU/74;c.fillStyle=i===0?'#1d7a4a':i%2?'#b3202f':'#121215';c.beginPath();c.arc(0,0,94,-Math.PI/2-a,-Math.PI/2+a);c.arc(0,0,66,-Math.PI/2+a,-Math.PI/2-a,true);c.fill();line(c,`M${-94*Math.sin(a)} ${-94*Math.cos(a)}L${-66*Math.sin(a)} ${-66*Math.cos(a)}`,'#d6b15c',.8);c.fillStyle='#fff';c.font='700 7px Georgia';c.textAlign='center';c.fillText(n,0,-83)}));
  dot(c,0,0,66,rg(c,-18,-22,4,74,'#a5702f','#4a2a10','#1a0d05'));rays(c,0,0,12,20,64,'rgba(214,177,92,.28)',.3);
  for(const r of[66,50]){c.strokeStyle='#d6b15c';c.lineWidth=1.4;c.beginPath();c.arc(0,0,r,0,TAU);c.stroke()}
  for(let i=0;i<4;i++)at(c,0,0,i*Math.PI/2,()=>{fill(c,'M-3.5 0L-2-34H2L3.5 0Z',lg(c,-4,0,4,0,'#8c6826','#fdf1c4','#8c6826'));dot(c,0,-36,5.5,rg(c,-2,-38,0,7,'#fff6d0','#d6b15c','#6e5018'))});
  dot(c,0,0,15,rg(c,-5,-5,1,18,'#fff6d0','#d6b15c','#6e5018'))};
const moon=(c,r,a,b,d)=>{dot(c,0,0,r,rg(c,-r*.35,-r*.4,r*.05,r*1.25,a,b,d));for(let i=0;i<11;i++){const g=R(0,TAU),q=R(0,.7)*r,s=R(.05,.17)*r;dot(c,Math.cos(g)*q,Math.sin(g)*q,s,'rgba(90,60,20,.16)');brush(c,Math.cos(g)*q-s,Math.sin(g)*q,Math.cos(g)*q-s,Math.sin(g)*q+s,Math.cos(g)*q,Math.sin(g)*q+s*1.2,Math.cos(g)*q+s,Math.sin(g)*q+s*.4,.2,.2,'rgba(255,255,255,.35)',1)}};
const fish=c=>{const body='M-24 0C-14-12 8-13 24-2C26 0 26 1 24 3C8 13-12 11-24 0Z';fill(c,'M-20 0C-28-4-33-11-38-12C-35-5-35 5-38 12C-33 11-28 4-20 0Z','#5c86c2');
  fill(c,body,lg(c,0,-12,0,12,'#3f6aa8','#8fb6e8','#eef4ff'));for(let x=-12;x<10;x+=6)for(let y=-5;y<8;y+=5){c.strokeStyle='rgba(30,60,110,.45)';c.lineWidth=.6;c.beginPath();c.arc(x+(y%2?3:0),y,3,-1.1,1.1);c.stroke()}
  line(c,body,'#20385f',.9);line(c,'M11-6q-4 6 0 12','#20385f',.8);dot(c,17,-2,2.6,'#fff');dot(c,17.5,-2,1.5,'#101a33');fill(c,'M-6-10Q2-18 10-10Z','#5c86c2')};
const faceChip=(c,col)=>{dot(c,0,0,27,'rgba(0,0,0,.35)');dot(c,0,-1,26,rg(c,-9,-11,2,38,'#ffffff55',col,'#00000055'));dot(c,0,-1,26,col+'cc');for(let i=0;i<6;i++)at(c,0,-1,i*TAU/6,()=>fill(c,'M17 -6L25.5 -5V5L17 6Z','#f7f3e8'));
  for(const[r,w,k]of[[17,1.2,'#f7f3e8'],[11,.8,'rgba(255,255,255,.6)']]){c.strokeStyle=k;c.lineWidth=w;c.beginPath();c.arc(0,-1,r,0,TAU);c.stroke()}c.fillStyle='#f7f3e8';c.font='17px Georgia';c.textAlign='center';c.fillText('♠',0,5);brush(c,-20,-10,-16,-21,-4,-26,8,-24,.3,.3,'rgba(255,255,255,.55)',3)};
const FIG={
  candle:[0,0,40,90,c=>{glow(c,20,20,20,'rgba(255,170,60,.55)');const brass=lg(c,4,0,36,0,'#6e5018','#fdf1c4','#b98d38','#6e5018');ell(c,20,84,17,4.5,brass);fill(c,'M11 74h18l3 9H8z',brass);
    fill(c,'M14 34Q20 31 26 34V74H14Z',lg(c,14,0,26,0,'#8f7450','#f6e8c8','#c7a574','#7d6242'));brush(c,16,35,15,42,16,46,15,52,3.4,1,'#f3e2bd');brush(c,23,35,25,40,23,43,24,47,3,1,'#e6d0a2');line(c,'M20 33v-5','#2a1a10',1.2)}],
  shaker:[0,0,40,84,c=>{const st=lg(c,6,0,34,0,'#5c6266','#f4f8f9','#9aa2a6','#ffffff','#666c70');ell(c,20,81,15,3,'rgba(0,0,0,.35)');fill(c,'M7 28H33L30 76Q29.5 80 25 80H15Q10.500 80 10 76Z',st);fill(c,'M8 18Q20 14 32 18L33 28H7Z',st);fill(c,'M14 8H26L28 16H12Z',st);fill(c,'M15.500 2h9v7h-9z',st);
    for(const y of[28,18])line(c,`M7.500 ${y}H32.500`,'#4a5054',.8);brush(c,13,32,13.500,48,14.500,62,15.500,74,2.4,1,'rgba(255,255,255,.85)');line(c,'M11 70h18','#c9a04c',1.4)}],
  record:[-24,-24,48,48,c=>{dot(c,0,0,23,'#07080f');dot(c,0,0,22,rg(c,-8,-8,2,30,'#3a415e','#0e1120','#05060c'));for(let r=20;r>9;r-=1.7){c.strokeStyle=`rgba(200,210,255,${R(.1,.28)})`;c.lineWidth=.5;c.beginPath();c.arc(0,0,r,0,TAU);c.stroke()}
    for(const a of[-.8,2.3])at(c,0,0,a,()=>fill(c,'M9 -1.500L22 -6V6L9 1.500Z','rgba(255,255,255,.14)'));dot(c,0,0,8,rg(c,-3,-3,1,10,'#ffb0b4','#e2797f','#9a3f48'));line(c,'M-5 -2.500h10M-4 3h8','rgba(60,10,20,.55)',.8);dot(c,0,0,1.3,'#f4f6ff')}],
  whale:[0,330,420,285,c=>at(c,20,360,0,()=>whaleBody(c),1)],
  marlin:[-20,305,370,200,c=>at(c,-12,320,0,()=>marlinBody(c),.9)],
  cat:[-100,330,225,150,c=>at(c,-92,338,0,()=>catShape(c,lg(c,30,10,200,160,'#ffffff','#e6e9f8','#b9c0e0')),.87)],
  rider:[-20,340,165,115,c=>at(c,-24,344,0,()=>riderShape(c,'#150804'),.55)],
  eye:[10,180,340,230,c=>{
    const eye='M30 290C90 196 150 190 180 190C230 192 290 220 330 290C290 366 230 388 180 388C130 386 70 362 30 290Z';fill(c,eye,rg(c,180,290,30,170,'#fffefa','#ece8dc','#aaa496'));
    clip(c,eye,()=>{for(let i=0;i<34;i++){const s=i%2?-1:1,x=180+s*R(70,120),y=290+R(-30,30);brush(c,180+s*150,290+R(-10,10),x+s*30,y+R(-14,14),x+s*14,y+R(-10,10),x,y,2,.2,'rgba(168,19,26,.4)')}
      fill(c,'M30 290C90 180 270 180 330 290C270 226 230 220 180 220S90 228 30 290Z','rgba(21,21,21,.22)')});
    brush(c,20,292,90,170,270,170,340,292,4,4,'#151515',17);brush(c,30,290,100,400,260,400,330,290,3,3,'#151515',7);
    for(let i=0;i<13;i++){const t=(i+.5)/13,x=42+t*276,y=290-Math.sin(t*Math.PI)*92;brush(c,x,y,x+(t-.5)*14,y-12,x+(t-.5)*30,y-20,x+(t-.5)*52,y-22,7,.4,'#151515')}}],
  iris:[118,228,124,124,c=>{dot(c,180,290,59,'#2a0204');dot(c,180,290,56,rg(c,180,290,8,58,'#ff5a4a','#a8131a','#5c060b'));for(let i=0;i<90;i++)at(c,180,290,i/90*TAU,()=>line(c,`M${R(24,30)} 0Q${R(32,40)} ${R(-3,3)} ${R(40,54)} 0`,i%2?'rgba(255,220,210,.45)':'rgba(60,0,0,.5)',1));dot(c,180,290,23,'#0c0c0c');dot(c,197,273,9,'#fff');dot(c,168,303,3.5,'rgba(255,255,255,.6)')}],
  horn:[40,230,310,220,c=>at(c,30,170,0,()=>hornShape(c),.9)],
  cloud:[-70,110,500,380,c=>billow(c,[[20,310,66],[78,262,80],[152,288,96],[226,234,90],[300,300,80],[120,356,76],[236,360,84],[44,370,58],[182,212,62],[344,350,54]],'#7d9690','#14282a')],
  bat:[-50,-24,100,36,batShape],
  seaA:[-80,500,520,140,c=>swell(c,526,114,['#2b6b86','#14405a'],'rgba(226,244,250,.75)',0)],
  seaB:[-80,534,520,110,c=>swell(c,560,84,['#1c5470','#0d2f47'],'rgba(226,244,250,.6)',22)],
  seaC:[-80,568,520,80,c=>swell(c,594,54,['#123a54','#061a2c'],'rgba(226,244,250,.5)',44)],
  wave1:[-80,450,520,190,c=>swell(c,476,164,['#5a9aa6','#2f6f80'],'rgba(250,242,220,.85)',0)],
  wave2:[-80,500,520,140,c=>swell(c,526,114,['#347686','#1d4c5c'],'rgba(250,242,220,.75)',26)],
  wave3:[-80,548,520,100,c=>swell(c,574,74,['#235466','#0f2f3a'],'rgba(250,242,220,.6)',8)],
  sun:[30,30,300,300,c=>{rays(c,180,180,28,66,150,'rgba(214,104,52,.55)',.2);rays(c,180,180,28,66,112,'rgba(232,145,60,.5)',.55);dot(c,180,180,62,rg(c,164,160,4,74,'#fbd88a','#e8813a','#a23c22'));for(let i=0;i<6;i++)brush(c,128,188+i*9,160,184+i*9,200,192+i*9,232,186+i*9,.5,.5,'rgba(251,226,170,.35)',2.5)}],
  wreath:[10,150,340,330,c=>{for(let i=0;i<46;i++){const a=i/46*TAU,x=180+Math.cos(a)*142,y=308+Math.sin(a)*136;leaf(c,x,y,a+Math.PI/2+R(-.8,.8),R(.7,1.15),i%2?'#8aa58a':'#6f8f72')}
    for(const[x,y,s]of[[64,200,1.05],[92,178,.7],[304,196,1.15],[326,226,.7],[52,408,.75],[76,436,1.15],[298,430,1],[322,402,.65],[180,446,.9],[152,450,.55],[208,450,.55],[180,170,.7]])rose(c,x,y,s)}],
  paper:[50,190,260,240,c=>{c.shadowColor='rgba(40,50,40,.45)';c.shadowBlur=16;c.shadowOffsetY=8;let d='M62 202';for(let x=62;x<=298;x+=9)d+=`L${x} ${202+R(-1.6,1.6)}`;for(let y=202;y<=404;y+=9)d+=`L${298+R(-1.6,1.6)} ${y}`;for(let x=298;x>=62;x-=9)d+=`L${x} ${404+R(-1.6,1.6)}`;for(let y=404;y>=202;y-=9)d+=`L${62+R(-1.6,1.6)} ${y}`;
    fill(c,d+'Z',lg(c,60,200,300,406,'#fffdf4','#f4ecd6','#e9ddbd'));c.shadowColor='transparent';stipple(c,P(d+'Z'),[60,200,240,206],500,'rgba(120,100,60,.18)',.3,1);line(c,'M76 216h208v174H76z','rgba(148,73,92,.35)',.8);for(const[x,y,sx,sy]of[[76,216,1,1],[284,216,-1,1],[76,390,1,-1],[284,390,-1,-1]])at(c,x,y,0,()=>{c.scale(sx,sy);brush(c,2,20,2,6,6,2,20,2,.3,.3,'#4d6b55',2.4);dot(c,7,7,1.8,'#94495c')})}],
  seal:[146,378,68,68,c=>{let d='';for(let i=0;i<=40;i++){const a=i/40*TAU,r=27+Math.sin(a*7)*1.4+R(-1.4,1.4);d+=(i?'L':'M')+(180+Math.cos(a)*r)+' '+(412+Math.sin(a)*r)}c.shadowColor='rgba(0,0,0,.35)';c.shadowBlur=6;c.shadowOffsetY=3;fill(c,d+'Z',rg(c,168,400,4,40,'#cf7488','#94495c','#5e2334'));c.shadowColor='transparent';
    for(const[r,col]of[[18,'rgba(60,14,28,.55)'],[16.5,'rgba(255,200,210,.35)']]){c.strokeStyle=col;c.lineWidth=1.3;c.beginPath();c.arc(180,412,r,0,TAU);c.stroke()}rose(c,180,412,.55)}],
  petal:[-12,-10,24,20,c=>{const d='M-10 2C-9-9 8-10 10-1C9 7-4 10-10 2Z';fill(c,d,lg(c,-10,-6,10,6,'#94495c','#d68c9a','#f4cbd1'));brush(c,-9,1,-2,-2,3,-3,8,-2,1.2,.2,'rgba(255,240,240,.6)')}],
  cardA:[-32,-54,64,108,c=>card(c,'A','♠')],card10:[-32,-54,64,108,c=>card(c,'10','♠')],cardJ:[-32,-54,64,108,c=>card(c,'J','♠')],cardQ:[-32,-54,64,108,c=>card(c,'Q','♠')],cardK:[-32,-54,64,108,c=>card(c,'K','♠')],
  chipRed:[-28,-28,56,56,c=>faceChip(c,'#b8303e')],chipGold:[-28,-28,56,56,c=>faceChip(c,'#c9a04c')],
  wheel:[-118,-118,236,236,wheel],
  moonGold:[-36,-36,72,72,c=>moon(c,34,'#fff6cc','#f0c75e','#b9892a')],moonGreen:[-22,-22,44,44,c=>moon(c,20,'#e8fbe9','#9fd6a8','#5a9468')],
  fish:[-42,-22,70,44,fish],
  wall:[0,448,360,60,c=>{fill(c,'M-4 470Q90 462 180 470T364 468V484H-4Z',lg(c,0,462,0,486,'#3a4a7a','#141d3c'));brush(c,-4,470,90,461,250,476,364,467,2.5,2.5,'#8b98c8',2);for(let i=0;i<60;i++){const x=R(0,360),y=R(473,482);brush(c,x,y,x+6,y-1,x+12,y+1,x+R(10,26),y,.3,.3,'rgba(160,175,220,.35)',1.4)}
    for(let i=0;i<50;i++){const x=R(0,360);brush(c,x,486,x+R(-3,3),480,x+R(-5,5),476,x+R(-8,8),R(462,478),1.6,.2,'#0c1330')}}],
  sunset:[60,180,240,240,c=>{dot(c,180,300,112,lg(c,0,188,0,412,'#ffd27a','#ff7a2c','#c22d14','#6b1406'));c.globalCompositeOperation='destination-out';for(let i=0;i<10;i++){const y=298+i*i*1.25;fill(c,`M60 ${y}Q180 ${y-4} 300 ${y}v${1+i*.6}Q180 ${y-3+i*.6} 60 ${y+1+i*.6}z`,'#000')}c.globalCompositeOperation='source-over'}],
  desert:[-20,370,400,280,c=>{fill(c,'M-20 446L24 442L44 398L98 396L114 440L156 446L176 426L214 428L232 448H258L282 410L296 406L338 410L356 440L380 446V660H-20Z',lg(c,0,396,0,520,'#5c1f0e','#22090a'));
    for(let i=0;i<8;i++){brush(c,48+i*6,400,50+i*6,414,46+i*6,424,42+i*7,440,1.6,.4,'rgba(255,150,80,.3)');brush(c,286+i*6,412,290+i*6,420,288+i*7,432,284+i*8,446,1.6,.4,'rgba(255,150,80,.3)')}
    fill(c,'M-20 470C70 446 150 486 230 462C290 448 340 464 380 456V660H-20Z',lg(c,0,446,0,640,'#3a150a','#0d0503'));for(let i=0;i<9;i++)brush(c,-20,500+i*17,90,480+i*17,230,530+i*17,380,496+i*17,.5,.5,'rgba(190,90,40,.16)',3);
    for(let i=0;i<190;i++){const x=R(-20,380),y=R(466,640);brush(c,x,y,x+R(-3,3),y-4,x+R(-6,6),y-7,x+R(-9,9),y-R(5,13),1.8,.2,'#0a0301')}
    const cactus=(x,y,s)=>at(c,x,y,0,()=>{brush(c,0,0,-1,-26,1,-48,0,-70,12,9,'#120502');brush(c,0,-28,-18,-28,-18,-34,-18,-52,8,6,'#120502');brush(c,1,-40,18,-40,17,-46,17,-62,7,5,'#120502');dot(c,0,-70,4.5,'#120502');dot(c,-18,-52,3,'#120502');dot(c,17,-62,2.5,'#120502')},s);cactus(52,506,1.1);cactus(322,488,.85)}],
  vulture:[-40,-12,80,24,vulture],
  poster:[-140,10,640,640,c=>rays(c,180,330,28,60,460,'rgba(168,19,26,.34)',.5)],
  spy:[-34,-22,68,44,c=>{const d='M-30 0C-16-18 16-18 30 0C16 17-16 17-30 0Z';fill(c,d,'#f4f2ec');clip(c,d,()=>{dot(c,0,0,11,rg(c,0,0,2,12,'#ff5a4a','#a8131a','#5c060b'));dot(c,0,0,5,'#0c0c0c');dot(c,4,-4,2,'#fff')});line(c,d,'#151515',3);for(let i=0;i<5;i++)brush(c,-20+i*10,-11+Math.abs(i-2)*2,-21+i*10,-16,-23+i*11,-18,-24+i*12,-20,2.5,.4,'#151515')}],
  envelope:[-32,-24,64,50,envelope],
  shelf:[0,486,360,130,c=>{const cols=['#0d6d62','#c22f5c','#2b5d8a','#caa02c'],names=['SODA','BEER','CIDER','TONIC','ALE','GIN','RUM','LAGER'];
    const can=(x,y,a,label)=>{fill(c,`M${x} ${y+5}Q${x+15} ${y+11} ${x+30} ${y+5}V${y+44}Q${x+15} ${y+51} ${x} ${y+44}Z`,lg(c,x,0,x+30,0,'#0a1b20',a,a,'#0a1b20'));ell(c,x+15,y+5,15,4.5,lg(c,x,0,x+30,0,'#7d8a8a','#f4f8f8','#7d8a8a'));ell(c,x+15,y+5,7,2,'#66706f');
      fill(c,`M${x} ${y+16}Q${x+15} ${y+22} ${x+30} ${y+16}V${y+34}Q${x+15} ${y+40} ${x} ${y+34}Z`,'rgba(255,255,255,.92)');c.fillStyle='#10242a';c.textAlign='center';c.font='700 9px Arial';c.fillText(label,x+15,y+31);brush(c,x+6,y+8,x+5,y+20,x+5,y+32,x+6,y+43,2.4,1,'rgba(255,255,255,.45)')};
    for(const[row,y]of[[0,494],[1,556]]){for(let i=0;i<10;i++)can(8+i*35,y,cols[(i+row*2)%4],names[(i+row*3)%8]);fill(c,`M-4 ${y+49}H364V${y+59}H-4Z`,lg(c,0,y+49,0,y+59,'#eef5f3','#7f938f'));for(let x=10;x<350;x+=36){fill(c,`M${x} ${y+50.5}h22v7h-22z`,'#fff');for(let k=0;k<9;k++)fill(c,`M${x+2+k*2} ${y+51.5}h${k%3?1:.5}v5h-${k%3?1:.5}z`,'#111')}}}],
  beacon:[120,48,120,104,c=>{glow(c,180,104,60,'rgba(255,90,130,.55)');fill(c,'M148 136h64l6 12h-76z',lg(c,142,0,218,0,'#2a3a3c','#aebebb','#2a3a3c'));const dome='M154 136V104C154 68 206 68 206 104V136Z';fill(c,dome,rg(c,170,92,4,60,'#ffc2d2','#e0426f','#7c1636'));
    for(let x=160;x<204;x+=8)line(c,`M${x} 90V134`,'rgba(255,255,255,.22)',2);brush(c,162,128,160,100,166,84,180,82,4,1,'rgba(255,255,255,.75)');line(c,dome,'#3a0c1c',2);for(const a of[-2.6,-2.1,-1.57,-1.04,-.54])at(c,180,104,a,()=>fill(c,'M38 -3L56 -1V1L38 3Z','#c22f5c'))}]
};
