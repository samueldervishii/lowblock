'use strict';
/* ============ match ============ */
const FORM=[[-.95,0],[-.52,-.42],[-.52,.42],[-.12,0],[.14,-.72],[.14,.72],[.52,0]];
const DIFF=[{n:'AMATEUR',sp:.82,st:.55,er:2.3,th:.62,gk:.66,mg:1.15,mt:2},{n:'PRO',sp:.93,st:1.15,er:1.35,th:.4,gk:.86,mg:1,mt:1.5},{n:'LEGEND',sp:1.02,st:2.1,er:.85,th:.22,gk:1.04,mg:.92,mt:1.1}];
let M=null;
function newMatch(h,a,o={}){
  const ka=T[a].k,near=cdist(T[h].k[0],ka[0]),clash=near<190&&cdist(T[h].k[0],T[a].a[0])>near;const ks=[T[h].k,clash?T[a].a:ka];
  lookN=0;spr.clear();
  M={ids:[h,a],kits:ks,col:ks.map(k=>C(k[0])),pl:[],score:[0,0],ev:[],shots:[0,0],poss:[1,1],t:0,half:0,len:o.len||cfg.len,user:o.demo?-1:0,demo:!!o.demo,season:!!o.season,career:!!o.career,league:!!o.league,state:'',stT:0,ctl:null,swT:0,
    b:{x:0,y:0,z:.35,vx:0,vy:0,vz:0,own:null,last:null,lt:0,tgt:null,shot:0,roll:0,free:0}};
  for(let t=0;t<2;t++)for(let i=0;i<7;i++){const gk=i===0,c=T[M.ids[t]],q=c.sq[i],kit=gk?(t?['#f058a8','#f058a8','plain','#f058a8','#f058a8']:['#3fe06a','#3fe06a','plain','#1f8a44','#3fe06a']):ks[t];
    M.pl.push({t,i,gk,x:0,y:0,z:0,vx:0,vy:0,a:t?PI:0,look:mkLook(kit,q.seed),name:q.n,num:q.num,s:o.boost&&!t?q.s.map((v,k)=>v+o.boost[k]-c.s[k]):q.s,ph:random()*8,cool:0,kick:0,slide:0,rec:0,down:0,stun:0,dive:0,dvy:0,think:random()*.4,da:0,run:0,runT:random()*4,sta:1,hold:0,react:0,jit:random()*6})}
  M.ref={t:-1,i:0,x:-6,y:7,z:0,vx:0,vy:0,a:0,ph:0,look:mkLook(['#22232f','#22232f','plain','#22232f','#22232f'],2)};M.ref.look.sh=C('#e6f03a');
  cam.zm=1;crowdSetup(T[h],T[a]);place('kickoff',0,0,0);snapCam();loadMatch()}
const team=t=>M.pl.filter(p=>p.t===t),dirOf=t=>t?-1:1;
const D2=(a,b)=>hypot(a.x-b.x,a.y-b.y);
function spd(p){const s=p.s,ai=M.user<0||p.t===M.user?1:DIFF[cfg.diff].sp;return 6.5*(.93+.027*s[0])*ai*(p.gk?.95:1)}
function home(p){const d=dirOf(p.t),b=M.b,po=b.own?b.own.t===p.t:b.lt===p.t,f=FORM[p.i],bx=b.x*d,by=b.y*d;
  let x=f[0]*PL*.72+bx*.56+(po?5.5:-3.5),y=f[1]*PW*(po?.92:.66)+by*(po?.16:.34);
  if(p.i<3)x=clamp(x,-31,9);else x=clamp(x,-25,po?31:20);
  if(po&&p.run>0)x=min(32.5,x+8);
  return{x:x*d,y:clamp(y+sin(clock*.6+p.jit)*1.2,-22,22)*d}}

function place(type,tm,x,y){ /* set everyone for a restart */
  const b=M.b;Object.assign(b,{x,y,z:.35,vx:0,vy:0,vz:0,own:null,tgt:null,shot:0,lt:tm,last:null});
  const d=dirOf(tm);let tk;
  for(const p of M.pl){p.slide=p.down=p.dive=p.stun=p.rec=p.cool=p.kick=p.hold=0;p.z=0;p.cel=p.arms=false;p.pose=0;p.vx=p.vy=0;
    const q=home(p),e=dirOf(p.t);
    if(type==='kickoff'){p.x=min(-1.4,FORM[p.i][0]*PL*.66-3.5)*e;p.y=FORM[p.i][1]*PW*.85*e;if(p.t!==tm&&p.i===6)p.x=-7.5*e}
    else{p.x=q.x;p.y=q.y}
    if(p.gk){p.x=-(PL-1.1)*e;p.y=clamp(b.y*.12,-3,3)}
    if(type==='corner'&&!p.gk){if(p.t===tm&&p.i>2){p.x=(PL-[0,0,0,13,9,6,5][p.i])*d;p.y=-sign(y)*[0,0,0,0,4,-2.5,1.5][p.i]}if(p.t!==tm){p.x=(PL-[0,3.5,5,8,11,15,18][p.i])*d;p.y=-sign(y)*[0,-3,2.5,0,4.5,-5,1][p.i]}}
    p.a=atan2(b.y-p.y,b.x-p.x)}
  if(type==='goalkick')tk=M.pl[tm*7];
  else if(type==='kickoff'){tk=M.pl[tm*7+6];M.pl[tm*7+3].x=-5*d;M.pl[tm*7+3].y=2.5*d}
  else if(type==='penalty'||type==='free'&&x*d>12)tk=M.pl[tm*7+6];
  else{const c=team(tm).filter(p=>!p.gk&&(type!=='corner'||p.i===3||p.i===4||p.i===5));tk=c.sort((a,c)=>D2(a,b)-D2(c,b))[0];if(type==='corner')tk=M.pl[tm*7+(y*d>0?5:4)]}
  for(const p of M.pl){if(p===tk||p.gk)continue;const g=hypot(p.x-x,p.y-y),R=p.t===tm?3.5:type==='throw'?4:7;
    if(type!=='corner'||p.t!==tm)if(g<R){const a=g>.1?atan2(p.y-y,p.x-x):PI*(p.t?0:1);p.x=x+cos(a)*R;p.y=clamp(y+sin(a)*R,-23.5,23.5)}
    if(type==='penalty'){p.x=clamp(p.x*d,-30,PL-12.5-(p.i%3)*1.4)*d}
    p.x=clamp(p.x,-35.5,35.5)}
  const a=type==='throw'?-sign(y)*PI/2:type==='corner'?atan2(-y,(PL-8)*d-x):tm?PI:0;
  tk.a=a;tk.x=x-cos(a)*.8;tk.y=y-sin(a)*.8;
  if(type==='throw'){tk.x=x;tk.y=sign(y)*(PW+.3);tk.arms=true}
  M.state='set';M.set={type,tm,tk,t:0};M.stT=0;b.own=null;
  if(tm===M.user)M.ctl=tk;else if(M.user>=0)M.ctl=nearest(M.user,b);
  passHold=shootHold=0;passQ=shootQ=0;
}
const nearest=(t,o,f)=>{let b=null,d=1e9;for(const p of M.pl)if(p.t===t&&!p.gk&&(!f||f(p))){const q=D2(p,o);if(q<d){d=q;b=p}}return b};
function restart(type,tm,x,y){if(M.state==='dead')return;M.state='dead';M.stT=type==='penalty'||type==='free'?1.3:.75;M.next=[type,tm,x,y];
  M.msg={throw:'THROW-IN',corner:'CORNER',goalkick:'GOAL KICK',free:'FREE KICK',penalty:'PENALTY!'}[type];if(type==='penalty'||type==='free')snd.whistle('foul');else if(type==='goalkick'&&M.b.by&&M.b.free<2){if(abs(M.b.y)<9)M.b.by.t?0:snd.ooh()}else if(type==='corner')play('claps',.3);M.b.by=null}

