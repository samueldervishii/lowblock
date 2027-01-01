'use strict';
/* ============ screens ============ */
let scr='title',uiT=0,selA=cfg.team,selB=1,selFor='quick';
function go2(s){if(s==='title'&&!M.demo)newMatch(0,1,{demo:1,len:60}); /* the title always runs a demo, never the last match */
  scr=s;focus=0;uiT=0;paused=false;btns=[];dropBtns(); /* the old page's buttons are gone at once, not at the next frame */
  if(s==='match')inp.reset()}
function btn(l,x,y,w,h,c,fn,o={}){x=round(x);y=round(y);w=round(w);h=round(h);const i=btns.length,id=scr+i,dn=dnBtn===id,f=showF&&focus===i,lt=c===YE||c===GR||c===CY||c===WH;
  if(!dn)rect(x+1,y+2,w,h,K);const oy=dn?1:0;rect(x,y+oy,w,h,c);rect(x,y+oy,w,1,shade(c,1.35));rect(x,y+h-2+oy,w,2,shade(c,.68));
  if(f){box(x-2,y-2,w+4,h+4,WH)}
  text(l,x+w/2,y+(h-7*(o.sy||1))/2+oy,lt?K:WH,o.sx||1,o.sy||1,1);btns.push({x,y,w,h,fn,id})}
