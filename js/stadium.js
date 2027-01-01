'use strict';
/* ============ stadium + camera ============ */
const PL=36,PW=24,GW=4.4,GH=3.1,BH=1.5,TOP=13,SL=.55;
const cam={r:0,d:-50,h:8.5,f:300,s:0,c:1,cx:0,cy:0,side:true,shake:0};
let camPref='auto';
function camSetup(){
  cam.side=camPref==='auto'?W>H*1.1:camPref==='side';
  const th=cam.side?.235:.27;cam.s=sin(th);cam.c=cos(th);cam.cx=W/2;
  if(cam.side){cam.h=8.4;cam.D=27;cam.f=max(W*.72,H*1.3);cam.cy=W>H?H*.47:H*.36}
  cam.zm??=1;if(!cam.side){cam.h=7;cam.D=17;cam.f=W<H?W*1.15:H*1.25;cam.cy=W<H*.8?H*.35:H*.4}cam.f*=cam.zm}
const pr={x:0,y:0,s:0,z:0};
function proj(x,y,z){const r=(cam.side?x:-y)-cam.r,d=(cam.side?y:x)-cam.d,v=z-cam.h;
  const zc=-v*cam.s+d*cam.c,yc=v*cam.c+d*cam.s;pr.z=zc;if(zc<1)return pr;
  pr.s=cam.f/zc;pr.x=cam.cx+r*pr.s;pr.y=cam.cy-yc*pr.s;return pr}
function camTarget(){if(M.state==='goal'&&M.scorer&&GOALT-M.stT>1){const s=M.scorer;return cam.side?[s.x,s.y*.9-cam.D]:[-s.y,s.x-cam.D]}const b=M.b,o=b.own,dr=o?(o.t===0?1:-1):0;let r,d;
  if(cam.side){r=clamp(b.x+b.vx*.25+dr*3,-31,31);d=b.y*.72-cam.D}
  else{r=-clamp(b.y*.85,-17,17);d=clamp(b.x+b.vx*.2,-34,34)-cam.D+(dr<0?-3:0)}return[r,d]}
function snapCam(){camSetup();const[r,d]=camTarget();cam.r=r;cam.d=d}
function camStep(dt){const zt=M.state==='goal'&&M.scorer&&GOALT-M.stT>1.5?1.4:1;cam.zm+=(zt-cam.zm)*(1-exp(-dt*2.6));camSetup();const[r,d]=camTarget(),k=1-exp(-dt*3.6);cam.r+=(r-cam.r)*k;cam.d+=(d-cam.d)*k;cam.shake=max(0,cam.shake-dt*2)}

const GCOL=['#1c5a34','#226a3a','#2b7c42','#35904a','#41a352'].map(C),GC2=['#1a5231','#1f6237','#27733e','#308546','#3b974d'].map(C);
const CHALK=C('#e6f2dc'),CHK2=C('#b4d4ac'),RUN=['#143f2c','#194a31','#1e5636'].map(C),TRK=C('#3a2f4a');
const SKY=['#1a1338','#2c1a52','#4a2466','#7a3070','#b8486a','#ee7a56','#ffb45a'].map(C);
let crowd=[],excite=0,clock=0;
function crowdSetup(h,a){const o=['#d8d0c0','#484c68','#6a5870','#2e3450','#a04848','#3c6078'],cs=[];
  for(let i=0;i<64;i++){const c=i<26?h.k[i%3===1?1:0]:i<32?a.k[0]:o[i%6];cs.push([shade(C(c),.72),shade(SKIN[i%5],.78),shade(C(c),.5)])}crowd=cs}