/* ---- kicks ---- */
const G=14;
function kick(p,vx,vy,vz){const b=M.b;b.safe=p.gk&&p.hold?.4:0;/* nobody can block a keeper's kick at point-blank range */b.own=null;b.vx=vx;b.vy=vy;b.vz=vz;b.last=p;b.lt=p.t;b.free=0;b.tgt=null;b.shot=0;p.cool=.38;p.kick=.24;p.hold=0;p.arms=false;if(M.state==='set')M.state='play';if(M.user>=0)snd.kick(hypot(vx,vy)/30);puff(b.x,b.y,CHALK,3)}
function passTo(p,q,loft,lead=1){const b=M.b,d0=D2(p,q),sp=clamp(9.5+d0*.72,11,25),tt=d0/sp*1.15,d=dirOf(p.t);
  const er=(.2+d0*.035)*(1.3-.2*min(6,p.s[2]))*(p.t===M.user||M.user<0?.7:DIFF[cfg.diff].er*.7);
  const x=clamp(q.x+(q.vx*tt+1.1*d)*lead,-35,35)+gauss()*er,y=clamp(q.y+q.vy*tt*lead,-23,23)+gauss()*er,a=atan2(y-b.y,x-b.x),D=hypot(x-b.x,y-b.y);
  p.a=a;
  if(loft){const t=.5+D*.03;kick(p,cos(a)*D/t*1.06,sin(a)*D/t*1.06,.5*G*t)}else kick(p,cos(a)*sp,sin(a)*sp,M.set&&M.set.type==='throw'&&b.z>1?1:0.4);
  b.tgt=q;if(p.t===M.user){M.ctl=q;M.swT=.5}}
function aimPass(p,a,loft){let best=null,bs=1.9;
  for(const q of team(p.t)){if(q===p||q.gk)continue;const dd=D2(p,q);if(dd<2.5||dd>44)continue;const s=abs(adiff(atan2(q.y-p.y,q.x-p.x),a))*1.5+abs(dd-13)*.022;if(s<bs){bs=s;best=q}}
  if(best)return passTo(p,best,loft);
  p.a=a;if(loft)kick(p,cos(a)*17,sin(a)*17,9);else kick(p,cos(a)*15,sin(a)*15,.5)}
function shoot(p,pw,aim){const b=M.b,d=dirOf(p.t),gx=PL*d,ds=max(3,hypot(gx-b.x,b.y)),u=p.t===M.user;
  const er=(.22+ds*.034)*(1.35-.13*p.s[1])*(pw>.88?1.9:1)*(u||M.user<0?.9:DIFF[cfg.diff].er);
  const ty=aim*GW*.88+gauss()*er,tz=max(.25,.25+pw*2.35+gauss()*er*.45),sp=17+14*pw;
  const a=atan2(ty-b.y,gx-b.x),D=hypot(gx-b.x,ty-b.y),t=D/sp*1.05;
  p.a=a;kick(p,cos(a)*sp,sin(a)*sp,(tz-b.z+.5*G*t*t)/t);b.shot=1.2;b.by=p;M.shots[p.t]++;excite=max(excite,.6)}
function cross(p){const d=dirOf(p.t),b=M.b,x=(PL-7.5)*d+gauss(),y=-sign(b.y)*1.5+gauss()*2,D=hypot(x-b.x,y-b.y),t=.95+D*.012,a=atan2(y-b.y,x-b.x);p.a=a;kick(p,cos(a)*D/t,sin(a)*D/t,.5*G*t+1.2);const q=team(p.t).filter(q=>q!==p&&!q.gk).sort((m,n)=>hypot(m.x-x,m.y-y)-hypot(n.x-x,n.y-y))[0];b.tgt=q;if(p.t===M.user){M.ctl=q;M.swT=.5}}

/* where can p meet the loose ball */
const path=[];
function predict(){path.length=0;const b=M.b;let{x,y,z,vx,vy,vz}=b;for(let t=0;t<2.6;t+=.1){path.push([x,y,z,t]);const g=z<.4&&abs(vz)<2,k=exp(-(g?.55:.12)*.1);vx*=k;vy*=k;const s=hypot(vx,vy);if(g&&s>0){const q=max(0,s-.16)/s;vx*=q;vy*=q}x+=vx*.1;y+=vy*.1;if(!g){vz-=G*.1;z+=vz*.1;if(z<.35){z=.35;vz=-vz*.5}}}}
function meet(p){const s=spd(p)*1.12;for(const q of path)if(q[2]<1.5&&hypot(q[0]-p.x,q[1]-p.y)-.6<=s*q[3])return q;return path[path.length-1]}

