'use strict';
/* ============ helpers ============ */
const cv=document.getElementById('c'),ctx=cv.getContext('2d',{alpha:false});
const {abs,min,max,floor,round,sin,cos,atan2,hypot,sqrt,PI,random,sign,ceil,exp}=Math;
const clamp=(v,a,b)=>v<a?a:v>b?b:v,lerp=(a,b,t)=>a+(b-a)*t;
const gauss=()=>(random()+random()+random()-1.5)*1.2;
const pick=a=>a[floor(random()*a.length)];
const adiff=(a,b)=>{let d=(a-b)%(2*PI);if(d>PI)d-=2*PI;if(d<-PI)d+=2*PI;return d};
const C=h=>{const n=parseInt(h.slice(1),16);return(0xff000000|((n&255)<<16)|(n&0xff00)|(n>>16))>>>0};
const shade=(c,f)=>{const r=min(255,(c&255)*f),g=min(255,((c>>8)&255)*f),b=min(255,((c>>16)&255)*f);return(0xff000000|(b<<16)|(g<<8)|r)>>>0};
const calm=matchMedia('(prefers-reduced-motion:reduce)').matches;
const BAY=[0,8,2,10,12,4,14,6,3,11,1,9,15,7,13,5].map(v=>v/16);

/* teletext palette */
const K=C('#0a0a14'),WH=C('#f6f4ea'),RE=C('#e8352c'),GR=C('#35d24c'),YE=C('#ffe03a'),BL=C('#2438e0'),MA=C('#f052d6'),CY=C('#45e0f2'),GY=C('#8b90a6'),DK=C('#1b1d30');

/* ============ framebuffer ============ */
let W=200,H=400,S=2,buf,img;
function resize(){
  const w=innerWidth,h=innerHeight,d=devicePixelRatio||1;
  S=max(1/d,round(min(w,h)/190*d)/d);
  W=ceil(w/S);H=ceil(h/S);
  cv.width=W;cv.height=H;cv.style.width=W*S+'px';cv.style.height=H*S+'px';
  img=ctx.createImageData(W,H);buf=new Uint32Array(img.data.buffer);
  if(M)snapCam();
}
const px=(x,y,c)=>{if(x>=0&&y>=0&&x<W&&y<H)buf[y*W+x]=c};
function bl(i,c,a){const d=buf[i],q=1-a;
  buf[i]=(0xff000000|(((d>>16&255)*q+(c>>16&255)*a)<<16)|(((d>>8&255)*q+(c>>8&255)*a)<<8)|((d&255)*q+(c&255)*a))>>>0}
function rect(x,y,w,h,c,a=1){x=round(x);y=round(y);w=round(w);h=round(h);
  const x0=max(0,x),x1=min(W,x+w),y0=max(0,y),y1=min(H,y+h);
  for(let j=y0;j<y1;j++)for(let i=j*W+x0,e=j*W+x1;i<e;i++)a===1?buf[i]=c:bl(i,c,a)}
function box(x,y,w,h,c){rect(x,y,w,1,c);rect(x,y+h-1,w,1,c);rect(x,y,1,h,c);rect(x+w-1,y,1,h,c)}
function disc(cx,cy,r,c,a=1,ry=r){cx=round(cx);cy=round(cy);
  for(let y=-ceil(ry);y<=ry;y++){const yy=cy+y;if(yy<0||yy>=H)continue;const q=1-(y*y)/(ry*ry+.01);if(q<0)continue;const w=round(r*sqrt(q));
    for(let x=max(0,cx-w);x<=min(W-1,cx+w);x++)a===1?buf[yy*W+x]=c:bl(yy*W+x,c,a)}}
function ring(cx,cy,r,c,a=1,ry=r){const n=max(12,ceil(r*7));let l=-1;
  for(let i=0;i<n;i++){const x=round(cx+cos(i/n*2*PI)*r),y=round(cy+sin(i/n*2*PI)*ry);if(x<0||y<0||x>=W||y>=H)continue;const k=y*W+x;if(k!==l)a===1?buf[k]=c:bl(k,c,a);l=k}}
function line(x0,y0,x1,y1,c,a=1,t=1){
  const n=ceil(max(abs(x1-x0),abs(y1-y0)));if(n>1400)return;
  for(let i=0;i<=n;i++){const k=n?i/n:0,x=round(x0+(x1-x0)*k),y=round(y0+(y1-y0)*k);
    if(t<=1){if(x>=0&&y>=0&&x<W&&y<H)a===1?buf[y*W+x]=c:bl(y*W+x,c,a)}else rect(x-(t>>1),y-(t>>1),t,t,c,a)}}

/* 5x7 font, ascii 32..90, column bytes */
const FD='0000000000 00005F0000 0007000700 147F147F14 242A7F2A12 2313086462 3649562050 0008070300 001C224100 0041221C00 2A1C7F1C2A 08083E0808 0080703000 0808080808 0000606000 2010080402 3E5149453E 00427F4000 7249494946 2141494D33 1814127F10 2745454539 3C4A494931 4121110907 3649494936 464949291E 0000140000 0040340000 0008142241 1414141414 0041221408 0201590906 3E415D594E 7C1211127C 7F49494936 3E41414122 7F4141413E 7F49494941 7F09090901 3E41415173 7F0808087F 00417F4100 2040413F01 7F08142241 7F40404040 7F021C027F 7F0408107F 3E4141413E 7F09090906 3E4151215E 7F09192946 2649494932 03017F0103 3F4040403F 1F2040201F 3F4038403F 6314081463 0304780403 6159494D43'.split(' ').map(s=>[0,2,4,6,8].map(i=>parseInt(s.substr(i,2),16)));
function text(s,x,y,c,sx=1,sy=sx,al=0){s=String(s).toUpperCase();
  const w=s.length*6*sx-sx;if(al===1)x-=w/2;else if(al===2)x-=w;x=round(x);y=round(y);
  for(const ch of s){const g=FD[ch.charCodeAt(0)-32];if(g)for(let i=0;i<5;i++)for(let j=0;j<8;j++)if(g[i]>>j&1)sx===1&&sy===1?px(x+i,y+j,c):rect(x+i*sx,y+j*sy,sx,sy,c);x+=6*sx}return w}
function stext(s,x,y,c,sx=1,sy=sx,al=0){text(s,x+1,y+1,K,sx,sy,al);return text(s,x,y,c,sx,sy,al)}
