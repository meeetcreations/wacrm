/* Turns the static night chat cards into a playable night. Without JS the cards stay as they are. */
(()=>{
'use strict';
const sec=document.querySelector('.night'),grid=sec&&sec.querySelector('.cols3');
if(!grid||!('IntersectionObserver' in window))return;
const calm=matchMedia('(prefers-reduced-motion: reduce)').matches;
/* read the sample chats from the page and order them from evening to morning */
const night=t=>{const [,h,m,p]=t.match(/(\d+):(\d+) (AM|PM)/);let v=(+h%12)*60+ +m+(p==='PM'?720:0);return v<720?v+1440:v};
const chats=[...grid.querySelectorAll('.nq')].map(c=>({t:c.querySelector('time').textContent,q:c.querySelector('.m').textContent,a:c.querySelector('.m.o').firstChild.textContent})).sort((a,b)=>night(a.t)-night(b.t));
const last=chats.length-1;
const el=(tag,cls,text)=>{const e=document.createElement(tag);if(cls)e.className=cls;if(text)e.textContent=text;return e};

const ns=el('div','ns');
ns.innerHTML=`<div class="ns-room"><span class="ns-dawn"></span><span class="ns-stars"></span><span class="ns-orb"></span><span class="ns-glow"></span><span class="ns-bar"></span>
<p class="ns-clock"><span></span><small></small></p><p class="ns-say" aria-live="polite"></p>
<button type="button" class="ns-who" aria-label="Say hi to the night-shift robot"><img src="/landing/img/bot-work.webp" width="880" height="640" alt="" loading="lazy"><img src="/landing/img/bot-hello.webp" width="880" height="640" alt="" loading="lazy"></button></div>
<div class="ns-phone"><div class="ns-head">Your WhatsApp<span></span></div><div class="ns-feed" tabindex="0" role="log" aria-label="Sample messages received overnight"></div><div class="ns-foot"><button type="button" class="ns-ok"></button></div></div>
<div class="ns-line"><div class="ns-times" role="group" aria-label="Jump to a time"></div><button type="button" class="ns-play"></button></div>`;
grid.replaceWith(ns);
const $=s=>ns.querySelector(s);
const feed=$('.ns-feed'),ok=$('.ns-ok'),play=$('.ns-play'),say=$('.ns-say'),who=$('.ns-who'),imgs=[...who.querySelectorAll('img')];
const times=chats.map((c,i)=>{const b=el('button','',c.t);b.type='button';b.onclick=()=>{stop();pinned?jump(i):go(i)};$('.ns-times').append(b);return b});

let pinned=false,q=0,step=0,sent=false,timer=0,peekT=0,sayT=0,twitchT=0,visible=false,wanted=!calm;
const morning=()=>step===last;
/* 0 = working on the laptop, 1 = looking at you */
const pose=n=>imgs.forEach((im,i)=>im.classList.toggle('on',i===n));
const speak=(text,ms=2400)=>{clearTimeout(sayT);say.textContent=text;say.classList.add('on');if(ms)sayT=setTimeout(()=>say.classList.remove('on'),ms)};

function item(c,i){
  const d=el('div','ns-item');d.append(el('time','',c.t),el('div','ns-q',c.q),el('div','ns-w','✓ Welcome reply sent'));
  const a=el('div','ns-a'+(sent?' sent':''),c.a);a.append(el('small','',sent?'✓✓ Sent after your OK':'AI draft · waiting for your OK'));d.append(a);return d;
}
function go(i){
  if(i<step)sent=false;
  step=i;
  /* keep messages already on screen so only new ones animate in */
  if(sent||i+1<feed.children.length||!feed.querySelector('.ns-item'))feed.textContent='';
  for(let k=feed.children.length;k<=i;k++)feed.append(item(chats[k],k));
  feed.scrollTo({top:feed.scrollHeight,behavior:calm?'auto':'smooth'});
  render();
  clearTimeout(twitchT);
  if(visible&&!morning())chirp(1.35,.28);
  if(!calm&&!morning()){ns.classList.add('twitch');twitchT=setTimeout(()=>{ns.classList.remove('twitch')},450)}
}
function render(){
  clearTimeout(peekT);ns.classList.remove('peek');
  ns.classList.toggle('morning',morning());
  if(!pinned)ns.style.setProperty('--dawn',morning()?1:(step/last*.25).toFixed(2));
  $('.ns-clock span').textContent=chats[step].t;
  $('.ns-clock small').textContent=morning()?'Good morning!':pinned&&!step?'Scroll to move the night ↓':'You sleep, drafts get ready';
  times.forEach((b,i)=>i===step?b.setAttribute('aria-current','step'):b.removeAttribute('aria-current'));
  const n=step+1;
  $('.ns-head span').textContent=sent?`${n} replies sent`:`${n} draft${n>1?'s':''} waiting`;
  ok.disabled=!morning()||sent;
  ok.textContent=sent?'All sent ✓':morning()?`Approve and send all ${n}`:'Drafts wait until you wake up';
  pose(morning()?1:0);
  if(morning()&&!sent&&visible)chirp(.95,.8);
  if(morning()&&!sent)speak('Good morning! Your drafts are ready.',3200);else say.classList.remove('on');
}
function burst(){
  if(calm)return;
  const room=$('.ns-room');
  ['💛','✅','✨','💬','💛','✅','✨','💬','💛','✨'].forEach((s,i)=>{const b=el('span','ns-burst',s),r=i/10*Math.PI*2;b.style.setProperty('--x',Math.cos(r)*170+'px');b.style.setProperty('--y',Math.sin(r)*130-40+'px');b.setAttribute('aria-hidden','true');room.append(b);setTimeout(()=>b.remove(),1200)});
}
ok.onclick=()=>{stop();if(!morning())return;sent=true;feed.querySelectorAll('.ns-a').forEach(a=>{a.classList.add('sent');a.querySelector('small').textContent='✓✓ Sent after your OK'});render();chirp(1.2,.7);speak('All sent! Have a lovely day.',3200);burst()};
who.onclick=e=>{
  if(e&&!soundOn&&!snd.dataset.off)setSound(true);
  chirp(morning()?1.15:1);
  if(morning()){speak('Hi there! Your inbox is in good hands.');burst();return}
  clearTimeout(peekT);ns.classList.add('peek');pose(1);speak('Psst… I am on it. Sleep well!',1800);
  peekT=setTimeout(()=>{ns.classList.remove('peek');pose(0)},1800);
};
/* a small robot chirp made in the browser, so there is no audio file. Silent until the visitor turns sound on. */
let audio=null,soundOn=false;
const snd=el('button','ns-snd');snd.type='button';
const sndLabel=()=>{snd.textContent=soundOn?'🔊 Sound on':'🔇 Sound off';snd.setAttribute('aria-pressed',soundOn)};
function chirp(pitch=1,len=.45){
  if(!soundOn||!audio)return;
  [[0,620,930],[len*.42,830,1320]].forEach(([at,from,to])=>{
    const t=audio.currentTime+at,o=audio.createOscillator(),g=audio.createGain(),d=len*.5;
    o.type='triangle';o.frequency.setValueAtTime(from*pitch,t);o.frequency.exponentialRampToValueAtTime(to*pitch,t+d*.7);
    g.gain.setValueAtTime(.0001,t);g.gain.exponentialRampToValueAtTime(.18,t+.025);g.gain.exponentialRampToValueAtTime(.0001,t+d);
    o.connect(g);g.connect(audio.destination);o.start(t);o.stop(t+d+.02);
  });
}
function setSound(on){
  const AC=window.AudioContext||window.webkitAudioContext;if(!AC)return;
  soundOn=on;if(on){audio=audio||new AC();audio.resume()}sndLabel();
}
snd.onclick=()=>{setSound(!soundOn);snd.dataset.off=soundOn?'':'1';chirp()};
sndLabel();$('.ns-room').append(snd);

/* mouse: lean, glow and a peek on hover */
const room=$('.ns-room');
if(!calm&&matchMedia('(hover: hover) and (pointer: fine)').matches){
  sec.addEventListener('pointermove',e=>{const r=room.getBoundingClientRect(),c=v=>Math.max(-1,Math.min(1,v));
    ns.style.setProperty('--mx',c((e.clientX-r.left-r.width/2)/(r.width/2)).toFixed(3));ns.style.setProperty('--my',c((e.clientY-r.top-r.height/2)/(r.height/2)).toFixed(3));
    room.style.setProperty('--px',e.clientX-r.left+'px');room.style.setProperty('--py',e.clientY-r.top+'px')});
  sec.addEventListener('pointerleave',()=>{ns.style.setProperty('--mx',0);ns.style.setProperty('--my',0)});
  who.addEventListener('pointerenter',()=>{if(!morning()&&!ns.classList.contains('peek'))who.onclick()});
}
/* scroll: five stretches of night, then morning holds so the drafts can be approved */
const STEP=.15,WAKE=last*STEP;
const span=()=>sec.offsetHeight-innerHeight;
function onScroll(){
  if(!pinned)return;
  q=Math.max(0,Math.min(1,-sec.getBoundingClientRect().top/span()));
  ns.style.setProperty('--q',q.toFixed(3));
  ns.style.setProperty('--dawn',(q>=WAKE?1:Math.max(0,(q-.3)/(WAKE-.3))*.55).toFixed(3));
  const i=q>=WAKE-.001?last:Math.floor(q/STEP+.001);
  if(i!==step)go(i);
}
function jump(i){scrollTo({top:sec.getBoundingClientRect().top+scrollY+span()*(i===last?WAKE+.08:i*STEP+.04),behavior:'smooth'})}
function size(){
  const want=!calm&&innerHeight>=560;
  if(want!==pinned){pinned=want;sec.classList.toggle('pinned',pinned);if(pinned){stop()}else{wanted=!calm}render();tick()}
  onScroll();
}
addEventListener('scroll',onScroll,{passive:true});addEventListener('resize',size);
const label=()=>{play.textContent=wanted?'❚❚ Pause':morning()?'↻ Replay':'▶ Play'};
function tick(){clearTimeout(timer);label();if(pinned||!wanted||!visible)return;timer=setTimeout(()=>{if(morning()){wanted=false}else go(step+1);tick()},2400)}
function stop(){wanted=false;clearTimeout(timer);queueMicrotask(label)}
play.onclick=()=>{if(wanted){stop();return}if(morning()){sent=false;feed.textContent='';go(0)}wanted=true;tick()};

go(calm?last:0);label();size();
new IntersectionObserver(e=>{visible=e[e.length-1].isIntersecting;tick()},{threshold:.25}).observe(ns);
})();