/* ---- per-player brains ---- */
function go(p,x,y,s,dt,stop=.35){const dx=x-p.x,dy=y-p.y,d=hypot(dx,dy);if(d<stop)return mv(p,0,0,dt);const v=min(s,d*4);mv(p,dx/d*v,dy/d*v,dt)}
function mv(p,vx,vy,dt){const k=min(1,dt*9);p.vx+=(vx-p.vx)*k;p.vy+=(vy-p.vy)*k;if(hypot(vx,vy)>.6){const t=atan2(vy,vx);p.a+=adiff(t,p.a)*min(1,dt*13)}}
function press(p){let d=1e9,w=null;for(const q of M.pl)if(q.t!==p.t&&q.down<=0){const e=D2(p,q);if(e<d){d=e;w=q}}return[d,w]}
function aiBall(p,dt){const d=dirOf(p.t),gx=PL*d,ds=hypot(gx-p.x,p.y),df=M.user<0||p.t===M.user?DIFF[1]:DIFF[cfg.diff];p.think-=dt;
  if(p.think<=0){p.think=df.th*(.7+random()*.6);const[np]=press(p),ang=abs(p.y)/(abs(gx-p.x)+1);
    if(ds<21&&ang<1.5&&random()<clamp((22-ds)/15,0,1)*(np<2.5?.85:.55)){const gk=M.pl[(1-p.t)*7];return shoot(p,clamp(.26+ds*.02+gauss()*.14,.2,1),clamp(-sign(gk.y-p.y*.1||1)*(.55+random()*.35),-1,1))}
    if(ds<24&&abs(p.y)>12&&random()<.3)return cross(p);
    if(np<2.9||random()<.22){let bq=null,bs=np<1.8?1.5:4.5,bl=0;
      for(const q of team(p.t)){if(q===p||q.gk)continue;const dd=D2(p,q);if(dd<5||dd>32)continue;let op=9,ln=9;const ux=(q.x-p.x)/dd,uy=(q.y-p.y)/dd;
        for(const o of M.pl)if(o.t!==p.t){op=min(op,D2(o,q));const k=clamp((o.x-p.x)*ux+(o.y-p.y)*uy,0,dd);if(k>1)ln=min(ln,hypot(o.x-p.x-ux*k,o.y-p.y-uy*k))}
        const s=(q.x-p.x)*d*.34+op*.7+min(ln,4)*1.1-abs(dd-13)*.1+gauss()*.8-(ln<1.3?5:0);if(s>bs){bs=s;bq=q;bl=ln}}
      if(bq)return passTo(p,bq,bl<2&&D2(p,bq)>14)}
    let ba=0,bs=-9;const ga=atan2(-p.y*.6,gx-p.x);
    for(let i=-4;i<=4;i++){const a=ga+i*.36,x=p.x+cos(a)*4,y=p.y+sin(a)*4;let s=cos(i*.36)*2.2;for(const o of M.pl)if(o.t!==p.t){const e=hypot(o.x-x,o.y-y);if(e<4)s-=(4-e)*.7}if(abs(y)>22.5)s-=3;if(abs(x)>34.5)s-=3;if(s>bs){bs=s;ba=a}}p.da=ba}
  const s=spd(p)*.95*(press(p)[0]<4?1.08:1);mv(p,cos(p.da)*s,sin(p.da)*s,dt)}
function keeper(p,dt){const b=M.b,d=dirOf(p.t),gx=-PL*d,df=M.user<0?.9:p.t===M.user?DIFF[cfg.diff].mg:DIFF[cfg.diff].gk,st=p.s[4],q=(.8+.05*st)*df;
  if(p.dive>0){p.dive-=dt;p.vy=p.dvy*min(1,p.dive*2.4);p.vx*=.9;p.z=max(0,sin(clamp(1-p.dive/.62,0,1)*PI)*p.dz);if(p.dive<=0){p.z=0;p.rec=.35}return}
  if(b.own===p){p.hold+=dt;mv(p,0,0,dt);p.a+=adiff(d>0?0:PI,p.a)*min(1,dt*8);if(p.hold>(p.t===M.user?6:1.1)){const[a]=[team(p.t).filter(m=>!m.gk).map(m=>{let o=9;for(const e of M.pl)if(e.t!==p.t)o=min(o,D2(e,m));return[o-abs(D2(m,p)-16)*.12,m]}).sort((a,b)=>b[0]-a[0])];passTo(p,a[0][1],D2(p,a[0][1])>19)}return}
  const inc=!b.own&&b.vx*-d>5&&(b.x-p.x)*d>0;
  if(inc){const t=(b.x-p.x)/-b.vx*1,tt=abs(t),y=b.y+b.vy*tt,z=max(.3,b.z+b.vz*tt-.5*G*tt*tt);
    const yl=b.y+b.vy*abs((b.x-gx)/b.vx);
    if(abs(yl)<GW+1.3&&tt<1.3){p.react+=dt;const dy=y-p.y;
      if(p.react>.2/q-.06){if(abs(dy)>1&&tt<.5){p.dive=.62;p.dvy=clamp(dy/max(.12,tt)*1.15,-11*q,11*q);p.dz=clamp(z-.5,.15,1.5);p.a=atan2(p.dvy,0.001);return}return mv(p,0,clamp(dy*9,-5.5*q,5.5*q),dt)}}}
  else p.react=0;
  const db=hypot(b.x-gx,b.y),one=b.own&&b.own.t!==p.t&&db<12&&!M.pl.some(o=>o.t===p.t&&!o.gk&&(o.x-gx)*d<(b.x-gx)*d&&D2(o,b)<4);
  if(!b.own&&!inc&&db<11&&b.z<2){const m=meet(p),o=nearest(1-p.t,b);if(!o||D2(p,b)<D2(o,b)+1)return go(p,m[0],m[1],spd(p)*1.1,dt,.1)}
  if(one)return go(p,b.x,b.y,spd(p)*.95,dt,.1);
  const r=clamp(db*.13,.8,4),a=atan2(b.y,(b.x-gx)*d);
  go(p,gx+cos(a)*r*d,clamp(sin(a)*r,-GW+.3,GW-.3),4.6,dt,.12);if(hypot(p.vx,p.vy)<2)p.a+=adiff(atan2(b.y-p.y,b.x-p.x),p.a)*min(1,dt*8)}
