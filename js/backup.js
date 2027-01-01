'use strict';
/* ============ save code: copy the save out as text, or load one ============ */
const SAVES=['cfg','season','history'];
const csum=s=>{let h=5381;for(let i=0;i<s.length;i++)h=Math.imul(h,33)^s.charCodeAt(i);return(h>>>0).toString(36)};
function saveCode(){saveCfg();const d={};for(const k of SAVES)d[k]=store.get(k,null);const s=btoa(unescape(encodeURIComponent(JSON.stringify(d))));return'LB1-'+csum(s)+'-'+s}
/* returns the saved data, or null if the code is damaged or not ours */
function readCode(t){try{const m=/^LB1-([a-z0-9]+)-([A-Za-z0-9+/=]+)$/.exec(t.replace(/\s+/g,''));if(!m||csum(m[2])!==m[1])return null;const d=JSON.parse(decodeURIComponent(escape(atob(m[2])))),s=d.season,club=i=>Number.isInteger(i)&&!!T[i];
  if(!d.cfg||typeof d.cfg!=='object'||!DIFF[d.cfg.diff]||!club(d.cfg.team))return null;
  if(s&&!(club(s.me)&&s.rounds.length===7&&s.tab.length===T.length&&s.s.length===5&&s.round>=0&&s.round<=7))return null;
  if(d.history&&!d.history.every(h=>club(h.me)&&h.pos>0))return null;return d}catch(e){return null}}
function loadCode(t){const d=readCode(t);if(!d)return false;for(const k of SAVES)store.set(k,d[k]===undefined||d[k]===null?(k==='history'?[]:null):d[k]);location.reload();return true}
/* a real text box, because phones can only copy and paste in one */
function saveBox(){const o=document.createElement('div');o.id='save';
  o.innerHTML='<div><h1>SAVE CODE</h1><p></p><textarea spellcheck="false" autocapitalize="off" autocomplete="off" autocorrect="off" aria-label="Save code"></textarea><p class="m" role="status"></p><nav><button class="c">COPY</button><button class="l">LOAD A CODE</button><button class="x">CLOSE</button></nav></div>';
  const $=s=>o.querySelector(s),tx=$('textarea'),msg=$('.m'),say2=(t,bad)=>{msg.textContent=t;msg.style.color=bad?'#ff7a70':'#35d24c'},close=()=>{o.remove();cv.focus({preventScroll:true})};let loading=false;
  /* the game cancels touches and keys on the whole page, so keep these to ourselves */
  for(const e of['pointerdown','pointerup','pointermove','touchstart','touchmove','touchend','gesturestart','contextmenu','dblclick','click','keydown','keyup'])o.addEventListener(e,v=>{v.stopPropagation();if(e==='keydown'&&v.key==='Escape')close()});
  $('p').textContent='Copy this code and keep it somewhere safe. To keep your save on an iPhone, use Share, then Add to Home Screen. That app starts empty, so load your code there.';
  tx.value=saveCode();tx.readOnly=true;
  $('.c').onclick=()=>{const old=()=>{tx.focus();tx.select();tx.setSelectionRange(0,tx.value.length);return document.execCommand('copy')},done=k=>say2(k?'COPIED':'SELECT THE TEXT AND COPY IT',!k);
    if(navigator.clipboard&&isSecureContext)navigator.clipboard.writeText(tx.value).then(()=>done(true),()=>done(old()));else done(old())};
  $('.l').onclick=()=>{if(!loading){loading=true;tx.readOnly=false;tx.value='';tx.placeholder='PASTE YOUR CODE HERE';$('.c').remove();$('.l').textContent='REPLACE MY SAVE';$('p').textContent='Loading a code replaces the save on this device.';msg.textContent='';tx.focus()}
    else if(!loadCode(tx.value))say2('THAT CODE IS NOT COMPLETE OR NOT VALID',true)};
  $('.x').onclick=close;document.body.append(o)}
