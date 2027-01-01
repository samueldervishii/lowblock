'use strict';
/* ============ season ============ */
const store={get(k,d){try{const v=localStorage.getItem('lowblock.'+k);return v?JSON.parse(v):d}catch(e){return d}},set(k,v){try{localStorage.setItem('lowblock.'+k,JSON.stringify(v))}catch(e){}}};
/* saves are checked when the game opens and when a code is loaded, so a damaged one can never stop the game. It is set aside as <key>.broken */
const isInt=(v,a,b)=>Number.isInteger(v)&&v>=a&&v<=b,isSave=(ok,v)=>{try{return!!ok(v)}catch(e){return false}};
const loadSave=(k,d,ok)=>{const v=store.get(k,null);if(v===null)return d;if(isSave(ok,v))return v;store.set(k+'.broken',v);return d};
/* fixtures, table and last results of a league between the clubs in ids */
const okTable=(l,ids)=>{const id=i=>ids.includes(i),n=v=>isInt(v,0,1e4);return isInt(l.round,0,7)&&l.rounds.length===7&&l.rounds.every(r=>r.length===4&&new Set(r.flat()).size===8&&r.every(g=>g.length===2&&g.every(id)))&&l.tab.every(t=>['p','w','d','l','f','a'].every(q=>n(t[q])))&&(!l.last||l.last.length===4&&l.last.every(g=>g.length===4&&id(g[0])&&id(g[1])&&n(g[2])&&n(g[3])))};
const okSeason=s=>isInt(s.me,0,OWN-1)&&okTable(s,[0,1,2,3,4,5,6,7])&&s.tab.length===OWN&&s.s.length===5&&s.s.every(v=>isInt(v,0,9))&&(!s.train||s.train.length<=3&&s.train.every(i=>isInt(i,0,4)));
const okHist=h=>h.every(q=>isInt(q.me,0,OWN-1)&&isInt(q.pos,1,8)&&['w','d','l','f','a'].every(k=>isInt(q[k],0,1e4)));
const CFG={diff:0,len:75,mute:false,music:true,cam:'auto',seen:false,team:0},cfg=Object.assign({},CFG,store.get('cfg',{}));
for(const[k,ok]of[['diff',isInt(cfg.diff,0,2)],['team',isInt(cfg.team,0,OWN-1)],['len',[45,75,120,180].includes(cfg.len)],['cam',['auto','behind','side'].includes(cfg.cam)]])if(!ok)cfg[k]=CFG[k];
camPref=cfg.cam;mute=cfg.mute;
const saveCfg=()=>{cfg.cam=camPref;cfg.mute=mute;store.set('cfg',cfg)};
let SE=loadSave('season',null,okSeason);
/* S is a league: the season (SE) or the career league (CA.lg). Its tab is indexed by club; ids lists who takes part, when not all do */
function mkRounds(ids){const r=[...ids],rounds=[];for(let k=0;k<7;k++){const g=[];for(let i=0;i<4;i++)g.push(k&1?[r[i],r[7-i]]:[r[7-i],r[i]]);rounds.push(g);r.splice(1,0,r.pop())}return rounds}
const mkTab=n=>Array.from({length:n},()=>({p:0,w:0,d:0,l:0,f:0,a:0}));
function newSeason(me){SE={me,round:0,rounds:mkRounds([0,1,2,3,4,5,6,7]),tab:mkTab(OWN),s:[...T[me].s],last:null,train:null};store.set('season',SE);keepSave()}
/* ask the browser not to clear the save */
function keepSave(){if(navigator.storage&&navigator.storage.persist)navigator.storage.persist().catch(()=>{})}
const fixture=(S=SE)=>S.rounds[S.round].find(g=>g.includes(S.me)),oppOf=(S=SE)=>{const f=fixture(S);return f[0]===S.me?f[1]:f[0]};
const addRes=(S,h,a,x,y)=>{const H1=S.tab[h],A1=S.tab[a];H1.p++;A1.p++;H1.f+=x;H1.a+=y;A1.f+=y;A1.a+=x;if(x>y){H1.w++;A1.l++}else if(x<y){A1.w++;H1.l++}else{H1.d++;A1.d++}};
const pts=t=>t.w*3+t.d,table=(S=SE)=>S.tab.map((t,i)=>({...t,i})).filter(t=>!S.ids||S.ids.includes(t.i)).sort((a,b)=>pts(b)-pts(a)||(b.f-b.a)-(a.f-a.a)||b.f-a.f||a.i-b.i);
function poi(l){let k=0,p=random();const e=exp(-l);while(p>e&&k<7){k++;p*=random()}return k}
/* enter the match just played and make up the other three */
function playRound(S){const res=[];for(const[h,a]of S.rounds[S.round]){let x,y;if(h===S.me||a===S.me){const mine=M.score[0],th=M.score[1];[x,y]=h===S.me?[mine,th]:[th,mine]}else{const q=(T[h].s.reduce((m,n)=>m+n)-T[a].s.reduce((m,n)=>m+n))*.12;x=poi(max(.4,1.6+q));y=poi(max(.4,1.3-q))}addRes(S,h,a,x,y);res.push([h,a,x,y])}
  S.last=res;S.round++}
function seasonResult(){if(M.counted||SE.round>=7)return;M.counted=true;playRound(SE);const o=[0,1,2,3,4].filter(i=>SE.s[i]<7).sort(()=>random()-.5).slice(0,3);SE.train=SE.round<7&&o.length?o:null;logSeason();store.set('season',SE)}
/* past seasons: one line each, added once when a season is finished */
let HI=loadSave('history',[],okHist);
function logSeason(){if(!SE||SE.round<7||SE.logged)return;const t=table(),k=t.findIndex(q=>q.i===SE.me),{w,d,l,f,a}=t[k];HI.push({me:SE.me,pos:k+1,w,d,l,f,a});store.set('history',HI);SE.logged=true;store.set('season',SE)}
logSeason(); /* a season finished before history existed */
function dropSeason(){SE=null;store.set('season',null)}