function slide(p){if(p.slide>0||p.rec>0||p.down>0)return;const b=M.b,a=D2(p,b)<4?atan2(b.y+b.vy*.12-p.y,b.x+b.vx*.12-p.x):p.a;p.a=a;p.slide=.42;p.sd=0;p.vx=cos(a)*10.5;p.vy=sin(a)*10.5;snd.tackle();puff(p.x,p.y)}
function foul(p,v){const d=dirOf(v.t);v.down=1.2;M.b.own=null;M.b.vx=M.b.vy=0;const pen=M.b.x*d>PL-11&&abs(M.b.y)<13;M.b.last=null;
  restart(pen?'penalty':'free',v.t,pen?(PL-8)*d:clamp(v.x,-34,34),pen?0:clamp(v.y,-23,23));excite=max(excite,.6)}

/* ---- goal celebrations ---- */
const CEL=['knees','flip','plane','dance','fist'],GOALT=7.4;
function celebrate(dt){const s=M.scorer,g=M.gside,t=GOALT-M.stT,sy=s?(M.cy||=sign(s.y||random()-.5)*18.5):0,cx2=g*31.5;
  for(const p of M.pl){p.z=0;p.pose=0;
    if(s&&p.t===s.t&&!p.gk){
      if(p===s){const d=hypot(cx2-p.x,sy-p.y);
        if(!M.fin&&d>1.5&&t<3.4){p.cel=true;p.pose=M.ck==='plane'?8:M.ck==='fist'?10:3;if(p.pose===10){p.pose=0;p.cel=false}go(p,cx2,sy,8.8,dt,.4)}
        else{const u=M.fin=(M.fin||0)+dt;p.cel=true;
          if(M.ck==='knees'){p.pose=9;if(u<.1)M.ca=p.a;const v=max(0,8.5-u*7.5);p.vx=cos(M.ca)*v*(abs(p.x+cos(M.ca)*v*.2)>35?0:1);p.vy=sin(M.ca)*v*(abs(p.y)>23?0:1);if(v>1&&random()<.6)puff(p.x,p.y,GCOL[4],1)}
          else if(M.ck==='flip'){mv(p,0,0,dt);if(u<.75){p.pose=11;p.pfr=floor(u/.75*4)&3;p.z=sin(u/.75*PI)*1.9}else{p.pose=4;p.z=abs(sin((u-.75)*6))*.45}}
          else if(M.ck==='plane'){p.pose=8;const a=u*2.3;mv(p,cos(a)*5,sin(a)*5,dt)}
          else if(M.ck==='dance'){mv(p,0,0,dt);const q=floor(u*4.6);p.a=(cam.side?-PI/2:PI)+[-.8,.8,0,0][q&3];p.pose=[10,8,3,4][(q>>1)&3];p.ph=q*2;p.z=q&1?.18:0}
          else{mv(p,0,0,dt);p.a=cam.side?-PI/2:PI;p.pose=10;p.z=abs(sin(u*5))*.9}}}
      else{const a=p.i/6*2*PI,R=M.fin>1.1||t>4?1.5:2.3,tx=s.x+cos(a)*R,ty=s.y+sin(a)*R;
        if(hypot(tx-p.x,ty-p.y)>.7)go(p,tx,ty,10,dt,.3);else{mv(p,0,0,dt);p.a+=adiff(atan2(s.y-p.y,s.x-p.x),p.a)*min(1,dt*9);p.pose=p.i&1?4:10;p.z=abs(sin(clock*6.5+p.i))*.55}}}
    else if(s&&p.t===s.t){mv(p,0,0,dt);p.pose=4;p.z=abs(sin(clock*6))*.5}
    else if(p.gk){mv(p,0,0,dt);if(t<2.6)p.pose=9}
    else{const h=-dirOf(p.t)*8;if(t>1.2)go(p,h+p.i,p.y*.96,1.5,dt,1);else mv(p,0,0,dt)}
    p.x+=p.vx*dt;p.y+=p.vy*dt;if(hypot(p.vx,p.vy)<1)p.ph+=dt*4}
  if(!calm&&random()<.8)bits.push({x:g*(14+random()*26),y:(random()-.5)*56,z:11+random()*3,f:3+random()*2,p:random()*9,l:5,c:random()<.5?M.col[M.scT]:pick([WH,YE])});
  if(!calm&&t>.5&&t<6&&random()<.4)for(const f of M.fl)bolts.push({sm:1,w:.5+random(),x:f[0]+gauss()*.25,y:f[1]+gauss()*.25,z:f[2]+.8,r:.55+random()*.45,l:2.2,m:2.2,c:M.fc})}
/* ---- referee ---- */
function refStep(dt){const r=M.ref,b=M.b,tx=clamp(b.x-7*(b.x>0?1:-1),-26,26),ty=clamp(b.y+(b.y>0?-7:7),-20,20);r.ph+=hypot(r.vx,r.vy)*dt*1.55;
  r.pose=0;if(M.state==='dead'&&M.next&&(M.next[0]==='free'||M.next[0]==='penalty')){r.pose=10;mv(r,0,0,dt);r.a+=adiff(atan2(b.y-r.y,b.x-r.x),r.a)*min(1,dt*9)}
  else if(M.state==='goal'){r.pose=M.stT>GOALT-1.6?10:0;go(r,0,-3,M.stT>GOALT-1.6?.1:3,dt,1)}else if(hypot(tx-r.x,ty-r.y)>2||hypot(r.vx,r.vy)>1)go(r,tx,ty,5.6,dt,.8);else mv(r,0,0,dt);r.x+=r.vx*dt;r.y+=r.vy*dt}