const SEAT=C('#1b1830'),SEAT2=C('#15122a');
function crowdPx(al,hh,m){
  const rr=floor((hh-BH)/.62),st0=al/.8+(rr&1)*.5;
  if(((al%15)+15)%15<1.1)return SEAT2;
  const st=floor(st0),z=((st*73856093)^(rr*19349663))>>>0,hs=(z^(z>>>9))&255;
  let v=(hh-BH)/.62-rr;if(excite>.05)v-=abs(sin(clock*8+hs))*.38*excite;
  const u=st0-st;if(hs>236)return SEAT;const c=crowd[hs&63];
  if(m>.28)return v>.1?c[v>.6?1:0]:c[2];
  if(v<0)return SEAT;if(v<.52)return u>.12&&u<.88?c[0]:SEAT;if(v<.95)return u>.28&&u<.72?c[1]:SEAT;return SEAT}
/* ad boards as one long bitmap */
const ADS=[['LOW BLOCK','#ffe03a','#1a1338'],['PAGE 302','#2438e0','#45e0f2'],['KICK IT LONG','#e8352c','#f6f4ea'],['SIXPENCE PIES','#f6f4ea','#149a5c'],['TURNIP RADIO','#0a0a14','#f052d6'],['CORNER CAFE','#149a5c','#ffe03a']];
const AD=(()=>{const w=ADS.reduce((n,a)=>n+a[0].length*6+12,0),d=new Uint32Array(w*9);let x=0;
  for(const[t,b,f]of ADS){const n=t.length*6+12;for(let i=0;i<n;i++)for(let j=0;j<9;j++)d[j*w+x+i]=C(b);
    [...t].forEach((ch,q)=>{const g=FD[ch.charCodeAt(0)-32];for(let i=0;i<5;i++)for(let j=0;j<7;j++)if(g[i]>>j&1)d[(j+1)*w+x+6+q*6+i]=C(f)});x+=n}return{w,d}})();
const adPx=(al,hh)=>{let u=floor(al*6)%AD.w;if(u<0)u+=AD.w;return AD.d[clamp(floor((1-hh/BH)*9),0,8)*AD.w+u]};

function ground(x,y,fx,fy,t,b){
  const ax=abs(x),ay=abs(y);
  if(ax<PL+.4&&ay<PW+.4){
    const tx=max(.08,fx*.52),ty=max(.08,fy*.52);let l=0;
    if(ay<PW+ty){if(abs(ax-PL)<tx||ax<tx)l=1;else if(ax>PL-11){if(ay<13&&abs(ax-PL+11)<tx)l=1;else if(ax>PL-4.5&&ay<7.6&&abs(ax-PL+4.5)<tx)l=1}}
    if(!l&&ax<PL+tx){if(abs(ay-PW)<ty)l=1;else if(ax>PL-11&&abs(ay-13)<ty)l=1;else if(ax>PL-4.5&&abs(ay-7.6)<ty)l=1}
    if(!l){if(ax<7.2&&ay<7.2){const r=hypot(x,y);if(r<.34||r<7&&r>6&&abs(r-6.5)<(ax*tx+ay*ty)/(r||1))l=1}
      else if(ax<PL-11&&ax>PL-15&&ay<6){const dx=ax-(PL-8),r=hypot(dx,y);if(abs(r-5.6)<(abs(dx)*tx+ay*ty)/r)l=1}
      else if(abs(ax-PL+8)<max(.22,tx)&&ay<max(.22,ty))l=1}
    if(l)return t>46?CHK2:CHALK;
  }else return ax>PL+4.6||ay>PW+3.6?TRK:RUN[clamp(floor(1.6-t*.012+b*.9),0,2)];
  const lv=clamp(floor(4.1-(ax*ax*.0011+ay*ay*.0016)-t*.018+b*.95),0,4);
  return(floor((x+PL)/6)&1?GCOL:GC2)[lv]}