const now=()=>{const d=new Date(),p=n=>String(n).padStart(2,'0');return['SUN','MON','TUE','WED','THU','FRI','SAT'][d.getDay()]+' '+p(d.getDate())+' '+['JAN','FEB','MAR','APR','MAY','JUN','JUL','AUG','SEP','OCT','NOV','DEC'][d.getMonth()]+' '+p(d.getHours())+':'+p(d.getMinutes())+':'+p(d.getSeconds())};
function header(p){rect(0,0,W,12,K);text('P'+p,4,3,WH);const s=now();if(W>230)text('LOW BLOCK',34,3,GR);text(W>230?s:s.slice(0,16),W-4,3,YE,1,1,2)}
const lite=c=>(c&255)*.3+(c>>8&255)*.6+(c>>16&255)*.1>176;
function band(t,c,y=14,f=YE){const s=t.length*12+8>W?1:2;rect(0,y,W,20,c);if(f!==K)text(t,W/2+1,y+4,K,s,2,1);text(t,W/2,y+3,f,s,2,1);return y+24}
function page(p,t,c,f){buf.fill(K);header(p);return band(t,c,14,f)}
/* foot: fastext row */
function foot(a){const n=a.length,h=26,g=4,w=(W-g*(n+1))/n;a.forEach((b,i)=>btn(b[0],g+i*(w+g),H-h-6,w,h,b[1],b[2]));return H-h-12}
const wide=()=>W>H*1.15;
function crest(i,x,y,h,pose=1,dir=6,kit=0){blit(sprite(round(h),dir,pose,pose===0||pose===3?floor(clock*11)&7:0,looks[i*3+kit]),x,y)}
let looks=[];
function mkLooks(){lookN=0;looks=[];T.forEach((t,i)=>{for(const k of[t.k,t.a,t.k])looks.push(mkLook(k,t.sq[6].seed))});}
const screens={
 title(){drawWorld();
  const big=wide(),s=big?min(6,floor((W-20)/54)):min(6,floor((W-16)/29)),y=big?18:20,ty=s;
  const T1=(t,x,y2)=>{for(let i=3;i>0;i--)text(t,x+i,y2+i,i===3?K:C('#8a1c3c'),s,ty,1);text(t,x,y2,YE,s,ty,1)};
  header(100);if(big)T1('LOW BLOCK',W/2,y);else{T1('LOW',W/2,y);T1('BLOCK',W/2,y+8*s)}
  const sub='SEVEN-A-SIDE UNDER THE LIGHTS',sy=y+(big?8:16)*s+2;rect(W/2-sub.length*3-3,sy,sub.length*6+5,11,BL);text(sub,W/2,sy+2,WH,1,1,1);
  if(!started){const t=touch?'TAP TO START':'PRESS ANY KEY',q=min(3,max(1,floor((W-20)/(t.length*6)))),y3=H-(big?34:84);if(calm||floor(clock*1.8)%2===0){rect(W/2-t.length*3*q-8,y3-7,t.length*6*q+15,7*q+14,K,.8);text(t,W/2+1,y3+1,K,q,q,1);text(t,W/2,y3,WH,q,q,1)}return}
  const go=SE&&SE.round<7,a=[[CA?'MY CLUB':'CREATE A CLUB',BL,()=>{if(CA)go2('club');else{edNew();go2('make')}}],[go?'CONTINUE SEASON':'NEW SEASON',RE,()=>{if(go)go2(SE.train&&SE.train.length?'train':'fix');else{selFor='season';go2('team')}}],['QUICK MATCH',GR,()=>{selFor='quick';go2('team')}],['OPTIONS',YE,()=>go2('opt')],['HOW TO PLAY',CY,()=>go2('how')]],hist=['HISTORY',MA,()=>{histP=0;go2('hist')}];
  if(big){if(HI.length)a.splice(4,0,hist);const fw=(W-4)/a.length-8,sh={'CREATE A CLUB':'CAREER','CONTINUE SEASON':'SEASON','NEW SEASON':'SEASON','QUICK MATCH':'QUICK','HOW TO PLAY':'HELP'};foot(a.map(b=>b[0].length*6>fw?[sh[b[0]]||b[0],b[1],b[2]]:b))}
  else{const w=min(W-16,220),x=(W-w)/2;btn(a[0][0],x,H-123,w,30,BL,a[0][2],{sy:2});btn(a[1][0],x,H-89,w,25,RE,a[1][2]);btn(a[2][0],x,H-60,w,25,GR,a[2][2]);const b=HI.length?[a[3],hist,['HELP',CY,a[4][2]]]:[a[3],a[4]],bw=(w-4*(b.length-1))/b.length;b.forEach((q,i)=>btn(q[0],x+i*(bw+4),H-32,bw,24,q[1],q[2]))}},
 team(){pick2(selFor==='season'?'PICK YOUR CLUB':'YOUR TEAM',selA,d=>{selA=(selA+d+8)%8},()=>{cfg.team=selA;saveCfg();if(selFor==='season'){newSeason(selA);go2('fix')}else{if(selB===selA)selB=(selA+1)%8;go2('opp')}},201,()=>go2('title'),selFor==='season'?'START':'NEXT')},
 opp(){const ca=selFor==='career';pick2('OPPONENT',selB,d=>{do selB=(selB+d+8)%8;while(!ca&&selB===selA)},()=>kickOff(()=>ca?newMatch(OWN,selB,{career:1}):newMatch(selA,selB)),202,()=>go2(ca?'lfix':'team'),'KICK OFF',1)},
 club(){const t=T[OWN],c=C(t.k[0]),w=wide(),r=CA.rec;let y=page(400,t.n,c,lite(c)?K:WH);rect(0,y-4,W,2,C(t.k[1]));
  const av=H-38-y,ch=w?min(92,av-14):min(120,av*.42),cx=w?W*.24:W/2,by=w?H-52:y+ch*1.1+4;rect(cx-44,by-3,88,3,C(t.k[3]));crest(OWN,cx,by-1,ch,calm?1:0,6);
  const x=w?W*.48:max(8,W/2-85),x1=w?W-10:W-x;y=w?y+4:by+10;const row=(a,b,q=WH)=>{text(a,x,y,CY);text(b,x1,y,q,1,1,2);y+=w?15:17},best=[...t.sq].sort((a,b)=>stars(b)-stars(a))[0];
  {const c=String(CA.coins);coin(x1-c.length*6-10,y);row('COINS',c,YE)}row('SEASON '+CA.sn,CA.lg.round<7?'ROUND '+(CA.lg.round+1)+' OF 7':'FINISHED');row('POSITION',CA.lg.round?ord(myPos()):'-');row('WON-DRAWN-LOST',r.w+'-'+r.d+'-'+r.l);row('GOALS',r.f+'-'+r.a);row('BEST PLAYER',best.n,YE);text('STARTERS',x,y,CY);starRow(round(t.sq.slice(0,STARTERS).reduce((a,p,i)=>a+stars(p,SQPOS[i]),0)/STARTERS*2)/2,x1-33,y+1);
  foot([['MENU',BL,()=>go2('title')],['SQUAD',CY,()=>{sqT=OWN;sqP=0;sqB='club';go2('squad')}],['TEAM',WH,()=>go2('xi')],['EDIT',YE,()=>{edNew(CA);go2('make')}],['PLAY',GR,()=>go2('lfix')]])},
 make(){const w=wide();let y=page(401,CA?'EDIT CLUB':'CREATE A CLUB',BL);const bw=w?W*.4:W-12,name=()=>nameBox(ED.n,n=>{ED.n=n}),av=H-38-y,ch=w?min(80,av-34):min(110,av-172),cx=w?W*.21:W/2,by=y+ch*1.06+2;
  blit(sprite(round(ch),6,calm?1:0,calm?0:floor(clock*11)&7,ED.look),cx,by);
  btn(ED.n||'TAP TO NAME',cx-bw/2+(w?4:0),w?H-64:by+5,bw-(w?8:0),26,ED.n?DK:RE,name,ED.n&&ED.n.length*12<bw-10?{sx:2,sy:2}:{});
  const x=w?W*.42:6,rw=W-x-6,h=w?floor((av+2)/5)-3:24;y=w?y:by+35;
  [['SHIRT',0],['SECOND',1],['PATTERN',2],['SHORTS',3],['SOCKS',4]].forEach(([l,i])=>{const L=i===2?KITP:KITC,mv=d=>{ED.k[i]=(ED.k[i]+d+L.length)%L.length;edLook()},q=L[ED.k[i]];rect(x,y,rw,h,DK);text(l,x+6,y+h/2-3,WH);
    const bx=x+rw-118;btn('<',bx,y,26,h,BL,()=>mv(-1),{sy:2});btn('>',bx+92,y,26,h,BL,()=>mv(1),{sy:2});if(i===2)text(q,bx+59,y+h/2-3,YE,1,1,1);else{const c=C(q[1]);rect(bx+28,y+1,62,h-3,c);text(q[0],bx+59,y+h/2-3,lite(c)?K:WH,1,1,1)}y+=h+3});
  foot([['BACK',BL,()=>go2(CA?'club':'title')],CA?['DELETE',RE,()=>go2('fold')]:['RANDOM',YE,edRandom],[CA?'SAVE':'CREATE',GR,()=>{const ok=()=>{const k=edKit();CA?editClub(ED.n,k):newClub(ED.n,k);go2('club')};if(ED.n)ok();else nameBox('',n=>{ED.n=n;ok()})}]])},
 fold(){sure('DELETE CLUB?',402,T[OWN].n,'PLAYED '+(CA.rec.w+CA.rec.d+CA.rec.l),'THE CLUB, ITS PLAYERS AND ITS RECORD WILL BE GONE FOR GOOD.','KEEP MY CLUB',()=>go2('club'),'DELETE CLUB',()=>{dropClub();go2('title')})},
 how(){let y=page(150,'HOW TO PLAY',BL);const L=touch?[['STICK','LEFT THUMB, ANYWHERE ON THE LEFT'],['SPRINT','PUSH THE STICK ALL THE WAY'],['PASS','TAP TO FEET, HOLD FOR A LOB'],['SHOOT','HOLD FOR POWER, STICK PICKS CORNER'],['CURL','MOVE THE STICK AFTER YOU SHOOT'],['SWITCH','PASS BUTTON WITHOUT THE BALL'],['SLIDE','SHOOT BUTTON WITHOUT THE BALL']]:[['MOVE','ARROWS OR WASD'],['SPRINT','SHIFT'],['PASS','J OR Z. HOLD FOR A LOB'],['SHOOT','K OR X. HOLD FOR POWER'],['CURL','STEER THE BALL AFTER YOU SHOOT'],['DEFEND','J SWITCHES, K SLIDES'],['CAMERA','C']];
  const two=W<300;y+=4;for(const[a,b]of L){text(a,6,y,YE);if(two){for(const l of wrap(b,floor((W-12)/6))){y+=9;text(l,6,y,WH)}y+=H>330?17:12}else{text(b,56,y,WH);y+=min(18,(H-80)/7)}}
  foot([['GOT IT',GR,()=>{cfg.seen=true;saveCfg();const f=afterHow;afterHow=null;f?f():go2('title')}]])},
 opt(){let y=page(199,'OPTIONS',RE);const w=min(W-16,260),x=(W-w)/2,h=min(28,(H-y-44)/4-3),r=(l,v,c,f)=>{btn('',x,y,w,h,DK,f);text(l,x+7,y+h/2-3,WH);text(v,x+w-7,y+h/2-3,c,1,1,2);y+=h+3};y+=2;
  r('DIFFICULTY',DIFF[cfg.diff].n,[GR,YE,RE][cfg.diff],()=>{cfg.diff=(cfg.diff+1)%3;saveCfg()});
  r('HALF LENGTH',{45:'45 SEC',75:'75 SEC',120:'2 MIN',180:'3 MIN'}[cfg.len],CY,()=>{const a=[45,75,120,180];cfg.len=a[(a.indexOf(cfg.len)+1)%4];saveCfg()});
  r('CAMERA',{auto:'AUTO',behind:'BEHIND PLAY',side:'TOUCHLINE'}[camPref],CY,()=>{camPref={auto:'behind',behind:'side',side:'auto'}[camPref];saveCfg();snapCam()});
  r('SOUND',mute?'OFF':cfg.music?'ON':'NO MUSIC',mute?RE:cfg.music?GR:YE,()=>{if(mute){mute=false;cfg.music=true}else if(cfg.music)cfg.music=false;else mute=true;if(master)master.gain.value=mute?0:.9;saveCfg()});
  foot([['BACK',BL,()=>go2('title')],['SAVE CODE',MA,saveBox]])},
 squad(){const t=T[sqT],top=page(210,t.n,BL),pg=deck(t.sq,t,top,(p,i)=>{sqI=i;trT=-9;go2('plr')},(p,i)=>({b:sqT===OWN&&i<STARTERS?GR:WH}));
  foot([['BACK',BL,()=>go2(sqB)],...(sqT===OWN?[['MARKET',GR,()=>{trT=-9;go2('mkt')}]]:[]),...(pg>1?[['PAGE '+(sqP+1)+'/'+pg,YE,()=>{sqP++}]]:[])])},
 /* the team on a pitch: tap a place to choose who plays there */
 xi(){const t=T[OWN],w=wide(),top=page(420,'PICK YOUR TEAM',GR,K),bt=H-38,av=bt-top,ih=w?floor(min(38,av/3)):46,bh=ih-16,g1=C('#2f9a48'),g2=C('#2a8c41'),ln=C('#9fd6a8');
  for(let i=0;i<8;i++)w?rect(i*W/8,top,ceil(W/8),av,i&1?g1:g2):rect(0,top+i*av/8,W,ceil(av/8),i&1?g1:g2);
  box(3,top+2,W-6,av-4,ln);if(w){rect(W/2,top+2,1,av-4,ln);ring(W/2,top+av/2,24,ln);box(3,top+av/2-30,34,60,ln);box(W-37,top+av/2-30,34,60,ln)}else{rect(3,top+av/2,W-6,1,ln);ring(W/2,top+av/2,26,ln);box(W/2-42,bt-36,84,34,ln);box(W/2-42,top+2,84,34,ln)}
  for(let i=0;i<STARTERS;i++){const p=t.sq[i],f=FORM[i],k=(f[0]+.95)/1.47,cx=w?34+k*(W-68):W/2-f[1]*W*.43,cy=w?top+av/2-f[1]/.72*(av-ih)/2:bt-3-ih/2-k*(av-ih-6),x=round(cx-28),y=round(cy-ih/2),id=scr+btns.length,d=dnBtn===id?1:0,b=bust(pLook(p,t),p.num,p.seed),fit=p.pos===SQPOS[i];
   for(let j=0;j<bh;j++)for(let q=0;q<30;q++){const c=b.d[j*30+q];if(c)px(x+13+q,y+j+d,c)}rect(x,y+bh+d,56,16,C('#141c5c'));text(p.n,x+28,y+bh+2+d,WH,1,1,1);starRow(stars(p,SQPOS[i]),x+11,y+bh+11+d);
   if(!fit){rect(x,y+bh-10+d,15,10,RE);text(p.pos,x+2,y+bh-8+d,WH)}if(showF&&focus===btns.length)box(x-2,y-2,60,ih+4,YE);btns.push({x,y,w:56,h:ih,id,fn:()=>{xiS=i;sqP=0;go2('who')}})}
  foot([['BACK',BL,()=>go2('club')],['BEST TEAM',YE,bestTeam]])},
 who(){const t=T[OWN],pos=SQPOS[xiS],cur=t.sq[xiS],ix=p=>t.sq.indexOf(p),top=page(421,POSN[pos],POSC[pos],WH),list=[cur,...t.sq.filter(p=>p!==cur&&(p.pos==='GK')===(pos==='GK')).sort((a,b)=>rate(b,pos)-rate(a,pos)||ix(b)-ix(a))];
  const pg=deck(list,t,top,p=>{swapPlayers(xiS,ix(p));go2('xi')},p=>({b:p===cur?YE:ix(p)<STARTERS?GR:WH,pos}));
  foot([['BACK',BL,()=>go2('xi')],...(pg>1?[['PAGE '+(sqP+1)+'/'+pg,YE,()=>{sqP++}]]:[])])},
 plr(){if(sqT===OWN)return ownPlr();const t=T[sqT];plrPage(t,t.sq[sqI],page(211,t.n,BL),[['BACK',BL,()=>go2('squad')],['NEXT',YE,()=>{sqI=(sqI+1)%t.sq.length}]])},
 /* players for sale */
 mkt(){const t=T[OWN],top=page(430,'TRANSFER MARKET',YE,K),w=wide(),say=clock-trT<2.5&&trMsg,c=String(CA.coins),hint=w&&W<360?'NEW EVERY ROUND':'NEW PLAYERS AFTER EVERY ROUND';
  coin(6,top);text(c,16,top,YE);text('SQUAD '+CA.sq.length+'/'+SQMAX,W-6,top,CA.sq.length<SQMAX?CY:RE,1,1,2);if(say)text(trMsg,W/2,w?top:H-48,GR,1,1,1);else text(hint,W/2,w?top:H-48,GY,1,1,1);
  deck(CA.mk,t,top+12,p=>{mkP=p;trT=-9;go2('deal')},p=>({c:p.c,b:CA.coins>=p.c?GR:WH}),w?0:14,MKSIZE);if(!CA.mk.length)text('ALL SOLD',W/2,H/2,WH,2,2,1);
  foot([['MY CLUB',BL,()=>go2('club')],['SQUAD',CY,()=>{sqT=OWN;sqP=0;sqB='club';go2('squad')}]])},
 deal(){if(!mkP||!CA.mk.includes(mkP))return screens.mkt();const p=mkP,say=clock-trT<1.8&&trMsg,top=page(431,say?trMsg:'FOR SALE',say?RE:YE,say?WH:K),c=String(CA.coins);
  plrPage(T[OWN],p,top,[['BACK',BL,()=>{trT=-9;go2('mkt')}],['BUY '+p.c,CA.coins>=p.c&&CA.sq.length<SQMAX?GR:DK,()=>{trMsg=buy(p);trT=clock;if(!trMsg){trMsg=p.n+(wide()?' SIGNED':' SIGNED, NOW ON THE BENCH');play('claps',.4);go2('mkt')}}]],3);coin(W-c.length*6-15,top+3);text(c,W-6,top+3,YE,1,1,2)},
 sell(){const p=CA.sq[sqI],g=sellFor(p);sure('SELL PLAYER?',432,p.n,POSN[p.pos]+', '+stars(p)+' STARS','YOU GET '+g+' COINS. YOU CANNOT UNDO THIS.','KEEP PLAYER',()=>go2('plr'),'SELL FOR '+g,()=>{sell(p);play('claps',.25);go2('squad')})}, fix(){if(SE.round>=7)return screens.end();fixture2(SE,302,[['MENU',BL,()=>go2('title')],['ABANDON',RE,()=>go2('drop')],['KICK OFF',GR,()=>kickOff(()=>newMatch(SE.me,oppOf(),{season:1,boost:SE.s}))]])},
 lfix(){const L=CA.lg;if(L.round>=7)return screens.lend();fixture2(L,410,[['MY CLUB',BL,()=>go2('club')],['FRIENDLY',YE,()=>{selFor='career';go2('opp')}],['KICK OFF',GR,()=>kickOff(()=>newMatch(OWN,oppOf(L),{career:1,league:1}))]])},
 pay(){if(!PAY)return screens.club();let y=page(411,'MATCH PAY',YE,K);const w=min(W-24,230),x=(W-w)/2,av=H-38-y,n=PAY.r.length,rh=min(17,(av-44)/(n+1));y+=wide()?4:14;
  PAY.r.forEach(([a,b],i)=>{const on=calm||uiT>.25+i*.3;text(a,x,y,CY);if(on)text('+'+b,x+w,y,WH,1,1,2);y+=rh});rect(x,y-2,w,1,GY);y+=5;
  const k=calm?1:clamp((uiT-.3-n*.3)/.7,0,1),c=String(round(CA.coins-PAY.total*(1-k)));text('COINS',x,y+4,WH);coin(x+w-c.length*12-12,y+4);text(c,x+w,y,YE,2,2,2);y+=24;
  const L=CA.lg.last.filter(r=>!r.slice(0,2).includes(OWN));if(y+44<H-38){y+=6;text('OTHER RESULTS',W/2,y,CY,1,1,1);y+=12;for(const[p,q,m,o]of L){text(T[p].n,W/2-16,y,WH,1,1,2);text(m+'-'+o,W/2,y,YE,1,1,1);text(T[q].n,W/2+16,y,WH);y+=11}}
  foot([['TRAIN',CY,()=>{sqT=OWN;sqP=0;sqB='club';go2('squad')}],['CONTINUE',GR,()=>go2(CA.lg.round<7?'lfix':'lend')]])},
 lend(){final(CA.lg,412,[['MY CLUB',BL,()=>go2('club')],['NEXT SEASON',GR,()=>{newLeague();go2('lfix')}]],'PRIZE '+COIN.place[myPos()-1]+' COINS')},
 end(){final(SE,303,[['MENU',BL,()=>go2('title')],['HISTORY',MA,()=>{histP=0;go2('hist')}],[W<220?'NEW':'NEW SEASON',RE,()=>{selFor='season';go2('team')}]])},
 drop(){const pos=table().findIndex(q=>q.i===SE.me)+1;sure('ABANDON?',311,T[SE.me].n,'ROUND '+(SE.round+1)+' OF 7'+(SE.round?', '+ord(pos)+' PLACE':''),'THIS SEASON AND ITS TRAINING WILL BE LOST. IT WILL NOT COUNT IN YOUR HISTORY.','KEEP PLAYING',()=>go2('fix'),'ABANDON SEASON',()=>{dropSeason();go2('title')})},
 hist(){let y=page(320,'HISTORY',MA,K);if(!HI.length)text('NO FINISHED SEASONS YET',W/2,y+20,WH,1,1,1);
  else{const won=HI.filter(q=>q.pos===1).length,x=wide()?max(8,W/2-130):6,r=W-x,n=max(1,floor((H-y-70)/13)),pg=ceil(HI.length/n);histP%=pg;
   text('PLAYED '+HI.length+'  TITLES '+won+'  BEST '+ord(min(...HI.map(q=>q.pos))),W/2,y+2,CY,1,1,1);y+=17;
   text('CLUB',x+24,y,GY);text('W-D-L',r-50,y,GY,1,1,2);text('PTS',r-24,y,GY,1,1,2);text('POS',r,y,GY,1,1,2);y+=12;
   for(let i=HI.length-1-histP*n,k=0;i>=0&&k<n;i--,k++){const q=HI[i],c=q.pos===1?YE:WH;text(i+1,x,y,GY);rect(x+18,y,4,7,C(T[q.me].k[0]));text(T[q.me].n,x+24,y,c);text(q.w+'-'+q.d+'-'+q.l,r-50,y,c,1,1,2);text(pts(q),r-24,y,c,1,1,2);text(ord(q.pos),r,y,c,1,1,2);y+=13}
   if(pg>1){foot([['BACK',BL,()=>go2('title')],[(histP<pg-1?'OLDER ':'NEWEST ')+(histP+1)+'/'+pg,YE,()=>{histP++}]]);return}}
  foot([['BACK',BL,()=>go2('title')]])},
 half(){report('HALF TIME',BL,[['SECOND HALF',GR,secondHalf]])},
 full(){const s=M.score,r=s[0]>s[1]?['YOU WIN!',GR,K]:s[0]<s[1]?['DEFEAT',RE,WH]:['DRAW',BL,YE];report(r[0],r[1],M.season?[['CONTINUE',GR,()=>go2(SE.train&&SE.train.length?'train':SE.round<7?'fix':'end')]]:M.career?[M.league?['CONTINUE',GR,()=>go2('pay')]:['MY CLUB',GR,()=>go2('club')]]:[['MENU',BL,()=>toTitle()],['REMATCH',GR,()=>{newMatch(M.ids[0],M.ids[1]);go2('match')}]],r[2])},
 train(){let y=page(310,'TRAINING WEEK',MA,K);text('PICK ONE TO IMPROVE',W/2,y+2,WH,1,1,1);y+=16;const a=SE.train||[],w=min(W-16,260),x=(W-w)/2,h=min(44,(H-y-60)/3-4);
  for(const i of a){btn('',x,y,w,h,DK,()=>{if(!SE.train)return;SE.s[i]++;SE.train=null;store.set('season',SE);go2('fix')});text(STN[i],x+8,y+h/2-3,YE,1,1);bar(x+w-8-7*9,y+h/2-4,SE.s[i],1);y+=h+5}
  const L=(SE.last||[]).filter(r=>!r.slice(0,2).includes(SE.me));if(y+44<H&&L.length){y+=6;text('OTHER RESULTS',W/2,y,CY,1,1,1);y+=12;for(const[p,q,m,n]of L){if(y>H-10)break;text(T[p].n,W/2-16,y,WH,1,1,2);text(m+'-'+n,W/2,y,YE,1,1,1);text(T[q].n,W/2+16,y,WH);y+=11}}},
 match(){drawWorld();hud()}
};
/* a page that asks before something is lost */
function sure(t,p,n,sub,msg,keep,keepF,lose,loseF){let y=page(p,t,RE);const w=min(W-16,220);
  foot([[keep,GR,keepF]]); /* first, so it has keyboard focus, and away from the button that led here */
  y+=wide()?4:H*.08;text(n,W/2,y,YE,1,2,1);y+=22;text(sub,W/2,y,CY,1,1,1);y+=18;for(const l of wrap(msg,min(40,floor((W-16)/6)))){text(l,W/2,y,WH,1,1,1);y+=11}
  btn(lose,(W-w)/2,y+10,w,28,RE,loseF)}