/* ---- main step ---- */
function step(dt){
  const b=M.b,us=M.user;clock+=dt;fxStep(dt);refStep(dt);excite=max(0,excite-dt*.35);M.swT-=dt;
  const px0=b.own?(b.own.t?1-(b.x+PL)/72:(b.x+PL)/72):0;if(b.own&&px0>.72)excite=max(excite,(px0-.72)*1.6);
  for(const p of M.pl){p.cool-=dt;p.kick-=dt;p.stun-=dt;p.rec-=dt;p.down-=dt;p.ph+=hypot(p.vx,p.vy)*dt*1.55;p.runT-=dt;if(p.runT<0){p.run=p.i>3&&random()<.6?1.6:0;p.runT=1.8+random()*2.6}p.run-=dt;p.sta=min(1,p.sta+dt*.07)}
  if(M.state==='dead'){M.stT-=dt;coast(dt);ballStep(dt);if(M.stT<=0){M.msg='';place(...M.next);snapCam()}return camStep(dt)}
  if(M.state==='goal'){M.stT-=dt;celebrate(dt);
    excite=max(excite,M.scT===0||M.demo?1:.45);ballStep(dt);if(M.stT<=0){if(songN&&songEnd<clock+4)songEnd=clock+4;cam.zm=1;if(timeUp())return endHalf();place('kickoff',1-M.scT,0,0);snapCam()}return camStep(dt)}
  if(M.state==='set'){const s=M.set,k=s.tk;s.t+=dt;M.stT+=dt;
    b.x=s.type==='throw'?k.x+cos(k.a)*.2:k.x+cos(k.a)*.8;b.y=s.type==='throw'?k.y:k.y+sin(k.a)*.8;b.z=s.type==='throw'?2.6:.35;
    for(const p of M.pl)if(p!==k&&!p.gk){if(s.type!=='penalty'&&s.type!=='corner'&&s.type!=='kickoff'&&s.t>.3&&D2(p,b)>6.5){const h=home(p);go(p,h.x,h.y,3.2,dt,1);p.x+=p.vx*dt;p.y+=p.vy*dt}else mv(p,0,0,dt)}
    if(k.t===us){const[wx,wy]=stick();if(hypot(wx,wy)>.3){const t=atan2(wy,wx);k.a+=adiff(t,k.a)*min(1,dt*10);if(s.type==='throw'){k.a=clamp(adiff(k.a,-sign(k.y)*PI/2),-1.35,1.35)-sign(k.y)*PI/2}else{const ox=b.x,oy=b.y;k.x=ox-cos(k.a)*.8;k.y=oy-sin(k.a)*.8}}
      if(shootHold>0)shootHold+=dt*1.15;
      if(s.t>.25){if(passQ){const l=passQ>.28;passQ=0;s.type==='kickoff'&&hypot(...stick())<.3?passTo(k,M.pl[us*7+3],false,0):aimPass(k,k.a,l||s.type==='corner');return}if(shootQ){const w=min(1,shootQ);shootQ=0;if(s.type==='throw')aimPass(k,k.a,true);else if(s.type==='corner')cross(k);else if(s.type==='kickoff'||s.type==='goalkick')aimPass(k,k.a,true);else userShot(k,w);return}}
      else passQ=shootQ=0;
      if(s.t>9)aimPass(k,k.a,s.type!=='kickoff')}
    else if(s.t>(s.type==='penalty'?1.5:.85)){const d=dirOf(k.t);
      if(s.type==='corner')cross(k);else if(s.type==='penalty'||s.type==='free'&&b.x*d>14&&random()<.6)shoot(k,s.type==='penalty'?.35+random()*.35:.62+random()*.15,pick([-1,1])*(.5+random()*.45));
      else{const ms=team(k.t).filter(q=>q!==k&&!q.gk).map(q=>{let o=9;for(const e of M.pl)if(e.t!==q.t)o=min(o,D2(e,q));return[o-abs(D2(q,k)-10)*.15+random()*2,q]}).sort((a,c)=>c[0]-a[0]);passTo(k,ms[0][1],s.type!=='kickoff'&&D2(k,ms[0][1])>15,.5)}}
    return camStep(dt)}
  /* open play */
  M.t+=dt;if(b.own)M.poss[b.own.t]+=dt;
  if(timeUp()&&(abs(b.x)<22||M.t>M.len+5)&&!b.shot){return endHalf()}
  if(us>=0){if(b.own&&b.own.t===us)M.ctl=b.own;
    else if(M.swT<=0&&!(b.tgt&&b.tgt.t===us)){predict();const n=b.own?nearest(us,b,p=>p.down<=0&&p.rec<=0):team(us).filter(p=>!p.gk).sort((p,q)=>meet(p)[3]-meet(q)[3])[0];if(n&&n!==M.ctl&&(!M.ctl||D2(M.ctl,b)-D2(n,b)>4.2)){M.ctl=n;M.swT=.7}}}
  if(!b.own)predict();
  const ch=[null,null],cv2=[null,null];
  for(let t=0;t<2;t++){
    if(!b.own){if(b.tgt&&b.tgt.t===t&&b.tgt.down<=0)ch[t]=b.tgt;else{let bt=1e9;for(const p of M.pl)if(p.t===t&&!p.gk&&p.down<=0&&p.rec<=0){const m=meet(p),v=m[3]+hypot(m[0]-p.x,m[1]-p.y)*.02;if(v<bt){bt=v;ch[t]=p}}}}
    else if(b.own.t!==t){ch[t]=nearest(t,b,p=>p.down<=0&&p.rec<=0);cv2[t]=nearest(t,b,p=>p!==ch[t]&&p!==M.ctl&&p.down<=0&&(b.x-p.x)*dirOf(t)>-2)}}
  for(const p of M.pl){
    if(p.down>0){p.vx*=.9;p.vy*=.9}
    else if(p.slide>0){p.slide-=dt;p.vx*=1-dt*1.6;p.vy*=1-dt*1.6;if(random()<.4)puff(p.x,p.y,GCOL[4],1);
      const o=b.own;if(!p.sd){if(D2(p,b)<1.35&&b.z<1&&!(o&&o.t===p.t)){p.sd=1;if(o){const beh=abs(adiff(p.a,o.a))<.8;if(beh&&random()<.5||o.gk&&o.hold){foul(p,o);return}o.down=.75;o.cool=.7}b.own=null;b.vx=cos(p.a)*8+gauss()*2;b.vy=sin(p.a)*8+gauss()*2;b.vz=1.5;b.last=p;b.lt=p.t;b.tgt=null;b.shot=0;p.cool=.25;snd.kick(.3)}
        else if(o&&o.t!==p.t&&D2(p,o)<.85){p.sd=1;foul(p,o);return}}
      if(p.slide<=0)p.rec=.42}
    else if(p.gk&&(p.dive>0||p.rec<=0&&!(us>=0&&p===M.ctl&&M.b.own===p)))keeper(p,dt); /* with the ball, the user's keeper goes to userMove */
    else if(p.rec>0){p.vx*=.86;p.vy*=.86}
    else if(us>=0&&p===M.ctl)userMove(p,dt);
    else if(b.own===p)aiBall(p,dt);
    else{const s=spd(p)*(p.stun>0?.45:1),d=dirOf(p.t),kh=b.own&&b.own.gk&&b.own.hold&&b.own.t!==p.t?b.own:null;
      if(kh){/* their keeper has it: back off and leave room for the kick */const h=home(p),i=dirOf(kh.t),x=max(7,(h.x-kh.x)*i),y=h.y-kh.y,e=max(1,13/hypot(x,y));go(p,kh.x+x*i*e,clamp(kh.y+y*e,-22,22),s*1.15,dt,.8)}
      else if(p===ch[p.t]){
        if(!b.own){const m=meet(p);go(p,m[0],m[1],s*1.12,dt,.05)}
        else{const o=b.own,far=p.t===us&&D2(M.ctl,b)<7;
          if(far){const gx=-PL*d,e=hypot(gx-b.x,b.y);go(p,b.x+(gx-b.x)/e*5,b.y-b.y/e*5,s,dt)}
          else{go(p,b.x+o.vx*.22-d*.35,b.y+o.vy*.22,s*1.05,dt,.05);if(p.t!==us&&D2(p,b)<2.6&&D2(p,b)>1.4&&random()<dt*.35*DIFF[cfg.diff].st)slide(p)}}}
      else if(p===cv2[p.t]){const gx=-PL*d,e=hypot(gx-b.x,b.y)+.1,k=min(6,e*.5);go(p,b.x+(gx-b.x)/e*k,b.y-b.y/e*k,s,dt,.6)}
      else{const h=home(p),po=b.own?b.own.t===p.t:b.lt===p.t;
        if(!po&&p.i<4){let m=null,e=10;for(const q of M.pl)if(q.t!==p.t&&!q.gk){const g=hypot(q.x-h.x,q.y-h.y);if(g<e){e=g;m=q}}if(m){h.x=lerp(h.x,m.x-d*2.2,.55);h.y=lerp(h.y,m.y*.9,.6)}}
        const e=hypot(h.x-p.x,h.y-p.y);go(p,h.x,h.y,s*(p.run>0?1.1:e>9?1:.72),dt,.8)}}
    p.x+=p.vx*dt;p.y+=p.vy*dt;p.x=clamp(p.x,-38.5,38.5);p.y=clamp(p.y,-26.5,26.5);
    if(abs(p.x)>PL-.1&&abs(abs(p.y)-GW)<.5)p.y+=(abs(p.y)>GW?1:-1)*sign(p.y)*dt*3;
  }
  for(let i=0;i<14;i++)for(let j=i+1;j<14;j++){const p=M.pl[i],q=M.pl[j],dx=q.x-p.x,dy=q.y-p.y,d=hypot(dx,dy);if(d<.9&&d>.01&&p.down<=0&&q.down<=0){const k=(.9-d)/d*.5;p.x-=dx*k;p.y-=dy*k;q.x+=dx*k;q.y+=dy*k}}
  /* standing tackles */
  const o=b.own;if(o&&!o.hold&&o.cool<=.1)for(const p of M.pl)if(p.t!==o.t&&p.down<=0&&p.stun<=0&&p.slide<=0&&p.rec<=0&&p.cool<=0&&D2(p,b)<1.15){
    const u=p===M.ctl&&us>=0,rt=(p.gk?4:u?3.4:us<0?1.1:p.t===us?DIFF[cfg.diff].mt:DIFF[cfg.diff].st)*(.7+.1*p.s[3]);
    if(random()<rt*dt){o.stun=.55;o.cool=.5;b.own=p;b.lt=p.t;b.last=p;p.cool=.35;p.think=.15;p.hold=0;if(p.gk)p.hold=.01;snd.steal();if(p.t===us)M.ctl=p;else if(o.t===us)M.swT=.35;break}}
  ballStep(dt);if(M.state==='play')contact(dt);
  camStep(dt)}