function drawStadium(){
  const{s,c,f,cx,cy,h,r:cr,d:cd,side}=cam,RL=side?PL+6:PW+5,DL=side?PW+5:PL+6;
  for(let j=0;j<H;j++){
    const v=(cy-j)/f,dy=-s+v*c,dz=c+v*s,tg=dy<0?-h/dy:1e9,tb=(DL-cd)/dz;
    let kind,t,hh=0;
    if(tg<tb){kind=0;t=tg}else{hh=h+tb*dy;if(hh<BH){kind=1;t=tb}else{t=(BH-h+SL*(cd-DL))/(dy-SL*dz);hh=h+t*dy;kind=t>0&&hh<TOP?2:3;if(kind===3)t=1e5}}
    const D=cd+t*dz,m=t/f,fd=kind===0?max(.01,t/(f*-dy)*dz*1.0):0;let o=j*W;
    const sk=kind===3?clamp((j+30)/(W<H?120:70)*6,0,6):0;
    for(let i=0;i<W;i++,o++){
      const u=(i-cx)/f,R=cr+t*u,b=BAY[(j&3)*4+(i&3)];
      if(R>RL||R<-RL){
        const sg=R>0?1:-1,tw=(sg*RL-cr)/u,hw=h+tw*dy;
        if(hw<BH){const al=cd+tw*dz;buf[o]=adPx(-sg*al,hw);continue}
        const de=dy-SL*sg*u,ts=(BH-h+SL*(sg*cr-RL))/de,hs=h+ts*dy;
        if(de<0&&ts>0&&ts<t&&hs<TOP){buf[o]=crowdPx(cd+ts*dz+900,hs,ts/f);continue}}
      if(kind===0)buf[o]=side?ground(R,D,m,fd,t,b):ground(D,-R,fd,m,t,b);
      else if(kind===1)buf[o]=adPx(R,hh);
      else if(kind===2)buf[o]=crowdPx(R+900,hh,m);
      else buf[o]=SKY[min(6,floor(sk+b))];
    }}
  /* floodlights */
  for(const q of(side?[-22,22]:[-20,20])){const a=side?[q,PW+34]:[PL+34,q];proj(a[0],a[1],30);if(pr.z>1){const x=round(pr.x),y=round(pr.y),s=max(1,pr.s);if(y>-40&&y<H*.5){proj(a[0],a[1],14);const y2=pr.y;rect(x-1,y,2,max(0,y2-y),C('#2a2140'));rect(x-3*s,y-2*s,6*s,3*s,C('#2a2140'));for(let i=-2;i<=2;i++)for(let k=0;k<2;k++)rect(x+i*s*1.15-s*.4,y-1.6*s+k*1.3*s,max(1,s*.8),max(1,s*.9),WH);disc(x,y,6*s,C('#ffe9a8'),.12)}}}
}
const dl=[];
/* flags and camera flashes in the stands */
const FLG=[[-29,3],[-17,5.5],[-6,2.6],[7,5],[18,3.2],[30,5.6]];
function drawFans(){const gl=M.state==='goal';FLG.forEach((q,i)=>{const hh=BH+q[1],off=(hh-BH)/SL,aw=i===5;if(gl&&(M.scT===1)!==aw&&!M.demo)return;
    const al=cam.side?q[0]:q[0]*.72,D=(cam.side?PW+5:PL+6)+off;cam.side?proj(al,D,hh+1):proj(D,-al,hh+1);if(pr.z<2||pr.x<-60||pr.x>W+60)return;
    const s=pr.s,x0=pr.x,y0=pr.y,w=round(4.6*s),h=round(2.9*s),sp=gl?7:2.4+excite*3,kt=M.kits[aw?1:0],c1=C(kt[0]),c2=kt[1]===kt[0]?C(kt[3]):C(kt[1]),sw=sin(clock*sp*.6+i*2)*.5;
    line(x0,y0+2*s,x0+sw*s,y0-3.2*s,C('#d8c8a0'));
    for(let i2=0;i2<w;i2++){const u=i2/w,x=round(x0+sw*s+i2),wy=sin(u*5-clock*sp+i)*.45*s*(.3+u),f=cos(u*5-clock*sp+i)>.1?1:.82;for(let j=0;j<h;j++){const c=i%3===0?(j/h<.5?c1:c2):i%3===1?(u<.5?c1:c2):(abs(u-.5)<.14||abs(j/h-.5)<.17?c2:c1);px(x,round(y0-3.2*s+j+wy),f===1?c:shade(c,f))}}});
  if(!calm&&excite>.55)for(let i=0;i<(gl?5:1);i++)if(random()<.5){const hh=BH+random()*8,D=(cam.side?PW+5:PL+6)+(hh-BH)/SL,q=(random()-.5)*64;cam.side?proj(q,D,hh):proj(D,q,hh);rect(pr.x-1,pr.y,3,1,WH);rect(pr.x,pr.y-1,1,3,WH)}}