/* ---- club editor: ED is a draft, k holds indexes into KITC and KITP ---- */
let ED=null;
const edKit=()=>ED.k.map((v,i)=>i===2?KITP[v]:KITC[v][1]);
function edLook(){spr.clear();ED.look={...mkLook(edKit(),ED.face),id:63}}
function edRandom(){const n=()=>floor(random()*KITC.length),a=n();let b=n();while(cdist(KITC[a][1],KITC[b][1])<190)b=n();ED.k=[a,b,floor(random()*5),random()<.5?a:b,random()<.5?a:b];edLook()}
function edNew(c){ED={n:c?c.n:'',k:[],face:c?c.sq[6].seed:7+floor(random()*99)};if(c){ED.k=c.k.map((v,i)=>i===2?KITP.indexOf(v):max(0,KITC.findIndex(q=>q[1]===v)));edLook()}else edRandom()}
/* ---- player cards ---- */
let sqT=0,sqP=0,sqI=0,sqB='team';
const POSN={GK:'KEEPER',DF:'DEFENDER',MF:'MIDFIELDER',FW:'FORWARD'},POSC={GK:C('#2f7a4a'),DF:C('#b04a4a'),MF:C('#4a7fa8'),FW:C('#b88a30')},GKKIT=['#3fe06a','#1f8a44','plain','#1f8a44','#3fe06a'];
const pLooks=new Map(),pLook=(p,t)=>{const id=t.n+p.num+'/'+p.seed;if(!pLooks.has(id)){const n=lookN;pLooks.set(id,mkLook(p.pos==='GK'?GKKIT:t.k,p.seed));lookN=n}return pLooks.get(id)};
function posBack(pos,x,y,w,h){const c=POSC[pos],d=shade(c,.82);rect(x,y,w,h,c);for(let j=0;j<h;j++)for(let i=0;i<w;i++)if((i+j)%14<5)px(round(x)+i,round(y)+j,d)}
/* one page of cards, number sqP. opt(p,i) gives {b: border colour, pos: position to rate them in}. Returns how many pages there are */
let xiS=0;
function deck(list,t,top,fn,opt,less=0,most=99){const av=H-38-top-less,cols=max(1,floor((W-4)/60)),rows=max(1,min(round(av/64),ceil(most/cols))),n=rows*cols,pg=ceil(list.length/n),w=min(74,floor((W-4)/cols)-3),h=floor(av/rows)-4,x0=round((W-cols*(w+3)+3)/2);sqP%=pg;
  for(let k=0;k<n&&sqP*n+k<list.length;k++){const i=sqP*n+k,p=list[i];card(p,t,x0+k%cols*(w+3),top+floor(k/cols)*(h+4),w,h,()=>fn(p,i),opt(p,i))}return pg}
