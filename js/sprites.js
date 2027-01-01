'use strict';
/* ============ sprites, drawn by code at any height ============ */
const spr=new Map();let lookN=0;
const mkLook=(kit,seed)=>({id:lookN++,sh:C(kit[0]),s2:C(kit[1]),pat:kit[2],so:C(kit[3]),sk:C(kit[4]),skin:SKIN[(seed*7+3)%5],hair:HAIR[(seed*5+1)%6],hs:(seed*3)%5});
const OUT=C('#12101e');
/* poses: 0 run 1 idle 2 kick 3 celebrate 4 arms up 5 slide 6 dive 7 down 8 aeroplane 9 knees 10 fist 11 flip */
function sprite(h,dir,pose,fr,k){
  const key=((((h*8+dir)*12+pose)*8+fr)*64)+k.id%64;
  let s=spr.get(key);if(s)return s;
  if(spr.size>5000)spr.clear();
  s=build(h,dir,pose,fr,k);spr.set(key,s);return s}
function build(h,dir,pose,fr,k){
  const U=h/24,w=ceil(17*U)+6,hh=ceil(h*1.4)+4,a=new Uint32Array(w*hh),cx=(w-1)/2,by=hh-3;
  const an=dir*PI/4,fx=cos(an),fy=sin(an),ay=abs(fy);
  const P=(x,y,c)=>{if(x>0&&y>0&&x<w-1&&y<hh-1)a[y*w+x]=c};
  const R=(x,y,ww,h2,c)=>{const x0=round(x-ww/2),x1=max(x0+1,round(x+ww/2)),y0=round(y),y1=max(y0+1,round(y+h2));for(let j=y0;j<y1;j++)for(let i=x0;i<x1;i++)P(i,j,typeof c==='function'?c(i,j,x0,x1,y0,y1):c)};
  const L=(x0,y0,x1,y1,t,c)=>{const n=max(1,ceil(max(abs(x1-x0),abs(y1-y0))*1.5));for(let i=0;i<=n;i++){const x=x0+(x1-x0)*i/n,y=y0+(y1-y0)*i/n;R(x,y-t/2,t,t,c)}};
  const ph=fr/8*2*PI,run=pose===0||pose===3||pose===8,lean=(run?1.3:pose===2?-.8:0)*fx*U,bob=run?abs(cos(ph))*.9*U:0;
  const knee=pose===9,hip=by-(knee?4.4:8.4)*U-bob,near=fx>=0?1:-1;
  const leg=(sd,sw,li)=>{if(knee){const hx=cx+sd*(abs(fy)*2+.3)*U,kx=hx+fx*2.6*U,ky=by-1.2*U;L(hx,hip,kx,ky,2.6*U,k.skin);L(kx,ky,hx-fx*4*U,by-.9*U,2*U,k.sk);return}const hx=cx+sd*fy*1.8*U,kx=hx+fx*(sw*2.6+li*1.6)*U,ky=hip+4.2*U-li*.8*U,x=hx+fx*sw*5*U,y=by-li*3.2*U-fy*sw*1.3*U;
    L(hx,hip,kx,ky,2.5*U,k.skin);L(kx,ky,x,y-1.2*U,2.2*U,k.sk);R(x+fx*.8*U,y-1.3*U,(2.4+abs(fx))*U,1.7*U,OUT)};
  const sw=[0,0],li=[0,0];
  if(run){sw[0]=sin(ph);sw[1]=-sin(ph);li[0]=max(0,cos(ph));li[1]=max(0,-cos(ph))}
  else if(pose===2){sw[0]=fr?1.5:-1.2;li[0]=fr?1.1:.9;sw[1]=-.15}
  else if(pose===5){sw[0]=.9;sw[1]=-.3;li[1]=.7}
  const ty=hip-8.2*U,tw=(5.4+1.9*ay)*U,tx=cx+lean,up=pose===3||pose===4||pose===6||pose===11,wing=pose===8||pose===9;
  const arm=(sd,s)=>{const sx=tx+sd*fy*(tw/2+.1*U),sy=ty+1.6*U;
    if(wing||pose===10&&sd<0){const ox=sd*(2+5*abs(fy))*U*(fy<0?-1:1)*(ay<.3?.5:1),oy=pose===9?-2.6*U:sd*1.3*U;L(sx,sy,sx+ox*.5,sy+oy*.5,2*U,k.sh);L(sx+ox*.5,sy+oy*.5,sx+ox,sy+oy,1.8*U,k.skin)}
    else if(up||pose===10){const ox=sd*(pose===3?2.6:1.2)*U*(ay>.3?1:.7);L(sx,sy,sx+ox*.6,sy-3*U,2*U,k.sh);L(sx+ox*.6,sy-3*U,sx+ox,sy-6.5*U,1.8*U,k.skin)}
    else{const ex=sx+fx*s*2*U+sd*fy*1*U,ey=sy+2.6*U;L(sx,sy,ex,ey,2*U,shade(k.sh,.86));L(ex,ey,sx+fx*(s*3.6+1.2)*U+sd*fy*1.1*U,sy+4.8*U-abs(s)*U,1.7*U,k.skin)}};
  const sA=[-sw[0]*.9,-sw[1]*.9],far=near>0?1:0,nr=1-far; /* index 0 = right-hand side */
  const sdOf=i=>i===0?1:-1;
  if(ay<.9)arm(sdOf(far),sA[far]);
  leg(sdOf(far),sw[far],li[far]);leg(sdOf(nr),sw[nr],li[nr]);
  R(cx+lean*.4,hip-2*U,(5.6+1.4*ay)*U,4.2*U,(i,j,x0,x1)=>i>=x1-1?shade(k.so,.78):k.so);
  R(tx,ty,tw,7.2*U,(i,j,x0,x1,y0,y1)=>{let c=k.sh;const q=(i-x0)/(x1-x0),v=(j-y0)/(y1-y0);
    if(k.pat==='stripes')c=floor(q*5)&1?k.s2:k.sh;else if(k.pat==='hoops')c=floor(v*4)&1?k.s2:k.sh;
    else if(k.pat==='halves')c=q<.5?k.sh:k.s2;else if(k.pat==='sash')c=abs(q-v)<.2?k.s2:k.sh;
    return i>=x1-1?shade(c,.76):c});
  if(ay>=.9)arm(sdOf(far),sA[far]);
  arm(sdOf(nr),sA[nr]);
  const hx=tx+fx*.6*U,hy=ty-5*U,hw=5.2*U,hT=5.4*U,af=k.hs===1?1.1*U:0;
  if(af)R(hx-fx*.4*U,hy-1.3*U,hw+af*2,4*U,k.hair);
  R(hx,hy,hw,hT,k.skin);
  if(k.hs!==2){R(hx,hy-.5*U,hw,(fy>.5?4.9:2.1)*U,k.hair);
    if(fy<=.5&&abs(fx)>.3)R(hx-fx*hw*.34,hy,hw*.36,3.7*U,k.hair);
    if(k.hs===3&&fy<-.9){R(hx-hw*.5,hy+1*U,1.5*U,5*U,k.hair);R(hx+hw*.5,hy+1*U,1.5*U,5*U,k.hair)}else if(k.hs===3)R(hx-fx*hw*.5,hy+1*U,fy>.5?hw*.6:1.8*U,5.4*U,k.hair);
    if(k.hs===4)R(hx,hy+1.4*U,hw,max(1,.9*U),WH)}
  if(fy<.3){const e=max(1,round(.8*U)),ey=hy+2.9*U;if(abs(fx)<.5){R(hx-1.2*U,ey,e,e,OUT);R(hx+1.3*U,ey,e,e,OUT)}else R(hx+fx*1.5*U,ey,e,e,OUT)}
  const o=a.slice();
  for(let y=1;y<hh-1;y++)for(let x=1;x<w-1;x++){const i=y*w+x;if(!a[i]&&(a[i-1]||a[i+1]||a[i-w]||a[i+w]))o[i]=OUT}
  let r={w,h:hh,d:o,ox:cx,oy:by+1};
  if(pose===11&&fr){ /* backflip, one quarter turn per frame */
    const n=fr&3,ww=n&1?hh:w,h2=n&1?w:hh,d=new Uint32Array(ww*h2);
    for(let y=0;y<hh;y++)for(let x=0;x<w;x++){const c=o[y*w+x];if(!c)continue;const[X,Y]=n===1?[hh-1-y,x]:n===2?[w-1-x,hh-1-y]:[y,w-1-x];d[Y*ww+X]=c}
    return{w:ww,h:h2,d,ox:ww/2,oy:h2*.8}}
  if(pose>=5&&pose<=7&&(abs(fx)>.35||pose!==6)){ /* lay the body flat */
    const d=new Uint32Array(w*hh),feetR=pose===6?fx<0:fx>=0;
    for(let y=0;y<hh;y++)for(let x=0;x<w;x++)d[feetR?(w-1-x)*hh+y:x*hh+hh-1-y]=o[y*w+x];
    r={w:hh,h:w,d,ox:hh/2,oy:w*.78}}
  return r}
