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
const NUM=[1,4,5,8,7,11,9];
const SKIN=['#f2c8a0','#e0a878','#b87848','#8a5230','#5c3620'].map(C),HAIR=['#2a1c18','#5a3418','#d8a840','#1a1a22','#a04820','#d0d0d8'].map(C);
const cdist=(a,b)=>{const x=C(a),y=C(b);return abs((x&255)-(y&255))+abs((x>>8&255)-(y>>8&255))+abs((x>>16&255)-(y>>16&255))};
