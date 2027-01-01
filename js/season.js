'use strict';
/* ============ season ============ */
const store={get(k,d){try{const v=localStorage.getItem('lowblock.'+k);return v?JSON.parse(v):d}catch(e){return d}},set(k,v){try{localStorage.setItem('lowblock.'+k,JSON.stringify(v))}catch(e){}}};
const cfg=Object.assign({diff:0,len:75,mute:false,music:true,cam:'auto',seen:false,team:0},store.get('cfg',{}));camPref=cfg.cam;mute=cfg.mute;
const saveCfg=()=>{cfg.cam=camPref;cfg.mute=mute;store.set('cfg',cfg)};
let SE=store.get('season',null);
function newSeason(me){const r=[0,1,2,3,4,5,6,7],rounds=[];for(let k=0;k<7;k++){const g=[];for(let i=0;i<4;i++)g.push(k&1?[r[i],r[7-i]]:[r[7-i],r[i]]);rounds.push(g);r.splice(1,0,r.pop())}
  SE={me,round:0,rounds,tab:T.slice(0,OWN).map(()=>({p:0,w:0,d:0,l:0,f:0,a:0})),s:[...T[me].s],last:null,train:null};store.set('season',SE);keepSave()}
/* ask the browser not to clear the save */
function keepSave(){if(navigator.storage&&navigator.storage.persist)navigator.storage.persist().catch(()=>{})}
const fixture=()=>SE.rounds[SE.round].find(g=>g.includes(SE.me)),oppOf=()=>{const f=fixture();return f[0]===SE.me?f[1]:f[0]};
const addRes=(h,a,x,y)=>{const H1=SE.tab[h],A1=SE.tab[a];H1.p++;A1.p++;H1.f+=x;H1.a+=y;A1.f+=y;A1.a+=x;if(x>y){H1.w++;A1.l++}else if(x<y){A1.w++;H1.l++}else{H1.d++;A1.d++}};
const pts=t=>t.w*3+t.d,table=()=>SE.tab.map((t,i)=>({...t,i})).sort((a,b)=>pts(b)-pts(a)||(b.f-b.a)-(a.f-a.a)||b.f-a.f||a.i-b.i);
function poi(l){let k=0,p=random();const e=exp(-l);while(p>e&&k<7){k++;p*=random()}return k}
function seasonResult(){if(M.counted||SE.round>=7)return;M.counted=true;const res=[];for(const[h,a]of SE.rounds[SE.round]){let x,y;if(h===SE.me||a===SE.me){const mine=M.score[0],th=M.score[1];[x,y]=h===SE.me?[mine,th]:[th,mine]}else{const q=(T[h].s.reduce((m,n)=>m+n)-T[a].s.reduce((m,n)=>m+n))*.12;x=poi(max(.4,1.6+q));y=poi(max(.4,1.3-q))}addRes(h,a,x,y);res.push([h,a,x,y])}
  SE.last=res;SE.round++;const o=[0,1,2,3,4].filter(i=>SE.s[i]<7).sort(()=>random()-.5).slice(0,3);SE.train=SE.round<7&&o.length?o:null;logSeason();store.set('season',SE)}
/* past seasons: one line each, added once when a season is finished */
let HI=store.get('history',[]);
function logSeason(){if(!SE||SE.round<7||SE.logged)return;const t=table(),k=t.findIndex(q=>q.i===SE.me),{w,d,l,f,a}=t[k];HI.push({me:SE.me,pos:k+1,w,d,l,f,a});store.set('history',HI);SE.logged=true;store.set('season',SE)}
logSeason(); /* a season finished before history existed */
function dropSeason(){SE=null;store.set('season',null)}