const timeUp=()=>M.t>=M.len;
function coast(dt){for(const p of M.pl){p.slide-=dt;p.vx*=.93;p.vy*=.93;if(p.dive>0){p.dive-=dt;p.z=max(0,p.z-dt*3)}else p.z=0;p.x+=p.vx*dt;p.y+=p.vy*dt}}
function ballStep(dt){const b=M.b,o=b.own;b.safe-=dt;
  if(o){const px0=b.x;if(o.gk&&o.hold){b.x=o.x+cos(o.a)*.45;b.y=o.y+sin(o.a)*.45;b.z=1.35}
    else{if(M.state==='play'&&hypot(o.vx,o.vy)>3&&floor(o.ph*.8/PI)!==o.tc){o.tc=floor(o.ph*.8/PI);if(M.user>=0)snd.touch()}const r=.72+.22*abs(sin(o.ph*.8)),k=min(1,dt*20);b.x+=(o.x+cos(o.a)*r-b.x)*k;b.y+=(o.y+sin(o.a)*r-b.y)*k;b.z+=(.35-b.z)*min(1,dt*12)}
    b.vx=o.vx;b.vy=o.vy;b.vz=0;b.roll+=hypot(o.vx,o.vy)*dt*2;b.lt=o.t;b.last=o;if(M.state==='play')lines(px0);return}
  const x0=b.x;b.free+=dt;if(b.shot>0)b.shot=max(0,b.shot-dt);
  if(b.by&&b.shot>.5&&b.by.t===M.user&&M.state==='play'){const[wx,wy]=stick(),s=hypot(b.vx,b.vy)||1,nx=-b.vy/s,ny=b.vx/s,k=(wx*nx+wy*ny)*13*dt;b.vx+=nx*k;b.vy+=ny*k} /* aftertouch */
  const g=b.z<=.36&&abs(b.vz)<1.6;
  if(g){b.z=.35;b.vz=0;const s=hypot(b.vx,b.vy);if(s>0){const q=max(0,s*exp(-.55*dt)-1.6*dt)/s;b.vx*=q;b.vy*=q}}
  else{const k=exp(-.12*dt);b.vx*=k;b.vy*=k;b.vz-=G*dt;b.z+=b.vz*dt;if(b.z<.35){b.z=.35;if(b.vz<-2.2)snd.bounce(-b.vz);b.vz*=-.52;b.vx*=.86;b.vy*=.86}}
  b.x+=b.vx*dt;b.y+=b.vy*dt;b.roll+=hypot(b.vx,b.vy)*dt*1.6;
  if(M.state==='goal'||M.net){if(abs(b.x)>PL+1.4){b.x=sign(b.x)*(PL+1.4);b.vx*=-.12;b.vy*=.5}if(abs(b.x)>PL&&abs(b.y)>GW-.4){b.y=sign(b.y)*(GW-.4);b.vy*=-.1}if(abs(b.x)>PL&&b.z>GH-.5&&b.vz>0)b.vz=-1;return}
  if(M.state==='dead'){if(abs(b.x)>PL+5){b.x=sign(b.x)*(PL+5);b.vx*=-.35}if(abs(b.y)>PW+4){b.y=sign(b.y)*(PW+4);b.vy*=-.35}return}
  lines(x0)}