function card(p,t,x,y,w,h,fn,o2={}){const i=btns.length,id=scr+i,dn=dnBtn===id,o=dn?1:0,ph=h-(o2.c?30:20);if(!dn)rect(x+2,y+2,w,h,K);y+=o;
  rect(x,y,w,h,o2.b||WH);if(o2.b&&o2.b!==WH)box(x-1,y-1,w+2,h+2,o2.b);posBack(p.pos,x+1,y+1,w-2,ph);const b=bust(pLook(p,t),p.num,p.seed),by=y+1+max(0,ph-30);
  for(let j=0;j<min(30,ph);j++)for(let q=0;q<30;q++){const c=b.d[j*30+q];if(c)px(round(x+w/2)-15+q+(w>56?6:0),by+j,c)}
  stext(p.pos,x+4,y+4,WH);rect(x+1,y+1+ph,w-2,h-ph-2,C('#141c5c'));text(p.n,x+w/2,y+ph+3,WH,1,1,1);starRow(stars(p,o2.pos),round(x+w/2)-16,y+ph+12);if(o2.c){const q=String(o2.c),qx=round(x+w/2-q.length*3);coin(qx-5,y+ph+19);text(q,qx+5,y+ph+19,o2.b===GR?YE:GY)}
  if(showF&&focus===i)box(x-1,y-1,w+2,h+2,YE);btns.push({x,y:y-o,w,h,fn,id})}