const add=(z,fn)=>dl.push([z,fn]);
function seg(a,b,c,al,t){proj(...a);if(pr.z<2)return;const x=pr.x,y=pr.y,z=pr.z,s=pr.s;proj(...b);if(pr.z<2)return;const x2=pr.x,y2=pr.y,w=t?max(1,round(t*(s+pr.s)/2)):1;add((z+pr.z)/2,()=>line(x,y,x2,y2,c,al,w))}
function drawGoal(g){const X=g*PL,B=X+g*1.9,Tp=X+g*.9;
  proj(X,0,0);if(pr.z<2||pr.x<-160||pr.x>W+160)return;
  const n=WH,a=.34;
  for(let y=-GW;y<=GW+.01;y+=GW/5){seg([Tp,y,GH],[B,y,0],n,a);seg([X,y,GH],[Tp,y,GH],n,a)}
  for(let q=0;q<=4;q++){const k=q/4,xx=lerp(Tp,B,k),z=GH*(1-k);seg([xx,-GW,z],[xx,0,z],n,a);seg([xx,0,z],[xx,GW,z],n,a);for(const y of[-GW,GW])seg([X,y,z],[xx,y,z],n,a)}
  for(const y of[-GW,GW])seg([X,y,0],[X,y,GH],WH,1,.17);
  seg([X,-GW,GH],[X,0,GH],WH,1,.17);seg([X,0,GH],[X,GW,GH],WH,1,.17)}
const scrA=a=>cam.side?a:a+PI/2;

function drawPlayer(p){proj(p.x,p.y,p.z||0);if(pr.z<2)return;const{x,y,z,s}=pr;if(x<-40||x>W+40||y>H+60)return;
  const h=clamp(round(2.55*s),9,70);
  let sa=scrA(p.a),dir=((round(sa/(PI/4))%8)+8)%8,sp=hypot(p.vx,p.vy),pose=1,fr=0;
  if(p.down>0)pose=7;else if(p.slide>0)pose=5;else if(p.dive>0)pose=6;else if(p.pose){pose=p.pose;fr=p.pfr||0}else if(p.cel)pose=3;
  else if(p.arms)pose=4;else if(p.kick>0){pose=2;fr=p.kick<.15?1:0}else if(sp>.7)pose=0;
  if(pose===0||pose===3||pose===8)fr=floor(p.ph)&7;
  const sel=M.state!=='goal'&&p===M.ctl&&M.user>=0;
  proj(p.x,p.y,0);const gy=pr.y,gs=pr.s;
  disc(x,gy,.95*gs,K,.34,.3*gs);
  if(sel)ring(x,gy,1.25*gs,YE,1,.42*gs);
  else if(M.b.tgt===p&&p.t===M.user)ring(x,gy,1.25*gs,CY,.8,.42*gs);
  const sq=pose===6&&abs(cos(sa))<=.35;
  add(z,()=>{blit(sprite(sq?round(h*.8):h,dir,pose,fr,p.look),x,y);
    if(sel){const q=y-h*1.1-5-(calm?0:round(abs(sin(clock*5))*2));for(let i=0;i<4;i++)rect(x-3+i,q+i,7-2*i,1,YE);
      if(shootHold>0&&M.b.own===p){const w=22,k=min(1,shootHold);rect(x-w/2-1,q-8,w+2,5,K);rect(x-w/2,q-7,w*k,3,k>.85?RE:k>.55?YE:GR)}}})}