function lines(x0){const b=M.b;
  if(abs(b.x)>PL&&abs(x0)<=PL){const s=sign(b.x),ya=abs(b.y);
    if(!b.own&&b.z<GH+.25&&(abs(ya-GW)<.3||ya<GW&&abs(b.z-GH)<.24)){b.x=s*(PL-.1);b.vx*=-.62;if(ya>GW-.35)b.vy+=(ya>GW?1:-1)*sign(b.y)*3;b.shot=0;b.tgt=null;b.free=0;snd.post();if(!M.demo)snd.ooh();cam.shake=.8;excite=1;M.msgT='OFF THE WOODWORK!';M.msgL=1.5;return}
    if(ya<GW&&b.z<GH)return goal(s);
    const at=s>0?0:1;if(b.lt===at)restart('goalkick',1-at,s*(PL-4.5),sign(b.y)*4);else restart('corner',at,s*(PL-.4),sign(b.y)*(PW-.4));if(b.own)b.own=null;return}
  if(abs(b.y)>PW+.15){const t=1-b.lt;restart('throw',t,clamp(b.x,-34,34),sign(b.y)*PW);if(b.own)b.own=null}}
function goal(s){const t=s>0?0:1,b=M.b;M.score[t]++;let w=b.last;if(b.own)b.own=null;const og=w&&w.t!==t;
  if(og&&b.by&&b.by.t===t&&b.free<1.2){w=b.by}const own=w&&w.t!==t;
  M.ev.push({m:minute(),t,n:w?w.name:'',og:own});M.scorer=own||!w?nearest(t,b):w;M.scT=t;M.gside=s;M.state='goal';M.stT=GOALT;M.fin=0;M.cy=0;M.ck=CEL[(M.ck2=(M.ck2??floor(random()*5))+1+floor(random()*3))%5];M.fc=M.col[t]===C('#f6f4ea')?RE:M.col[t];M.fl=[0,1,2].map(i=>cam.side?[s*(10+i*11),PW+7+i%2*3,BH+1.5+i%2*1.7]:[PL+8+i%2*3,(i-1)*13+gauss()*3,BH+1.5+i%2*1.7]);M.gn=(own?'OWN GOAL ':'')+(w?w.name:'');
  cam.shake=1;excite=1;snd.net();if(!M.demo){snd.goal(t);snd.whistle('goal')}b.vx*=.5;b.vy*=.5;buzz(60)}