let histP=0;const ord=n=>n+(['','ST','ND','RD'][n]||'TH');
/* the next fixture and the final table, for the season and the career league */
function fixture2(S,p,ft){const r=S.round;let y=page(p,'ROUND '+(r+1)+' OF 7',BL);const o=oppOf(S),w=wide(),fw=w?W/2:W,top=y;
  const ch=w?52:clamp(H*.2,54,86),cy=w?H-54:y+ch*1.12+6;crest(S.me,fw*.27,cy,ch,1,7);crest(o,fw*.73,cy,ch,1,5,clash(S.me,o)?1:0);text('V',fw/2,cy-ch*.6,YE,2,2,1);
  text(T[S.me].n,fw*.27,cy+5,WH,1,1,1);text(T[o].n,fw*.73,cy+5,WH,1,1,1);
  tab(S,w?W/2+2:4,w?top:cy+22,w?W/2-6:W-8,w?min(12,(H-top-52)/9):min(16,(H-cy-70)/9));
  foot(ft)}
function final(S,p,ft,sub){const t=table(S),pos=t.findIndex(q=>q.i===S.me)+1;let y=page(p,pos===1?'CHAMPIONS!':'FINAL TABLE',pos===1?GR:BL,pos===1?K:YE);const w=wide();
  crest(S.me,w?W*.22:W/2,y+62,54,pos<3?3:1,6);text(T[S.me].n,w?W*.22:W/2,y+68,WH,1,1,1);text(['','TOP OF THE PILE','SO CLOSE','ON THE PODIUM'][pos]||'FINISHED '+pos+'TH',w?W*.22:W/2,y+79,CY,1,1,1);
  const ty=y+(sub?106:94);tab(S,w?W/2-20:4,w?y:ty,w?W/2+14:W-8,w?min(12,(H-y-52)/9):min(16,(H-ty-56)/9));
  if(sub)text(sub,w?W*.22:W/2,y+90,YE,1,1,1);foot(ft)}
