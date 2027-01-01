'use strict';
/* ============ clubs (all invented) ============ */
const STN=['PACE','SHOOTING','PASSING','TACKLING','KEEPER'];
const T=[
 {n:'HARBOUR CITY',c:'HAR',s:[3,3,4,3,3],k:['#1f5fd0','#f6f4ea','halves','#f6f4ea','#1f5fd0'],a:['#f0a030','#f0a030','plain','#1b1d30','#f0a030']},
 {n:'REDMOOR',c:'RED',s:[4,3,3,4,3],k:['#d8282c','#f6f4ea','plain','#f6f4ea','#d8282c'],a:['#f6f4ea','#1b1d30','hoops','#1b1d30','#f6f4ea']},
 {n:'IRONVALE',c:'IRO',s:[2,3,3,5,4],k:['#f2b318','#1b1d30','stripes','#1b1d30','#1b1d30'],a:['#6fd0e8','#6fd0e8','plain','#f6f4ea','#6fd0e8']},
 {n:'SOLMARE',c:'SOL',s:[4,4,4,2,2],k:['#f7e04a','#2a48c8','sash','#2a48c8','#f7e04a'],a:['#7a2bbd','#f7e04a','sash','#7a2bbd','#7a2bbd']},
 {n:'VERDANE',c:'VER',s:[3,3,5,3,2],k:['#149a5c','#f6f4ea','hoops','#f6f4ea','#f6f4ea'],a:['#2b2b3c','#f058a8','stripes','#2b2b3c','#2b2b3c']},
 {n:'KINGSBRIDGE',c:'KIN',s:[3,5,3,2,4],k:['#6a2fb8','#6a2fb8','plain','#f6f4ea','#6a2fb8'],a:['#c8f05a','#c8f05a','plain','#1b1d30','#c8f05a']},
 {n:'OLD QUARTER',c:'OLD',s:[2,4,4,3,4],k:['#8a1c3c','#8fd4f0','halves','#8fd4f0','#8a1c3c'],a:['#f6f4ea','#8a1c3c','sash','#8a1c3c','#f6f4ea']},
 {n:'NORTHGATE',c:'NOR',s:[5,3,2,3,3],k:['#f6f4ea','#22232f','stripes','#22232f','#22232f'],a:['#e8502c','#e8502c','plain','#e8502c','#e8502c']}
];
const NAMES='BERG COSTA DRITAN FALK GREY HALVOR IVERS JANNEK KODRA LUND MARIN NOVAK ORSINI PEREZ QUIST ROLAND SANTO TOMAS URBAN VARGA WELLS XAVIER YILMAZ ZORIC ALBA BLACK CONTI DUARTE ELMAS FERRO GOSK HOLM ILIC JUNO KELLER LEKA MOREAU NIELS OKORO PAVEL ROWE SILVA TEMPLE UGARTE VIDAR WARD ABEL BASHIR CRUZ DELACROIX EKDAL FARAH GARDNER HASSAN ISAK JOVAN'.split(' ');
T.forEach((t,i)=>t.pl=Array.from({length:7},(_,j)=>NAMES[(i*7+j)%NAMES.length]));
/* squads: 22 players a club. 0-6 start today, 0-10 are the eleven (4-4-2), the rest is the bench */
const NUM=[1,4,5,8,7,11,9,2,3,6,10,12,14,15,16,17,18,19,20,21,22,13];
const SQPOS='GK DF DF MF MF MF FW DF DF MF FW GK DF DF DF MF MF MF MF FW FW GK'.split(' ');
const NAMES2='AALTO ADLER AMADI ANDOR ARCO ASKEW BAKKE BALOGH BANKOLE BARDEM BEKIM BELLAMY BIRCH BODNAR BOLT BRANDT BRENNAN CABRAL CALLOW CASSAR CERNY CHIDI CLEGG CORVO CRANE DACOSTA DAHL DEMIR DOLAN DRAGAN DUNMORE EBERT EDEN ELEZI ENGEL ESPINO FABIAN FENWICK FINCH FONTANA FROST GALLO GARZA GASHI GENTRY GILES GORAN GRAVES GUERRA HAAS HADDAD HALE HARGROVE HEIKKI HOXHA HUXLEY IBARRA IDOWU INGRAM IVANOV JARVI JENSEN JURIC KAMARA KASPER KEITA KIRBY KOVAC KRASNIQI LANG LARKIN LEITNER LOMBARD LORENZ MACKAY MALIK MARSH MBEKI MENDEZ MERIT MOLNAR MORINA NAGY NASH NDIAYE NEMEC NORDIN ODUYA OLSEN ORTEGA OSMANI PALMA PASCAL PEMBER PETROV PIRES POLLARD QUINTO RADEK RAMOS REDA RIVAS RUSSO SABRI SALO SATO SHEHU SOUSA STRAND TAHIRI TANAKA THORNE TORRES TREVOR USMAN VALLE VEGA VOSS WINTER ZANE'.split(' ');
/* changes to the club's stats (pace, shooting, passing, tackling). The six starting outfielders add up to zero, so teams keep their strength */
const SQOFF=[[0,-1,0,1],[-1,-1,0,1],[0,0,1,0],[1,0,0,-1],[0,1,0,0],[0,1,-1,-1]],SQPOFF={DF:[0,-1,0,1],MF:[0,0,1,0],FW:[1,1,-1,-1]};
const rng=s=>()=>{s=s+0x6D2B79F5|0;let t=Math.imul(s^s>>>15,1|s);t=t+Math.imul(t^t>>>7,61|t)^t;return((t^t>>>14)>>>0)/4294967296};
/* nm(j) and look(j) give player j a name and a face */
function mkSquad(t,sd,nm,look){const r=rng(sd),st=v=>clamp(v,1,7),q=SQPOS.map((pos,j)=>{const gk=pos==='GK',drop=j<11?0:r()<.55?-1:0;
    const s=gk?[t.s[0],1,t.s[2],t.s[3],st(t.s[4]+(j?-1-(r()<.4):0))]:[...(j<7?SQOFF[j-1]:SQPOFF[pos]).map((o,k)=>st(t.s[k]+o+drop+(j<7?0:floor(r()*3)-1))),1];
    return{n:nm(j),num:NUM[j],pos,s,seed:look(j)}});
  for(let n=0;n<6;n++){const a=q[1+floor(r()*6)],b=q[1+floor(r()*6)],k=floor(r()*4);if(a!==b&&a.s[k]<6&&b.s[k]>1){a.s[k]++;b.s[k]--}}
  return q}