function drawBall(){const b=M.b;proj(b.x,b.y,0);if(pr.z<2)return;if(!b.own&&M.state!=='set')disc(pr.x,pr.y,max(1.4,.4*pr.s),K,.4,max(1,.16*pr.s));
  if(b.z>1.5)ring(pr.x,pr.y,max(2,.6*pr.s),WH,.5,max(1,.24*pr.s));
  /* seen from behind, show the ball beside the boot and not hidden by the body */
  const k=b.own||M.state==='set'&&M.set.tk,sh=k&&!k.hold?max(0,sin(scrA(k.a)))*.62:0;
  proj(b.x,b.y,b.z);const{y,z,s}=pr,x=pr.x+sh*s,r=max(1.6,.36*s);
  add(z-.25,()=>{disc(x,y,r+1,OUT);disc(x,y,r,WH);const q=b.roll,o=max(1,round(r*.55));rect(x+cos(q)*r*.5-o/2,y+sin(q*.8)*r*.45-o/2,o,o,C('#34344a'));if(r>3)rect(x-cos(q)*r*.6-o/2,y-sin(q)*r*.5-o/2,o-1,o-1,C('#34344a'))})}
function drawWorld(){
  if(cam.shake>0&&!calm){cam.cx+=sin(clock*70)*cam.shake*2.5;cam.cy+=cos(clock*83)*cam.shake*2}
  drawStadium();dl.length=0;
  for(const g of[-1,1]){drawGoal(g);for(const q of[-1,1]){const f=[g*PL,q*PW];seg([...f,0],[...f,1.5],C('#f0e8c8'),1);proj(...f,1.5);if(pr.z>2){const{x,y,s,z}=pr;add(z-.01,()=>rect(x,y,max(2,.6*s),max(2,.4*s),RE))}}}
  drawFans();for(const p of M.pl)drawPlayer(p);drawPlayer(M.ref);drawBall();
  dl.sort((a,b)=>b[0]-a[0]);for(const d of dl)d[1]();
  for(const q of bits){proj(q.x,q.y,q.z);if(pr.z>1)rect(pr.x,pr.y,max(1,.16*pr.s),max(1,.1*pr.s),q.c)}
  for(const q of bolts){proj(q.x,q.y,q.z);if(pr.z>1&&q.sm)smoke(pr.x,pr.y,q.r*pr.s*(2-1.5*q.l/q.m),q.c,q.l/q.m);else if(pr.z>1){const a=q.l/q.m;disc(pr.x,pr.y,max(1,q.r*pr.s*(1.6-a)),q.c,a*.6)}}}
function smoke(cx,cy,r,c,a){cx=round(cx);cy=round(cy);const n=ceil(r),hot=shade(c,1.4);for(let y=-n;y<=n;y++)for(let x=-n;x<=n;x++){const d=(x*x+y*y)/(r*r+.1);if(d>1)continue;const X=cx+x,Y=cy+y;if(X<0||Y<0||X>=W||Y>=H)continue;if((1-d)*a*.9>BAY[(Y&3)*4+(X&3)])buf[Y*W+X]=a>.8?WH:y<0?hot:c}}
let bits=[],bolts=[];
const puff=(x,y,c=CHALK,n=5)=>{for(let i=0;i<n;i++)bolts.push({x:x+gauss()*.5,y:y+gauss()*.5,z:.15,r:.16,l:.35,m:.35,c})};
function fxStep(dt){for(const q of bits){q.z-=dt*q.f;q.x+=sin(clock*3+q.p)*dt;q.l-=dt}bits=bits.filter(q=>q.z>0&&q.l>0);for(const q of bolts){q.l-=dt;q.z+=dt*(q.sm?1.7:.8);if(q.sm){q.x+=q.w*dt;q.y+=q.w*dt}}bolts=bolts.filter(q=>q.l>0)}