function plrPage(t,p,top,ft,big=4){const w=wide(),av=H-38-top,z=w?max(1,floor((av-4)/30)):max(1,min(big,floor((av-120)/30))),s=30*z,bw=s+12,bx=w?round(W*.25-bw/2):round((W-bw)/2);
  posBack(p.pos,bx,top,bw,s+4);blitX(bust(pLook(p,t),p.num,p.seed),bx+6,top+4,z);box(bx-1,top-1,bw+2,s+6,WH);
  const x=w?round(W*.5):round((W-172)/2);let y=w?top+2:top+s+14;text(p.n,w?x:W/2,y,YE,2,2,w?0:1);y+=19;
  text(POSN[p.pos]+'  NO '+p.num,w?x:W/2,y,CY,1,1,w?0:1);y+=12;starRow(stars(p),w?x:W/2-34,y,2);y+=w?14:18;
  for(const k of p.pos==='GK'?[4,2,0]:[0,1,2,3]){text(STN[k],x,y,WH);bar(x+(w?66:108),y,p.s[k]);y+=w?min(15,(H-40-y)/2):16}
  foot(ft)}
let mkP=null;
/* a player of your own club, with a training button for every stat */
let trMsg='',trT=-9,trK=-1;
function ownPlr(){const t=T[OWN],p=t.sq[sqI],top=page(211,t.n,BL),w=wide(),av=H-38-top,z=w?max(1,floor((av-4)/30)):max(1,min(3,floor((av-148)/30))),s=30*z,bw=s+12,bx=w?8:round((W-bw)/2),c=String(CA.coins),say=clock-trT<1.6;
  posBack(p.pos,bx,top,bw,s+4);blitX(bust(pLook(p,t),p.num,p.seed),bx+6,top+4,z);box(bx-1,top-1,bw+2,s+6,WH);
  coin(W-c.length*6-15,top+3);text(c,W-6,top+3,YE,1,1,2);
  const x=w?bx+bw+10:6,sub=say&&trMsg?trMsg:(w?p.pos:POSN[p.pos])+'  NO '+p.num+(sqI<STARTERS?'  STARTS':'  BENCH'),sc=say&&trMsg?RE:CY;let y=w?top+2:top+s+12;
  if(w){text(p.n,x,y,YE,2,2);const q=x+p.n.length*12+8;text(sub,q,y,sc);starRow(stars(p),q,y+10);y+=20}else{text(p.n,W/2,y,YE,2,2,1);y+=17;text(sub,W/2,y,sc,1,1,1);y+=11;starRow(stars(p),W/2-34,y,2);y+=13}
  const ks=p.pos==='GK'?[4,2,0]:[0,1,2,3],rh=min(25,floor((H-38-y)/ks.length)),b=w?min(90,W-x-130):60;
  for(const k of ks){const v=p.s[k],cost=COIN.train[v],can=v<7&&CA.coins>=cost,m=y+(rh-3)/2-3,bx2=w?x+66:58,lit=say&&!trMsg&&trK===k;text(STN[k],x,m,lit?YE:WH);bar(bx2,m,v,can);if(lit&&!calm&&floor(clock*10)&1)rect(bx2+(v-1)*9,m,7,8,WH);
    const tx=v<7?'  '+cost:'MAX',id=scr+btns.length;btn(tx,W-6-b,y,b,rh-3,can?GR:DK,()=>{trMsg=train(p,k);trK=k;trT=clock;if(!trMsg)play('claps',.25)});if(v<7)coin(round(W-6-b/2-tx.length*3)-1,round(y+(rh-10)/2)+(dnBtn===id?1:0));y+=rh}
  foot([['BACK',BL,()=>go2('squad')],['SELL',RE,()=>{trMsg=cantSell(p);trT=clock;trK=-1;if(!trMsg){trT=-9;go2('sell')}}],['NEXT',YE,()=>{sqI=(sqI+1)%t.sq.length;trT=-9}]])}
