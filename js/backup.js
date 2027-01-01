'use strict';
/* ============ save code: copy the save out as text, or load one ============ */
const SAVES=['cfg','season','history','career'];
const csum=s=>{let h=5381;for(let i=0;i<s.length;i++)h=Math.imul(h,33)^s.charCodeAt(i);return(h>>>0).toString(36)};
function saveCode(){saveCfg();const d={};for(const k of SAVES)d[k]=store.get(k,null);const s=btoa(unescape(encodeURIComponent(JSON.stringify(d))));return'LB1-'+csum(s)+'-'+s}
/* returns the saved data, or null if the code is damaged or not ours */
function readCode(t){try{const m=/^LB1-([a-z0-9]+)-([A-Za-z0-9+/=]+)$/.exec(t.replace(/\s+/g,''));if(!m||csum(m[2])!==m[1])return null;const d=JSON.parse(decodeURIComponent(escape(atob(m[2]))));
  if(!d.cfg||typeof d.cfg!=='object'||!isInt(d.cfg.diff,0,2)||!isInt(d.cfg.team,0,OWN-1))return null;
  for(const[k,ok]of[['season',okSeason],['history',okHist],['career',okCareer]])if(d[k]!==null&&d[k]!==undefined&&!isSave(ok,d[k]))return null;return d}catch(e){return null}}
function loadCode(t){const d=readCode(t);if(!d)return false;for(const k of SAVES)store.set(k,d[k]===undefined||d[k]===null?(k==='history'?[]:null):d[k]);location.reload();return true}
/* a real text box, because phones can only copy and paste in one */
function dialog(html){const was=document.getElementById('save');if(was)was.remove();const o=document.createElement('div');o.id='save';o.innerHTML='<div>'+html+'</div>';
  const $=s=>o.querySelector(s),close=()=>{o.remove();cv.focus({preventScroll:true})};
  /* the game cancels touches and keys on the whole page, so keep these to ourselves */
  for(const e of['pointerdown','pointerup','pointermove','touchstart','touchmove','touchend','gesturestart','contextmenu','dblclick','click','keydown','keyup'])o.addEventListener(e,v=>{v.stopPropagation();if(e==='keydown'&&v.key==='Escape')close()});
  for(const k in keys)keys[k]=false;$('.x').onclick=close;document.body.append(o);
  return{$,close,say:(t,bad)=>{$('.m').textContent=t;$('.m').style.color=bad?'#ff7a70':'#35d24c'}}}
/* ask for a club name, then call done(name) */
function nameBox(v,done){const{$,close,say}=dialog('<h1>CLUB NAME</h1><p>Up to 12 letters, numbers or spaces.</p><input maxlength="24" autocomplete="off" autocorrect="off" autocapitalize="characters" spellcheck="false" enterkeyhint="done" aria-label="Club name"><p class="m" role="status"></p><nav><button class="c">OK</button><button class="x">CANCEL</button></nav>'),i=$('input');
  const ok=()=>{const n=cleanName(i.value),e=nameError(n);if(e)return say(e,true);close();done(n)};
  i.value=v;i.oninput=()=>{const n=cleanName(i.value);say(n&&n!==i.value.toUpperCase().trim()?'WILL BE: '+n:'')};i.onkeydown=e=>{if(e.key==='Enter'){e.preventDefault();ok()}};$('.c').onclick=ok;i.focus()}
function saveBox(){const{$,say:say2}=dialog('<h1>SAVE CODE</h1><p></p><textarea spellcheck="false" autocapitalize="off" autocomplete="off" autocorrect="off" aria-label="Save code"></textarea><p class="m" role="status"></p><nav><button class="c">COPY</button><button class="l">LOAD A CODE</button><button class="x">CLOSE</button></nav>'),tx=$('textarea'),msg=$('.m');let loading=false;
  $('p').textContent='Copy this code and keep it somewhere safe. To keep your save on an iPhone, use Share, then Add to Home Screen. That app starts empty, so load your code there.';
  tx.value=saveCode();tx.readOnly=true;
  $('.c').onclick=()=>{const old=()=>{tx.focus();tx.select();tx.setSelectionRange(0,tx.value.length);return document.execCommand('copy')},done=k=>say2(k?'COPIED':'SELECT THE TEXT AND COPY IT',!k);
    if(navigator.clipboard&&isSecureContext)navigator.clipboard.writeText(tx.value).then(()=>done(true),()=>done(old()));else done(old())};
  $('.l').onclick=()=>{if(!loading){loading=true;tx.readOnly=false;tx.value='';tx.placeholder='PASTE YOUR CODE HERE';$('.c').remove();$('.l').textContent='REPLACE MY SAVE';$('p').textContent='Loading a code replaces the save on this device.';msg.textContent='';tx.focus()}
    else if(!loadCode(tx.value))say2('THAT CODE IS NOT COMPLETE OR NOT VALID',true)};}
