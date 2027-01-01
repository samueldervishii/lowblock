'use strict';
/* ============ loop ============ */
let last=0,acc=0;
function frame(t){requestAnimationFrame(frame);const dt=min(.1,(t-last)/1000||0);last=t;tick(dt)}
function tick(dt){readInput();
  if(!paused&&(scr==='match'||scr==='title')){acc+=dt;let n=0;while(acc>=1/60&&n++<6){if(M.msgL>0)M.msgL-=1/60;stepping=true;step(1/60);stepping=false;acc-=1/60;if(scr!=='match'&&scr!=='title')break}if(n>=6)acc=0}else{clock+=dt;uiT+=dt}
  btns=[];if(scr==='match'||scr==='title')camSetup();
  else if(looksFor!==scr){mkLooks();spr.clear();looksFor=scr}
  if(scr==='match'||scr==='title')looksFor='';
  screens[scr]();if(focus>=btns.length)focus=0;crowdVol();ctx.putImageData(img,0,0)}
let looksFor='';
/* the game can be open in two tabs. When the other one saves, start again from that save, or this one would write old progress over it */
addEventListener('storage',e=>{if(!e.key||/^lowblock\.(career|season|history)$/.test(e.key))location.reload()});
addEventListener('pageshow',e=>{if(e.persisted)location.reload()});
window.lowBlock={get M(){return M},get scr(){return scr},go:go2,newMatch,step,cfg,tick,get SE(){return SE},get SB(){return SB},get ac(){return ac},cam,goal,btns:()=>btns,set paused(v){paused=v},setCam(v){camPref=v}};
mountClub();newMatch(0,1,{demo:1,len:60});resize();requestAnimationFrame(frame);cv.focus({preventScroll:true});
