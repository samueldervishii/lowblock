'use strict';
/* ============ sound: ElevenLabs recordings in sfx/, mixed here ============ */
let ac,master,bedG,mute=false,songN=null,songEnd=0,nextSong=3;
const SB={},busy={};
const PASS=['pass','pass2','pass3','pass4'],CORE=[...PASS,'shoot','bounce','post','net','save','slide','wshort','wlong','bed','ooh','groan','roar','horn','claps'];
let themeG=null,started=false;
const songKey=i=>'song_'+T[i].c;
function load(n){if(!ac||SB[n]||busy[n])return busy[n];
  return busy[n]=fetch('sfx/'+n+'.mp3').then(r=>{if(!r.ok)throw 0;return r.arrayBuffer()}).then(a=>new Promise((y,x)=>{const p=ac.decodeAudioData(a,y,x);if(p&&p.catch)p.catch(x)})).then(b=>{SB[n]=b;delete busy[n];if(n==='bed')startBed();if(n==='theme')startTheme()}).catch(()=>{delete busy[n]})}
function loadMatch(){if(!ac||!M||M.demo)return;for(const k in SB)if(k.startsWith('song_')&&!M.ids.some(i=>k===songKey(i)))delete SB[k];CORE.forEach(load);/* again, in case the network failed the first time */M.ids.forEach(i=>i!==OWN&&load(songKey(i)))}
function startBed(){if(bedG||!SB.bed)return;const b=SB.bed,n=b.length,F=floor(ac.sampleRate*.8),L=n-F,x=ac.createBuffer(1,L,ac.sampleRate),s=b.getChannelData(0),d=x.getChannelData(0);
  for(let i=0;i<L;i++)d[i]=i<F?s[i]*sqrt(i/F)+s[L+i]*sqrt(1-i/F):s[i]; /* crossfade so the loop has no seam */
  const q=ac.createBufferSource();q.buffer=x;q.loop=true;bedG=ac.createGain();bedG.gain.value=0;q.connect(bedG);bedG.connect(master);q.start()}
/* menu music: loops on every menu page, fades out at kick-off */
function startTheme(){if(themeG||!SB.theme)return;const q=ac.createBufferSource();q.buffer=SB.theme;q.loop=true;q.loopStart=.4;q.loopEnd=.4+64*60/124;/* 16 bars at 124 bpm */themeG=ac.createGain();themeG.gain.value=0;q.connect(themeG);themeG.connect(master);q.start()}
function audio(){
  if(ac){if(ac.state!=='running')ac.resume().catch(()=>{});return}
  try{ac=new(window.AudioContext||window.webkitAudioContext)();master=ac.createGain();master.gain.value=mute?0:.9;const k=ac.createDynamicsCompressor();k.threshold.value=-12;k.ratio.value=4;k.attack.value=.004;k.release.value=.2;master.connect(k);k.connect(ac.destination);
    load('theme');CORE.forEach(load);loadMatch()}catch(e){ac=null}}
/* phones only unlock sound at the end of a touch, so listen for that too */
for(const t of['pointerup','touchend','click'])addEventListener(t,audio,{passive:true});
const ok=()=>ac&&!mute&&ac.state==='running'&&!(M&&M.demo&&scr==='title'&&stepping);let stepping=false;
function play(n,v=1,pan=0,w=0,rate=1){if(!ok()||!SB[n])return null;const s=ac.createBufferSource(),g=ac.createGain();s.buffer=SB[n];s.playbackRate.value=rate;g.gain.value=v;s.connect(g);let o=g;if(ac.createStereoPanner&&pan){o=ac.createStereoPanner();o.pan.value=pan;g.connect(o)}o.connect(master);s.start(ac.currentTime+w);return{s,g}}
const sing=(i,v,pan,w=0,rate=1)=>{const k=i===OWN?'claps':songKey(i);/* your own club has no chant recording */songN=play(k,v,pan,w,rate);if(songN)songEnd=clock+w+SB[k].duration/rate;return songN};
const vary=a=>1+(random()-.5)*a;
function hush(f=.35){if(songN){try{songN.g.gain.setTargetAtTime(0,ac.currentTime,f);songN.s.stop(ac.currentTime+f*5)}catch(e){}songN=null}}
/* a ball touch: any loaded pass recording except the one just used */
let lastPass='';
function tap(v,rate){const a=PASS.filter(n=>SB[n]),b=a.filter(n=>n!==lastPass);lastPass=pick(b.length?b:a)||'';if(lastPass)play(lastPass,v,0,0,rate)}
const snd={
  kick(p=.5){p=clamp(p,.2,1.1);p>.62?play('shoot',.45+p*.5,0,0,vary(.1)):tap(.35+p*.6,vary(.14))},
  trap(v){tap(clamp(v/18,.12,.6)*.6,.84*vary(.1))},
  touch(){tap(.11,1.25*vary(.2))},
  bounce(v){play('bounce',clamp(v/13,.12,.75),0,0,vary(.12))},
  head(){play('bounce',.7,0,0,1.25)},
  whistle(k='short'){const a=(n,w=0,v=.5)=>play(n,v,0,w);if(k==='foul'){a('wshort');a('wshort',.38)}else if(k==='half'){a('wshort');a('wlong',.5)}else if(k==='full'){a('wshort');a('wshort',.5);a('wlong',1)}else if(k==='short')a('wshort');else a('wlong')},
  post(){play('post',1)},net(){play('net',.8)},save(){play('save',.9)},ui(){play('pass',.25,0,0,1.7)},
  tackle(){play('slide',.55,0,0,vary(.1))},steal(){tap(.5,.72)},
  horn(){play('horn',.4,.3,.5);play('horn',.45,.3,1)},
  goal(t){hush(.08);const home=t===0;play('roar',home?1:.4,home?0:.5);if(home){play('roar',.55,-.3,2.2,1.06);snd.horn()}else play('groan',.9,-.2,.15);sing(M.ids[t],home?.95:.45,home?0:.5,1.6)},
  ooh(){play('ooh',.8)},groan(){play('groan',.6)}};
function crowdVol(){if(themeG)themeG.gain.setTargetAtTime(started&&cfg.music&&!['match','half','full'].includes(scr)?.5:0,ac.currentTime,.35);if(!ac||!bedG)return;const on=M&&scr==='match'&&!paused;bedG.gain.setTargetAtTime(!on?(scr==='match'?.03:.08):.16+excite*.4,ac.currentTime,.3);if((scr!=='match'||paused)&&songN&&scr!=='half'&&scr!=='full')hush();
  if(on&&M.state!=='goal'&&!songN&&clock>nextSong){const r=random(),up=M.score[0]-M.score[1],own=r<.62+clamp(up*.08,-.15,.15);
    if(r>.9){songN=play('claps',.5);songEnd=clock+6}else sing(M.ids[own?0:1],own?.42+excite*.2:.2,own?-.15:.6)}
  if(songN&&clock>songEnd){songN=null;nextSong=clock+2.5+random()*6}}