T.forEach((t,i)=>t.sq=mkSquad(t,i*97+5,j=>j<7?t.pl[j]:NAMES2[i*15+j-7],j=>j<7?i*7+j+1:60+i*22+j));
/* the eight clubs above are fixed. T[OWN] is the player's own club in Career, when there is one (career.js) */
const OWN=T.length;
const NAMES3='ABBOTT AGOLLI ALDER ANTAL ARDEN BARLOW BASHA BECKER BERISHA BLOOM BORG CASTRO COLE CORTEZ DERVIN DOBRE DRAKE DUKA EKON ENDO FARROW FERRARO FLORES GREER GRIMA HANSEN HARTE HOLT HUBER IBE ILIR JACKS KANE KELMENDI KLEIN KOSTA LAMB LEONI LUMI LUNA MANU MERCER MICHEL MURATI NOLAN NORTH OAKES OKAFOR PACE PERRIN PLAKU POPOV PRIFTI QUINN REYES RIBERA ROSSI SANTANA SHALA SHAW SILA STEIN STONE TOSKA UKAJ VARELA VIDAL VOLKOV WEBB WOLF YATES YORK ZEKA ZOLA'.split(' ');
/* 0-5 stars in halves, from the stats that matter in that position */
const STW={GK:[0,0,1,0,5],DF:[2,0,1,4,0],MF:[2,1,4,1,0],FW:[2,4,1,0,0]};
/* how good p is in a position, 1 to 7. Leave pos out for the player's own */
const rate=(p,pos=p.pos)=>{const w=STW[pos];return p.s.reduce((a,v,k)=>a+v*w[k],0)/w.reduce((a,v)=>a+v)},stars=(p,pos)=>round(rate(p,pos)/7*10)/2;
const SKIN=['#f2c8a0','#e0a878','#b87848','#8a5230','#5c3620'].map(C),HAIR=['#2a1c18','#5a3418','#d8a840','#1a1a22','#a04820','#d0d0d8'].map(C);
const cdist=(a,b)=>{const x=C(a),y=C(b);return abs((x&255)-(y&255))+abs((x>>8&255)-(y>>8&255))+abs((x>>16&255)-(y>>16&255))};
