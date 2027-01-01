'use strict';
/* ============ career: the player's own club, kept in T[OWN] ============ */
const KITC=[['WHITE','#f6f4ea'],['SILVER','#a8aebf'],['BLACK','#22232f'],['NAVY','#1c2c6e'],['BLUE','#1f5fd0'],['SKY','#6fd0e8'],['TEAL','#128a8a'],['GREEN','#149a5c'],['LIME','#c8f05a'],['YELLOW','#f7e04a'],['GOLD','#f2b318'],['ORANGE','#f0802a'],['RED','#d8282c'],['WINE','#8a1c3c'],['PINK','#f058a8'],['PURPLE','#6a2fb8'],['BROWN','#7a4a2c']],KITP=['plain','stripes','hoops','halves','sash'];
let CA=store.get('career',null);
const saveCareer=()=>store.set('career',CA);
/* coins: what a league match and a final position are worth. Goals stop at five, so long matches are not a shortcut */
const COIN={start:200,win:100,draw:40,loss:15,goal:15,maxGoals:5,diff:[1,1.25,1.5],place:[600,400,300,220,160,120,90,60],train:[0,60,120,220,360,550,800]}; /* train[v]: from v to v+1 */
let PAY=null; /* the last payout, for the screen after a match */
/* eight clubs: yours and seven others. The club that finished lowest sits the next season out */
function newLeague(){const all=[...Array(OWN).keys()],old=CA.lg,out=old?table(old).reverse().find(t=>t.i!==OWN).i:floor(random()*OWN),ids=[OWN,...all.filter(i=>i!==out).sort(()=>random()-.5)];
  CA.lg={me:OWN,ids,round:0,rounds:mkRounds(ids),tab:mkTab(OWN+1),last:null};CA.sn=(CA.sn||0)+1;saveCareer()}
const myPos=()=>table(CA.lg).findIndex(t=>t.i===OWN)+1;
function pay(x,y){const r=[x>y?['WIN',COIN.win]:x<y?['DEFEAT',COIN.loss]:['DRAW',COIN.draw]],g=min(x,COIN.maxGoals);if(g)r.push([g+(g>1?' GOALS':' GOAL'),g*COIN.goal]);
  const s=r.reduce((a,q)=>a+q[1],0),b=round(s*(COIN.diff[cfg.diff]-1));if(b)r.push([DIFF[cfg.diff].n+' BONUS',b]);
  if(CA.lg.round>=7){const p=myPos();CA.past.push(p);r.push([ord(p)+' PLACE PRIZE',COIN.place[p-1]])}
  const total=r.reduce((a,q)=>a+q[1],0);CA.coins+=total;PAY={r,total}}