const buzz=n=>{try{navigator.vibrate&&navigator.vibrate(n)}catch(e){}};
const minute=()=>min(45,floor(M.t/M.len*45)+1)+M.half*45;
function contact(){const b=M.b;if(b.own)return;const v=hypot(b.vx,b.vy);
  for(const p of M.pl){if(p.down>0||p.slide>0||p.cool>0)continue;const d=D2(p,b);
    if(p.gk){const d0=dirOf(p.t),inb=(p.x*-d0)>PL-11&&abs(p.y)<13;
      if(abs(b.x-p.x)<.85){const dv=p.dive>0,ry=dv?1.45:.95,rz=dv?2.5:2.7,lo=dv?0:0;
        if(abs(b.y-p.y)<ry&&b.z<rz+p.z*.4&&b.z>=lo){
          if(b.last===p)continue;const st=p.s[4];
          if(v>9&&random()>.86+st*.025){p.cool=.5;continue}
          excite=max(excite,v>12?.9:.2);snd.save();if(v>12){M.msgT=pick(['SAVED!','WHAT A SAVE!','KEEPER!']);M.msgL=1.3;if(!M.demo&&p.t!==0)snd.ooh();else if(!M.demo)play('roar',.35,0,0,1.15)}
          if(inb&&(v<15||random()<.35+st*.05)){b.own=p;p.hold=.01;p.dive=min(p.dive,.25);b.shot=0;b.tgt=null;b.lt=p.t;if(p.t===M.user)M.ctl=p}
          else{b.vx=d0*(3+random()*5);b.vy=(sign(b.y-p.y)||1)*(5+random()*5);b.vz=2+random()*3;b.lt=p.t;b.last=p;b.shot=0;b.tgt=null;b.free=0;p.cool=.5}return}}
      continue}
    if(p.rec>0||p.stun>0||b.safe>0&&p.t!==b.lt)continue;
    if(b.z>1.3&&b.z<2.75&&d<1.15&&b.free>.25){const e=dirOf(p.t),gd=hypot(PL*e-p.x,p.y),u=p===M.ctl&&M.user>=0;
      if(u?shootBuf>0:gd<13&&random()<.5&&p.t===(b.lt)){shootBuf=0;const ty=(u?clamp(stick()[1]*1.2||gauss()*.6,-.9,.9):gauss()*.9)*GW,a=atan2(ty-b.y,PL*e-b.x);if(u&&gd>20){kick(p,cos(p.a)*13,sin(p.a)*13,4);return}kick(p,cos(a)*17,sin(a)*17,-1+random()*1.5);snd.head();p.kick=0;b.shot=1.2;b.by=p;M.shots[p.t]++;excite=max(excite,.7);M.msgT='HEADER!';M.msgL=.9;return}
      if(p.t!==b.lt&&!u&&gd>45){kick(p,cos(p.a)*12,sin(p.a)*12,5);p.kick=0;return}
      b.vx=p.vx*.9;b.vy=p.vy*.9;b.vz=-1;b.lt=p.t;b.last=p;b.free=0;b.shot=0;continue}
    if(b.z<=1.35&&d<1){
      if(b.shot>.4&&p.t===b.lt)continue;
      if(p.t!==b.lt&&v>14&&random()<.5){p.cool=.3;const a=atan2(b.vy,b.vx)+PI+gauss()*1.4;b.vx=cos(a)*v*.35;b.vy=sin(a)*v*.35;b.vz=random()*4;b.lt=p.t;b.last=p;b.tgt=null;b.shot=0;b.free=0;return}
      snd.trap(v);b.own=p;b.tgt=null;b.shot=0;b.lt=p.t;p.cool=0;p.think=.12+random()*.2;p.da=p.t?PI:0;if(p.t===M.user)M.ctl=p;return}}}
/* ---- user ---- */
let passHold=0,shootHold=0,passQ=0,shootQ=0,shootBuf=0;
function stick(){let x=inp.x,y=inp.y;return cam.side?[x,y]:[y,-x]}
function userShot(p,w){const[wx,wy]=stick(),d=dirOf(p.t);if((PL*d-p.x)*d>30&&cos(p.a)*d<.2)return aimPass(p,p.a,true);
  const gk=M.pl[(1-p.t)*7];shoot(p,w,abs(wy)>.25?clamp(wy*1.15,-1,1):(gk.y>0?-1:1)*(.3+random()*.4))}
function userMove(p,dt){const b=M.b,[wx,wy]=stick(),m=min(1,hypot(wx,wy)),has=b.own===p;shootBuf-=dt;
  const sp=inp.sprint&&m>.5&&p.sta>.04;if(sp)p.sta-=dt*.23;
  const s=spd(p)*(sp?1.26:1)*(has?.95:1.03)*(p.stun>0?.5:1);
  if(p.gk){keeper(p,dt);if(m>.3)p.a=clamp(adiff(atan2(wy,wx),0),-1.4,1.4)}
  else if(!has&&b.tgt===p&&!b.own&&(m<.3||D2(p,b)>1.5)){const q=meet(p);const k=m>.3?.25:0;const dx=q[0]-p.x,dy=q[1]-p.y,d=hypot(dx,dy)||1,v=min(s*1.1,d*6);mv(p,dx/d*v*(1-k)+wx*s*k,dy/d*v*(1-k)+wy*s*k,dt)}
  else mv(p,m>.12?wx*s:0,m>.12?wy*s:0,dt);
  if(passHold>0)passHold+=dt;if(shootHold>0)shootHold+=dt*1.15;
  if(has&&b.own===p){if(shootHold>=1.05){shootHold=0;shootQ=1}
    const a=m>.3&&!p.gk?atan2(wy,wx):p.a;
    if(passQ){const l=passQ>.28;passQ=0;aimPass(p,a,l)}else if(shootQ){const w=clamp(shootQ,.12,1);shootQ=0;if(!p.gk)userShot(p,w);else aimPass(p,a,true)}}
  else{passQ=shootQ=0}}
function pressBtn(n){if(!M||scr!=='match')return;const has=M.b.own===M.ctl&&M.ctl||M.state==='set'&&M.set.tm===M.user;
  if(n==='pass'){if(has)passHold=.001;else if(M.state==='play'){const b=M.b,n=team(M.user).filter(p=>!p.gk&&p!==M.ctl).sort((p,q)=>D2(p,b)-D2(q,b))[0];M.ctl=n;M.swT=1.1;snd.ui()}}
  else{if(has)shootHold=.001;else if(M.state==='play'){const p=M.ctl,b=M.b;if(!b.own&&(b.z>1.2||b.tgt===p))shootBuf=.7;else if(p&&!p.gk)slide(p)}}}
function releaseBtn(n){if(n==='pass'){if(passHold>0)passQ=passHold;passHold=0}else{if(shootHold>0)shootQ=shootHold;shootHold=0}}
function endHalf(){if(!M.demo){snd.whistle(M.half?'full':'half');hush(.6);if(M.half&&M.score[0]>M.score[1]){play('roar',.8,0,1);sing(M.ids[0],.8,0,2.2)}}if(M.demo){newMatch(floor(random()*4),4+floor(random()*4),{demo:1,len:60});return}
  if(M.half===0){scr='half'}else{scr='full';if(M.season)seasonResult();if(M.career)careerResult()}focus=0;uiT=0;inp.reset()}
function secondHalf(){M.half=1;M.t=0;place('kickoff',1,0,0);snapCam();go2('match');snd.whistle('start');nextSong=clock+2}