/* head and shoulders for player cards, 30x30, facing the front. Same skin, hair and kit as on the pitch */
const busts=new Map();
function bust(k,num,seed){const id=[k.sh,k.s2,k.pat,num,seed].join();let s=busts.get(id);if(s)return s;
  const n=30,a=new Uint32Array(n*n),R=(x,y,w,h,c)=>{for(let j=y;j<y+h;j++)for(let i=x;i<x+w;i++)if(i>0&&j>0&&i<n-1&&j<n)a[j*n+i]=typeof c==='function'?c(i,j):c};
  const sk=k.skin,sd=shade(sk,.8),hr=k.hair,hl=shade(hr,1.35),kit=(i,j)=>{const q=(i-5)/20,v=(j-18)/12;let c=k.sh;
    if(k.pat==='stripes')c=floor(q*5)&1?k.s2:k.sh;else if(k.pat==='hoops')c=floor(v*4)&1?k.s2:k.sh;else if(k.pat==='halves')c=q<.5?k.sh:k.s2;else if(k.pat==='sash')c=abs(q-v)<.2?k.s2:k.sh;return i>22?shade(c,.78):c};
  if(k.hs===3)R(8,6,14,14,hr);if(k.hs===1){R(8,1,14,11,hr);R(7,3,16,7,hr)}
  R(7,18,16,1,kit);R(5,19,20,1,kit);R(4,20,22,10,kit);R(3,22,1,8,kit);R(26,22,1,8,(i,j)=>kit(25,j));
  for(const x of[7,22])R(x,23,1,7,(i,j)=>shade(kit(i,j),.6)); /* arms */
  R(12,15,6,4,sd);R(11,18,8,1,k.s2===k.sh?shade(k.sh,.7):k.s2);R(13,18,4,2,sd); /* neck and collar */
  R(10,4,10,12,sk);R(11,16,8,1,sd);R(19,5,1,11,sd);R(9,9,1,3,sk);R(20,9,1,3,sd); /* head and ears */
  if(k.hs!==2){R(10,3,10,4,hr);R(11,2,8,1,hr);R(12,3,4,1,hl);R(10,7,1,2,hr);R(19,7,1,2,hr)}else R(12,4,3,1,shade(sk,1.2));
  if(k.hs===3){R(9,4,1,14,hr);R(20,4,1,14,hr)}if(k.hs===4){R(10,6,10,2,WH);R(10,7,10,1,shade(WH,.8))}
  for(const x of[12,16]){R(x,8+(k.hs===4?1:0),2,1,k.hs===2?sd:shade(hr,.8));R(x,10,2,1,WH);R(x+(x>14?0:1),10,1,1,OUT)}
  R(15,11,1,2,sd);R(13,14,4,1,shade(sk,.55)); /* nose and mouth */
  const bd=seed%7;if(bd===2){R(10,12,1,3,hr);R(19,12,1,3,hr);R(11,14,2,2,hr);R(17,14,2,2,hr);R(12,15,6,2,hr)}else if(bd===5)R(13,13,4,1,hr);
  const t=String(num),c0=k.pat==='plain'||k.pat==='sash'?k.sh:0,lum=(c0&255)*.3+(c0>>8&255)*.6+(c0>>16&255)*.1,nc=c0&&lum>140?OUT:WH,nx=15-t.length*3; /* shirt number */
  if(!c0||k.pat==='sash')R(nx-1,20,t.length*6+1,9,k.sh===WH||(k.sh&255)>200&&(k.sh>>8&255)>200?OUT:shade(k.sh,.55));
  const nc2=!c0||k.pat==='sash'?WH:nc;[...t].forEach((ch,q)=>{const g=FD[ch.charCodeAt(0)-32];for(let i=0;i<5;i++)for(let j=0;j<7;j++)if(g[i]>>j&1)a[(21+j)*n+nx+q*6+i]=nc2});
  const o=a.slice();for(let y=0;y<n;y++)for(let x=1;x<n-1;x++){const i=y*n+x;if(!a[i]&&(a[i-1]||a[i+1]||a[i-n]||a[i+n]))o[i]=OUT}
  if(busts.size>300)busts.clear();s={w:n,h:n,d:o};busts.set(id,s);return s}
const blitX=(s,x,y,z)=>{for(let j=0;j<s.h;j++)for(let i=0;i<s.w;i++){const c=s.d[j*s.w+i];if(c)rect(x+i*z,y+j*z,z,z,c)}};
const STAR=['00100','11111','01110','11011'].map(r=>[...r].map(Number));
/* n stars out of 5, in halves. Returns nothing; 7 px apart at size 1 */
function starRow(n,x,y,z=1,c=YE){for(let q=0;q<5;q++)for(let j=0;j<4;j++)for(let i=0;i<5;i++)if(STAR[j][i])rect(x+(q*7+i)*z,y+j*z,z,z,n>=q+1||n>=q+.5&&i<3?c:C('#3a4060'))}
function blit(s,x,y){x=round(x-s.ox);y=round(y-s.oy);
  for(let j=max(0,-y);j<s.h&&j+y<H;j++){let p=j*s.w+max(0,-x),q=(j+y)*W+max(0,x),e=min(s.w,W-x);for(let i=max(0,-x);i<e;i++,p++,q++){const c=s.d[p];if(c)buf[q]=c}}}