/* put the saved club where the match and the screens can find it. Fills in what older saves do not have */
function mountClub(){if(!CA){T.length=OWN;return}CA.coins??=COIN.start;CA.past??=[];const k=CA.k;T[OWN]={n:CA.n,c:CA.c,k,a:k,sq:CA.sq,pl:CA.sq.map(p=>p.n),s:[0,1,2,3,4].map(i=>i===4?CA.sq[0].s[4]:round(CA.sq.slice(1,7).reduce((a,p)=>a+p.s[i],0)/6))};pLooks.clear();busts.clear();if(!CA.lg)newLeague();if(!CA.mk){newMarket();saveCareer()}}
/* accents become plain letters, anything the pixel font cannot draw is dropped */
const cleanName=s=>s.normalize('NFD').toUpperCase().replace(/[^A-Z0-9 .&'-]/g,'').replace(/\s+/g,' ').trim().slice(0,12).trim();
const nameError=n=>n.replace(/[^A-Z0-9]/g,'').length<3?'USE AT LEAST 3 LETTERS':T.slice(0,OWN).some(t=>t.n===n)?'THAT CLUB ALREADY EXISTS':'';
/* three letters for the scoreboard, never the same as another club's */
function clubCode(n){const l=n.replace(/[^A-Z0-9]/g,''),used=T.slice(0,OWN).map(t=>t.c);for(let i=1;i<l.length-1;i++)for(let j=i+1;j<l.length;j++){const c=l[0]+l[i]+l[j];if(!used.includes(c))return c}return l.slice(0,2)+'X'}
/* a modest squad: mostly two stars, with one starter who stands out */
function newClub(n,k){const pool=[...NAMES3].sort(()=>random()-.5),face=400+floor(random()*9000),sq=mkSquad({s:[2,2,2,2,3]},floor(random()*1e9),j=>pool[j],j=>face+j),star=sq[1+floor(random()*6)],by={DF:[3,0],MF:[2,0],FW:[1,0]}[star.pos];star.s[by[0]]=min(7,star.s[by[0]]+3);star.s[by[1]]+=1;
  CA={n,c:clubCode(n),k,sq,rec:{w:0,d:0,l:0,f:0,a:0}};saveCareer();mountClub();keepSave()}
function editClub(n,k){CA.n=n;CA.c=clubCode(n);CA.k=k;saveCareer();mountClub()}
function dropClub(){CA=null;saveCareer();mountClub()}
/* one step up in stat k. Returns what stopped it, or '' */
function train(p,k){const v=p.s[k],c=COIN.train[v];if(v>=7)return'ALREADY AT THE TOP';if(CA.coins<c)return'NOT ENOUGH COINS';CA.coins-=c;p.s[k]++;saveCareer();mountClub();return''}
/* the order of CA.sq is the team: the first STARTERS play, each in the position SQPOS gives that place. Only keepers go in goal */
const STARTERS=7;
function swapPlayers(i,j){const q=CA.sq;if(i===j||(q[i].pos==='GK')!==(q[j].pos==='GK'))return;[q[i],q[j]]=[q[j],q[i]];saveCareer();mountClub()}
/* swap until no swap makes the team better. A player in their own position wins a tie */
function bestTeam(){const q=CA.sq,v=(p,i)=>i<STARTERS?rate(p,SQPOS[i])+(p.pos===SQPOS[i]?.05:0):0;let go=true,n=0;
  while(go&&n++<50){go=false;for(let i=0;i<STARTERS;i++)for(let j=i+1;j<q.length;j++){if((q[i].pos==='GK')!==(q[j].pos==='GK'))continue;if(v(q[j],i)+v(q[i],j)>v(q[i],i)+v(q[j],j)+1e-6){[q[i],q[j]]=[q[j],q[i]];go=true}}}saveCareer();mountClub()}
/* ---- transfers: CA.mk holds the players for sale, each with a price c. It changes after every league round ---- */
const SQMAX=22,SQMIN=16,MKSIZE=9;
/* what the stats would cost to train, counting each by how much the position needs it. Selling pays half, so a training step always costs more than it adds to the sale */
const worth=p=>{const w=STW[p.pos],tot=w.reduce((a,v)=>a+v);return max(20,round(p.s.reduce((a,v,k)=>a+COIN.train.slice(1,v).reduce((x,c)=>x+c,0)*w[k],0)*.175/tot)*10)},sellFor=p=>round(worth(p)*.5);
function newMarket(){const used=new Set(CA.sq.map(p=>p.n)),pool=NAMES3.filter(n=>!used.has(n)).sort(()=>random()-.5),list=['GK','DF','DF','MF','MF','FW','FW'];while(list.length<MKSIZE)list.push(pick(['DF','MF','FW']));
  CA.mk=list.map((pos,i)=>{const q=2+floor(random()**1.5*4.4),v=()=>floor(random()*3)-1,st=x=>clamp(x,1,7),s=pos==='GK'?[2,1,st(q-1),2,st(q+(random()<.3?1:0))]:[...SQPOFF[pos].map(o=>st(q+o+v())),1],p={n:pool[i],num:freeNum(),pos,s,seed:10000+floor(random()*89999)};p.c=round(worth(p)*(.85+random()*.35)/10)*10;return p}).sort((a,b)=>b.c-a.c)}
const freeNum=()=>{const u=CA.sq.map(p=>p.num);let n=23+floor(random()*76);while(u.includes(n))n=1+n%99;return n};
/* both return what stopped the deal, or '' */
function buy(p){if(CA.sq.length>=SQMAX)return'SQUAD FULL, SELL FIRST';if(CA.coins<p.c)return'NOT ENOUGH COINS';CA.coins-=p.c;CA.mk=CA.mk.filter(q=>q!==p);const{c,...me}=p;if(CA.sq.some(q=>q.num===me.num))me.num=freeNum();CA.sq.push(me);saveCareer();mountClub();return''}
const cantSell=p=>CA.sq.length<=SQMIN?'YOU NEED '+SQMIN+' PLAYERS':p.pos==='GK'&&CA.sq.filter(q=>q.pos==='GK').length<3?'YOU NEED TWO KEEPERS':p.pos!=='GK'&&CA.sq.filter(q=>q.pos!=='GK').length<=10?'YOU NEED TEN OUTFIELDERS':'';
function sell(p){const q=CA.sq,e=cantSell(p);if(e)return e;let i=q.indexOf(p);
  if(i<STARTERS){let b=-1;for(let j=STARTERS;j<q.length;j++)if((q[j].pos==='GK')===(p.pos==='GK')&&(b<0||rate(q[j],SQPOS[i])>rate(q[b],SQPOS[i])))b=j;[q[i],q[b]]=[q[b],q[i]];i=b} /* the best of the bench takes the place */
  CA.coins+=sellFor(p);q.splice(i,1);saveCareer();mountClub();return''}
function careerResult(){if(M.counted||!CA)return;M.counted=true;const r=CA.rec,[x,y]=M.score;r.f+=x;r.a+=y;x>y?r.w++:x<y?r.l++:r.d++;if(M.league&&CA.lg.round<7){playRound(CA.lg);pay(x,y);newMarket()}saveCareer()}
/* is a loaded career complete enough to play with? */
const okCareer=c=>{const int=(v,a,b)=>Number.isInteger(v)&&v>=a&&v<=b,hex=h=>/^#[0-9a-f]{6}$/.test(h),okP=p=>/^[A-Z]{2,9}$/.test(p.n)&&int(p.num,1,99)&&!!STW[p.pos]&&int(p.seed,0,1e6)&&p.s.length===5&&p.s.every(v=>int(v,1,7));
  return c.n===cleanName(c.n)&&!nameError(c.n)&&/^[A-Z0-9]{3}$/.test(c.c)&&c.k.length===5&&[0,1,3,4].every(i=>hex(c.k[i]))&&KITP.includes(c.k[2])&&c.sq.length>=SQMIN&&c.sq.length<=SQMAX&&new Set(c.sq.map(p=>p.num)).size===c.sq.length&&c.sq.slice(0,STARTERS).every((p,i)=>(p.pos==='GK')===(i===0))&&c.sq.every(okP)&&(!c.mk||c.mk.length<=MKSIZE&&c.mk.every(p=>okP(p)&&int(p.c,1,1e6)))&&['w','d','l','f','a'].every(q=>int(c.rec[q],0,1e6))
    &&(c.coins===undefined||int(c.coins,0,1e8))&&(c.sn===undefined||int(c.sn,1,1e5))&&(c.past===undefined||c.past.every(v=>int(v,1,8)))&&(!c.lg||okLeague(c.lg,int))};
const okLeague=(l,int)=>{const id=i=>l.ids.includes(i);return l.me===OWN&&l.ids.length===8&&new Set(l.ids).size===8&&l.ids.every(i=>int(i,0,OWN))&&id(OWN)&&int(l.round,0,7)&&l.rounds.length===7&&l.rounds.every(r=>r.length===4&&new Set(r.flat()).size===8&&r.every(g=>g.length===2&&g.every(id)))&&l.tab.length===OWN+1&&l.tab.every(t=>['p','w','d','l','f','a'].every(q=>int(t[q],0,1e4)))};