/* a coin, 7x7 */
function coin(x,y){disc(x+3,y+3,3,C('#b8801c'));disc(x+3,y+3,2,YE);rect(x+3,y+2,1,3,C('#b8801c'))}
const clash=(a,b)=>cdist(T[a].k[0],T[b].k[0])<190;
let afterHow=null;const toTitle=()=>{newMatch(0,1,{demo:1,len:60});go2('title')};
function kickOff(f){audio();const g=()=>{f();go2('match');snd.whistle('start');play('roar',.4,0,.1);nextSong=clock+2.5;loadMatch()};if(!cfg.seen){afterHow=g;go2('how')}else g()}
function wrap(s,n){const o=[''];for(const w of s.split(' ')){const l=o[o.length-1];if((l+' '+w).trim().length>n)o.push(w);else o[o.length-1]=(l+' '+w).trim()}return o}
function bar(x,y,v,plus){for(let i=0;i<7;i++)rect(x+i*9,y,7,8,i<v?GR:plus&&i===v?(floor(clock*3)&1?YE:GY):C('#2c3048'))}
function pick2(t,i,mvf,ok,p,back,okL,away){let y=page(p,t,away?RE:BL);const q=T[i],w=wide(),cx=w?W*.28:W/2,bh=foot([['BACK',BL,back],['SQUAD',CY,()=>{sqT=i;sqP=0;sqB=p===202?'opp':'team';go2('squad')}],[okL,GR,ok]]);
  const sh=w?min(92,bh-y-22):min(120,(bh-y)*.42),by=w?bh-16:y+sh*1.12+6;
  rect(w?30:0,by-4,w?W*.56-60:W,4,C(q.k[0]));rect(w?30:0,by,w?W*.56-60:W,2,C(q.k[1]));
  crest(i,cx-sh*.42,by-4,sh*.66,1,7,2);crest(i,cx+sh*.42,by-4,sh*.66,1,5,1);crest(i,cx,by-1,sh,calm?1:0,6);
  const ay=by-sh*.5;btn('<',4,ay-15,26,30,DK,()=>mvf(-1),{sx:2,sy:2});btn('>',w?W*.56-30:W-30,ay-15,26,30,DK,()=>mvf(1),{sx:2,sy:2});
  const tx=w?W*.58:max(8,W/2-85);let ty=w?y+4:by+10;text(q.n,w?tx:W/2,ty,YE,w?1:min(2,floor((W-8)/(q.n.length*6))),2,w?0:1);ty+=22;
  for(let k=0;k<5;k++){text(STN[k],tx,ty,WH);bar(w?min(W-66,tx+66):tx+106,ty,q.s[k]);ty+=w?min(16,(bh-y-30)/5):17}}
function tab(S,x,y,w,rh){const R=table(S),c=w<170?[w-62,w-34,w-1]:[w-86,w-44,w-1];text('CLUB',x+14,y,CY);['P','GD','PTS'].forEach((t,i)=>text(t,x+c[i],y,CY,1,1,2));y+=rh;
  R.forEach((t,i)=>{const me=t.i===S.me;if(me)rect(x-2,y-2,w+4,min(11,rh),BL);const k=me?YE:WH,g=t.f-t.a;text(i+1,x,y,k);rect(x+8,y,4,7,C(T[t.i].k[0]));text(T[t.i].n,x+14,y,k);[t.p,g>0?'+'+g:g,pts(t)].forEach((v,j)=>text(v,x+c[j],y,k,1,1,2));y+=rh})}
function report(t,c,f,tc){let y=page(M.half?305:304,t,c,tc);y+=6;const s=M.score;
  text(T[M.ids[0]].n,W/2-24,y+4,WH,1,1,2);text(T[M.ids[1]].n,W/2+24,y+4,WH);text(s[0]+'-'+s[1],W/2,y,YE,2,2,1);y+=24;
  const l=[[],[]];for(const e of M.ev){const k=(e.og?'(OG) ':'')+e.n,q=l[e.t].find(v=>v.k===k);q?q.m.push(e.m):l[e.t].push({k,m:[e.m]})}for(const t of[0,1])l[t]=l[t].map(q=>q.k+' '+(q.m.length>5?'X'+q.m.length:q.m.join(' ')));const n=max(l[0].length,l[1].length,1),room=floor((H-y-96)/10);
  for(let i=0;i<min(n,max(2,room));i++){if(l[0][i])text(l[0][i],W/2-8,y,CY,1,1,2);if(l[1][i])text(l[1][i],W/2+8,y,CY);y+=10}y+=8;
  const ps=round(M.poss[0]/(M.poss[0]+M.poss[1])*100);for(const[a,b,d]of[['SHOTS',...M.shots],['BALL %',ps,100-ps]]){text(a,W/2,y,GY,1,1,1);text(b,W/2-36,y,WH,1,1,2);text(d,W/2+36,y,WH);const u=min(W/2-64,90),q=b/(b+d||1);rect(W/2-58-u*q,y+1,u*q,5,M.col[0]);rect(W/2+58,y+1,u*(1-q),5,M.col[1]);y+=14}
  foot(f)}

