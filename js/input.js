'use strict';
/* ============ input ============ */
const keys={},ptr=new Map();
const inp={x:0,y:0,sprint:false,js:null,reset(){this.x=this.y=0;this.sprint=false;this.js=null;passHold=shootHold=0;for(const k in keys)keys[k]=false;ptr.clear()}};
let touch=matchMedia('(pointer:coarse)').matches,focus=0,showF=false,btns=[];
const fb=e=>[e.clientX/S,e.clientY/S];
function padPos(){const r=min(20,W*.1),g=W<H?10:0;return{r,pass:[W-r*3.1-4,H-r-8-g],shoot:[W-r-7,H-r*2.5-10-g]}}
addEventListener('pointerdown',e=>{e.preventDefault();audio();if(e.pointerType==='touch')touch=true;else if(e.pointerType==='mouse'&&scr!=='match')touch=false;
  const[x,y]=fb(e);showF=false;if(!started)return;
  const hit=btns.find(b=>x>=b.x-2&&x<b.x+b.w+2&&y>=b.y-2&&y<b.y+b.h+2);
  if(hit){dropBtns();ptr.set(e.pointerId,{b:hit});hit.dn=true;dnBtn=hit.id;return}
  if(scr!=='match'||paused)return;
  if(M.state==='goal'){if(M.stT<GOALT-2&&M.stT>.05)M.stT=.05;return}
  const p=padPos();for(const n of['pass','shoot'])if(hypot(x-p[n][0],y-p[n][1])<p.r+5){ptr.set(e.pointerId,{pad:n});pressBtn(n);return}
  if(!inp.js&&x<W*.62){touch=true;inp.js={id:e.pointerId,x0:x,y0:y,x,y};ptr.set(e.pointerId,{js:1})}
},{passive:false});
let dnBtn='';
/* one button at a time: two fingers on BUY must not buy twice. The last finger down counts */
function dropBtns(){for(const[i,q]of ptr)if(q.b)ptr.delete(i)}
addEventListener('pointermove',e=>{const j=inp.js;if(j&&j.id===e.pointerId){[j.x,j.y]=fb(e);const dx=j.x-j.x0,dy=j.y-j.y0,d=hypot(dx,dy);if(d>30){j.x0+=dx/d*(d-30);j.y0+=dy/d*(d-30)}}},{passive:true});
function begin(){if(started)return false;started=true;focus=0;play('wshort',.4);return true}
function pup(e){if(e.type==='pointerup'&&begin())return;const q=ptr.get(e.pointerId);ptr.delete(e.pointerId);dnBtn='';if(!q)return;if(q.js)inp.js=null;if(q.pad)releaseBtn(q.pad);
  if(q.b&&e.type==='pointerup'){const[x,y]=fb(e);if(x>=q.b.x-8&&x<q.b.x+q.b.w+8&&y>=q.b.y-8&&y<q.b.y+q.b.h+8){snd.ui();q.b.fn()}}}
addEventListener('pointerup',pup);addEventListener('pointercancel',pup);
for(const t of['touchstart','touchmove','gesturestart','contextmenu','dblclick'])addEventListener(t,e=>e.preventDefault(),{passive:false});
const PK=['KeyJ','KeyZ','Space'],SK=['KeyK','KeyX','Enter'];
addEventListener('keydown',e=>{if(e.metaKey||e.ctrlKey||e.altKey)return;const c=e.code;if(/^(Arrow|Space|Enter|Key|Shift|Escape)/.test(c)&&c!=='Tab')e.preventDefault();if(e.repeat)return;audio();if(/^(Meta|Control|Alt|Tab)/.test(c))return;if(begin()){showF=true;return}keys[c]=true;
  if(scr==='match'&&!paused){touch=false;if(M.state==='goal'&&(PK.includes(c)||SK.includes(c))&&M.stT<GOALT-2&&M.stT>.05)M.stT=.05;if(PK.includes(c))pressBtn('pass');if(SK.includes(c))pressBtn('shoot');if(c==='KeyC')cycCam();if(c==='KeyP'||c==='Escape')pause();return}
  showF=true;if(c==='ArrowDown'||c==='ArrowRight'||c==='KeyS'||c==='KeyD')focus=(focus+1)%max(1,btns.length);else if(c==='ArrowUp'||c==='ArrowLeft'||c==='KeyW'||c==='KeyA')focus=(focus+btns.length-1)%max(1,btns.length);
  else if(c==='Enter'||c==='Space'||c==='KeyK'||c==='KeyJ'){const b=btns[focus];if(b){snd.ui();b.fn()}}else if(c==='Escape'||c==='KeyP'){if(paused)paused=false}});
addEventListener('keyup',e=>{keys[e.code]=false;if(PK.includes(e.code))releaseBtn('pass');if(SK.includes(e.code))releaseBtn('shoot')});
addEventListener('blur',()=>{inp.reset();if(scr==='match'&&!M.demo)paused=true});
document.addEventListener('visibilitychange',()=>{if(document.hidden){if(scr==='match')paused=true;if(ac)ac.suspend().catch(()=>{})}});
addEventListener('resize',resize);
function readInput(){let x=(keys.ArrowRight||keys.KeyD?1:0)-(keys.ArrowLeft||keys.KeyA?1:0),y=(keys.ArrowUp||keys.KeyW?1:0)-(keys.ArrowDown||keys.KeyS?1:0),sp=keys.ShiftLeft||keys.ShiftRight;
  const j=inp.js;if(j){const dx=j.x-j.x0,dy=j.y-j.y0,d=hypot(dx,dy);if(d>3){const m=min(1,d/14);x=dx/d*m;y=-dy/d*m;sp=d>23}else x=y=0}else{const d=hypot(x,y);if(d>1){x/=d;y/=d}}
  inp.x=x;inp.y=y;inp.sprint=!!sp}
const cycCam=()=>{const s=cam.side;camPref=s?'behind':'side';saveCfg();snapCam()};
let paused=false;const pause=()=>{paused=true;focus=0;inp.reset()};
