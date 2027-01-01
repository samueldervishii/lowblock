'use strict';
/* ============ career: the player's own club, kept in T[OWN] ============ */
const KITC=[['WHITE','#f6f4ea'],['SILVER','#a8aebf'],['BLACK','#22232f'],['NAVY','#1c2c6e'],['BLUE','#1f5fd0'],['SKY','#6fd0e8'],['TEAL','#128a8a'],['GREEN','#149a5c'],['LIME','#c8f05a'],['YELLOW','#f7e04a'],['GOLD','#f2b318'],['ORANGE','#f0802a'],['RED','#d8282c'],['WINE','#8a1c3c'],['PINK','#f058a8'],['PURPLE','#6a2fb8'],['BROWN','#7a4a2c']],KITP=['plain','stripes','hoops','halves','sash'];
let CA=store.get('career',null);
const saveCareer=()=>store.set('career',CA);
/* put the saved club where the match and the screens can find it */
function mountClub(){if(!CA){T.length=OWN;return}const k=CA.k;T[OWN]={n:CA.n,c:CA.c,k,a:k,sq:CA.sq,pl:CA.sq.map(p=>p.n),s:[0,1,2,3,4].map(i=>i===4?CA.sq[0].s[4]:round(CA.sq.slice(1,7).reduce((a,p)=>a+p.s[i],0)/6))};pLooks.clear();busts.clear()}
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
function careerResult(){if(M.counted||!CA)return;M.counted=true;const r=CA.rec,[x,y]=M.score;r.f+=x;r.a+=y;x>y?r.w++:x<y?r.l++:r.d++;saveCareer()}
/* is a loaded career complete enough to play with? */
const okCareer=c=>{const int=(v,a,b)=>Number.isInteger(v)&&v>=a&&v<=b,hex=h=>/^#[0-9a-f]{6}$/.test(h);
  return c.n===cleanName(c.n)&&!nameError(c.n)&&/^[A-Z0-9]{3}$/.test(c.c)&&c.k.length===5&&[0,1,3,4].every(i=>hex(c.k[i]))&&KITP.includes(c.k[2])&&c.sq.length===22&&c.sq.every(p=>/^[A-Z]{2,9}$/.test(p.n)&&int(p.num,1,99)&&!!STW[p.pos]&&int(p.seed,0,1e6)&&p.s.length===5&&p.s.every(v=>int(v,1,7)))&&['w','d','l','f','a'].every(q=>int(c.rec[q],0,1e6))};