/* ---- in-match overlay ---- */
function hud(){const b=M.b,a=T[M.ids[0]],o=T[M.ids[1]],mn=min(45,floor(M.t/M.len*45))+M.half*45,tx=String(mn).padStart(2,'0')+"'";
  const w=118,x=round(wide()?6:(W-w)/2-10),y=5;rect(x,y,w,13,K);rect(x+2,y+2,4,9,M.col[0]);text(a.c,x+9,y+3,WH);text(M.score[0]+'-'+M.score[1],x+47,y+3,YE,1,1,1);text(o.c,x+64,y+3,WH);rect(x+84,y+2,4,9,M.col[1]);rect(x+91,y,w-91,13,BL);text(tx,x+105,y+3,WH,1,1,1);
  btn('II',W-26,4,22,20,DK,pause);
  const p=M.ctl;if(p){stext(p.num+' '+p.name,x+2,y+17,WH);rect(x+2,y+27,42,3,K);rect(x+3,y+28,40*p.sta,1,p.sta<.25?RE:GR)}
  /* radar */
  const rs=cam.side?[54,36]:[34,52],rx=round(wide()?W/2-rs[0]/2:W/2-rs[0]/2-4),ry=H-rs[1]-(W<H?16:5);
  if(M.state!=='goal'){rect(rx,ry,rs[0],rs[1],K,.42);for(let i=0;i<rs[0];i+=2){px(rx+i,ry,GY);px(rx+i,ry+rs[1]-1,GY)}for(let i=0;i<rs[1];i+=2){px(rx,ry+i,GY);px(rx+rs[0]-1,ry+i,GY)}
  if(cam.side)rect(rx+rs[0]/2,ry,1,rs[1],GY,.5);else rect(rx,ry+rs[1]/2,rs[0],1,GY,.5);
  const rp=(q,c,s)=>{const u=cam.side?q.x/PL:-q.y/PW,v=cam.side?-q.y/PW:-q.x/PL;rect(rx+rs[0]/2+u*(rs[0]/2-2)-s/2,ry+rs[1]/2+v*(rs[1]/2-2)-s/2,s,s,c)};
  for(const q of M.pl){rp(q,K,3);rp(q,q===M.ctl?YE:M.col[q.t],2)}rp(b,K,5);rp(b,CY,3)}
  /* pads */
  if(touch&&M.state!=='goal'){const P=padPos(),has=b.own&&b.own.t===M.user||M.state==='set'&&M.set.tm===M.user||b.tgt&&b.tgt.t===M.user;
    for(const[n,l,c]of[['pass',has?'PASS':'SWAP',GR],['shoot',has?'SHOOT':'SLIDE',RE]]){const[u,v]=P[n],on=[...ptr.values()].some(q=>q.pad===n);disc(u,v,P.r,K,.35);disc(u,v,P.r-2,c,on?.95:.62);ring(u,v,P.r-1,on?WH:shade(c,1.3));text(l,u+1,v-2,K,1,1,1);text(l,u,v-3,WH,1,1,1)}
    const j=inp.js,jx=j?j.x0:36,jy=j?j.y0:H-44;ring(jx,jy,23,WH,j?.6:.3);if(j){const dx=j.x-j.x0,dy=j.y-j.y0,d=hypot(dx,dy)||1,m=min(23,d);disc(jx+dx/d*m,jy+dy/d*m,9,inp.sprint?YE:WH,.8)}else disc(jx,jy,8,WH,.3)}
  const cy=wide()?30:round(H*.2);
  if(M.state==='dead'&&M.msg)say(M.msg,cy);
  else if(M.state==='set'&&M.set.t<1.5&&M.set.type==='kickoff')say(M.half?'SECOND HALF':'KICK OFF',cy);
  else if(M.state==='set'&&M.set.tm===M.user&&M.set.t>1.2&&M.set.type!=='kickoff')say('AIM, THEN PASS'+(M.set.type==='throw'?'':M.set.type==='corner'?' OR CROSS':' OR SHOOT'),cy,1);
  else if(M.msgL>0)say(M.msgT,cy);
  if(M.state==='goal'){const t=GOALT-M.stT,cl=M.col[M.scT],lt=lite(cl);
    if(t<1.5){const s=min(8,floor((W-16)/24)),y2=wide()?H*.3:H*.5,f=calm?0:floor(t*9),ox=calm?0:max(0,1-t*5)*W-(t>1.3?(t-1.3)*5*W:0);rect(0,y2-8,W,s*8+12,cl);rect(0,y2-8,W,2,WH);rect(0,y2+s*8+2,W,2,WH);
      text('GOAL',W/2+2+ox,y2+2,K,s,s,1);text('GOAL',W/2+ox,y2,f&1?YE:WH,s,s,1)}
    else{const w=min(W-12,230),x=(W-w)/2,y=H-(wide()?44:86),k=calm?0:round(max(0,1.75-t)*60);rect(x,y+k,w,38,K,.9);rect(x,y+k,w,13,cl);text('GOAL',x+6,y+3+k,lt?K:WH);text(minute()+"'",x+w-6,y+3+k,lt?K:WH,1,1,2);text(M.gn,W/2,y+17+k,YE,1,1,1);if(t>2.6)text('TAP TO SKIP',W/2,y+28+k,GY,1,1,1)}}
  if(paused){rect(0,0,W,H,K,.66);btns=[];const w2=min(190,W-20),x2=(W-w2)/2,h=min(30,(H-50)/4-4);let y3=(H-(h+5)*4-26)/2;text('PAUSED',W/2,y3,YE,2,2,1);y3+=24;
    btn('RESUME',x2,y3,w2,h,GR,()=>{paused=false});y3+=h+5;btn('CAMERA: '+(cam.side?'TOUCHLINE':'BEHIND PLAY'),x2,y3,w2,h,CY,cycCam);y3+=h+5;btn('SOUND: '+(mute?'OFF':'ON'),x2,y3,w2,h,YE,()=>{mute=!mute;if(master)master.gain.value=mute?0:.9;saveCfg()});y3+=h+5;btn('QUIT MATCH',x2,y3,w2,h,RE,()=>{const s=M.season,c=M.career;toTitle();if(s)go2('fix');if(c)go2('lfix')})}}
function say(t,y,s=min(2,max(1,floor((W-20)/(t.length*6))))){const w=t.length*6*s+10;rect(W/2-w/2,y,w,7*s+7,K,.82);rect(W/2-w/2,y,2,7*s+7,YE);text(t,W/2+1,y+4,WH,s,s,1)}
