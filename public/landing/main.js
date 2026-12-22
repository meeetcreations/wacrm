(()=>{
'use strict';
const $=s=>document.querySelector(s),$$=s=>[...document.querySelectorAll(s)];
const calm=matchMedia('(prefers-reduced-motion: reduce)').matches;
const cl=(v,a=0,b=1)=>Math.max(a,Math.min(b,v));
/* run cb(visible) when an element enters or leaves the screen */
const watch=(el,cb,threshold=0)=>new IntersectionObserver(e=>cb(e[e.length-1].isIntersecting),{threshold}).observe(el);
const once=(el,cb,threshold=0)=>{const o=new IntersectionObserver(e=>{if(e.some(x=>x.isIntersecting)){o.disconnect();cb()}},{threshold});o.observe(el)};

/* shared images: each is embedded once in the HTML */
const logo=$('nav .logo').src,icon=$('link[rel=icon]').href;
$$('img[data-fav]').forEach(e=>e.src=icon);
$('#clogo').src=logo;$('#flogo').setAttribute('href',logo);

/* mobile menu */
const menu=$('.menu');
$$('.menu a').forEach(a=>a.addEventListener('click',()=>menu.open=false));
document.addEventListener('click',e=>{if(!menu.contains(e.target))menu.open=false});
document.addEventListener('keydown',e=>{if(e.key==='Escape'&&menu.open){menu.open=false;menu.querySelector('summary').focus()}});

/* hero ribbon: moves only while on screen */
(()=>{const f=$('#fs'),t1=$('#t1'),t2=$('#t2'),narrow=matchMedia('(max-width:960px)');
 const view=()=>f.setAttribute('viewBox',narrow.matches?'0 150 1440 180':'0 40 1440 300');view();narrow.addEventListener('change',view);
 t1.textContent='what are your fees?  ·  when does the next batch start?  ·  can I visit tomorrow?  ·  please share the price  ·  '.repeat(8);
 t2.textContent='NEW LEAD ✦ FEES ASKED ✦ REPLY SENT ✦ DEMO BOOKED ✦ FOLLOW-UP SET ✦ '.repeat(8);
 document.fonts.ready.then(()=>{const w1=t1.getComputedTextLength()/8,w2=t2.getComputedTextLength()/8;let off=0,last=0,on=false,id=0;
  const draw=()=>{t1.setAttribute('startOffset',(off%w1)-w1);t2.setAttribute('startOffset',(off%w2)-w2)};
  const frame=n=>{off+=Math.min(50,n-(last||n))*.045;last=n;draw();id=on?requestAnimationFrame(frame):0};
  draw();if(!calm)watch(f,v=>{on=v;last=0;if(v&&!id)id=requestAnimationFrame(frame)})})})();

/* scroll reveals */
if(!calm){document.documentElement.classList.add('js');$$('.rv').forEach(e=>once(e,()=>e.classList.add('in'),.12))}

/* enquiry simulator: one clock drives everything, so it can be dragged */
const xs=$('#morph'),xq=$('#xq'),xr=$('#xr'),xb=$('#xplay');let xt=0,xl=0,xon=!calm,xin=false,xtext='What are the fees?',xtyped=true;
const xans=q=>/fee|price|cost|charge/i.test(q)?'Hi Priya, sharing our fee details now. Shall I book a free demo for you?':/visit|come|demo|slot|book/i.test(q)?'Hi Priya, yes. Does 4 PM tomorrow suit you?':'Hi Priya, thanks for asking. Can I call you tomorrow with the details?';
function xdraw(){const t=xt;
 if(xtyped&&document.activeElement!==xq)xq.value=xtext.slice(0,Math.ceil(xtext.length*cl(t/.22)));
 const a=xans(xtext);$('#xm1').textContent=xtext;$('#xqq').textContent=xtext;$('#xm3').textContent=a;$('#xd').textContent=a.slice(0,Math.ceil(a.length*cl((t-.55)/.12)));
 $('#xok').textContent=t>=.72?'Sent by your team':'Waiting for review';
 xs.querySelectorAll('[data-x]').forEach(e=>e.classList.toggle('in',t>=+e.dataset.x));
 xs.querySelectorAll('[data-on2]').forEach(e=>e.classList.toggle('on',t>=+e.dataset.on2));
 xs.querySelectorAll('[data-t]').forEach(e=>e.classList.toggle('in',t>=+e.dataset.t));
 $('#xmin').textContent=Math.round(cl((t-.26)/.62)*5);
 xr.value=t*1000;xr.style.setProperty('--p',t*100+'%');
 const playing=xon&&t<1;xb.textContent=playing?'❚❚':t>=1?'↻':'▶';xb.setAttribute('aria-label',playing?'Pause':t>=1?'Replay':'Play')}
function xrun(n){const d=xl?Math.min(80,n-xl):0;xl=n;if(xon&&xin&&xt<1){xt=Math.min(1,xt+d/11000);xdraw()}requestAnimationFrame(xrun)}
function xsend(q){q=q.trim();if(!q){xq.focus();return}xtext=q;xq.value=q;xtyped=false;xq.blur();xt=calm?1:.24;xon=!calm;xdraw();if(matchMedia('(max-width:700px)').matches)$('.xphone').scrollIntoView({block:'center',behavior:calm?'auto':'smooth'})}
$('#xf').onsubmit=e=>{e.preventDefault();xsend(xq.value)};
xq.onfocus=()=>{xon=false;xtyped=false;xq.select();xdraw()};
xq.onkeydown=e=>{if(e.key==='Enter'&&!e.shiftKey){e.preventDefault();xsend(xq.value)}};
$$('.xchips button').forEach(b=>b.onclick=()=>xsend(b.textContent));
xr.oninput=()=>{xon=false;xt=xr.value/1000;xdraw()};
xb.onclick=()=>{if(xt>=1){xt=0;xtyped=true;xon=true}else xon=!xon;xdraw()};
if(calm)xt=1;xdraw();
watch(xs.querySelector('.xwin'),v=>xin=v,.1);requestAnimationFrame(xrun);


/* four-step story: autoplays on screen, can be paused or picked */
const chk=(t,at)=>`<div class="li" data-at="${at}"><u>✓</u>${t}</div>`,sw=(t,at)=>`<div class="li sw"><span>${t}</span><s data-on="${at}"></s></div>`;
const S=[
["Connect your number","We connect your business number to the official WhatsApp Business API and verify your business profile with Meta.",'<p class="cap">Connecting your number</p>'+chk('Business number added',.08)+chk('WhatsApp Business API linked',.3)+chk('Profile verified with Meta',.52)+'<div class="meter"><i></i></div><div class="tag" data-at=".72">Ready for messages</div>'],
["We set it up","Inbox, pipeline stages, welcome reply and follow-up automation are configured, and your team is trained.",'<p class="cap">Your workspace</p>'+sw('Shared team inbox',.1)+sw('Pipeline stages',.28)+sw('Welcome reply',.46)+sw('Follow-up automation',.64)+'<div class="tag" data-at=".8">Team trained</div>'],
["Leads get answered","Every enquiry gets an instant welcome reply and enters your pipeline.",'<div class="m" data-at=".06">Hi, what are the fees for the A1 batch?</div><div class="typing" data-at=".2" data-until=".4"><i></i><i></i><i></i></div><div class="m o" data-at=".4">Hello Priya, the A1 batch starts Monday, 7–8 PM, fee ₹25,000. Would you like a free demo class tomorrow?</div><div class="m" data-at=".62">Yes, tomorrow evening works.</div><div class="tag" data-at=".76">Demo booked</div>'],
["Follow up to sale","Quiet leads get a polite reminder automatically.",'<div class="m o" data-at=".06">Hello Priya, a gentle reminder about your demo class this evening.</div><div class="m" data-at=".26">Confirmed. See you there.</div><p class="cap" data-at=".4">Priya’s pipeline</p>'+chk('New lead',.46)+chk('Demo booked',.58)+chk('Enrolled',.74)+'<div class="tag" data-at=".82">Sale closed</div>']];
(()=>{const story=$('#story'),chat=$('#chat'),btns=$$('#steps button'),pause=$('#spause'),ghost=$('#ghost');
 let cur=-1,t=0,last=0,on=false,paused=calm;
 const step=i=>{if(i===cur)return;cur=i;btns.forEach((b,j)=>{b.classList.toggle('a',i===j);b.setAttribute('aria-current',i===j?'step':'false')});$('#cn').textContent='0'+(i+1);$('#ch').textContent=S[i][0];$('#cp').textContent=S[i][1];chat.innerHTML=S[i][2]};
 const show=p=>{chat.querySelectorAll('[data-at]').forEach(e=>e.classList.toggle('off',p<+e.dataset.at||!!(e.dataset.until&&p>=+e.dataset.until)));
  chat.querySelectorAll('[data-on]').forEach(e=>e.classList.toggle('on',p>=+e.dataset.on));const m=chat.querySelector('.meter i');if(m)m.style.transform=`scaleX(${p})`};
 const label=()=>{pause.textContent=paused?'Play':'Pause';pause.setAttribute('aria-pressed',paused)};
 pause.onclick=()=>{paused=!paused;label()};
 btns.forEach((b,i)=>b.onclick=()=>{t=i;paused=true;label();step(i);show(1)});
 step(0);show(calm?1:0);label();
 watch(story,v=>on=v,.15);
 const run=n=>{const d=Math.min(80,n-(last||n));last=n;if(on&&!paused){t=(t+d/3600)%4;const i=Math.floor(t);step(i);show(cl((t-i)/.7));ghost.style.strokeDashoffset=1-(t/4)}requestAnimationFrame(run)};
 requestAnimationFrame(run)})();

/* pick-your-business demo */
const B=[["Coaching institute", [["What are the fees?", "The A1 batch fee is ₹25,000. Would you like a free demo class?"], ["When is the next batch?", "It starts Monday, 7 PM. Shall I hold a demo seat for you?"], ["Can I visit tomorrow?", "Yes. Does 4 PM suit you?"]]], ["Immigration consultancy", [["Can I apply for a study visa?", "Happy to help. Which country and course are you looking at?"], ["Which documents do I need?", "It depends on the country. A counsellor can share your checklist."], ["Can I book counselling?", "Sure. Is tomorrow at 12 PM good for you?"]]], ["Clinic", [["Is there a slot tomorrow?", "We have 11:30 AM and 5 PM. Which suits you?"], ["What are your timings?", "We are open Monday to Saturday, 10 AM to 7 PM."], ["Where are you located?", "Sharing our location now. Would you like to book a visit?"]]], ["Salon", [["What does a haircut cost?", "Here is our price list. Shall I book a slot for you?"], ["Are you free on Saturday?", "We have 2 PM and 6 PM. Which one works?"], ["Any offers this week?", "Yes, I am sharing this week’s offers with you."]]], ["Property dealer", [["Is the 3 BHK still available?", "Yes. Would you like a site visit this weekend?"], ["What is the price?", "Sharing the price sheet. What budget do you have in mind?"], ["Can you send photos?", "Sending them now. Shall I arrange a visit?"]]], ["Gym", [["What are your monthly plans?", "Sharing our plans now. Would you like a free trial?"], ["What time do you open?", "We open at 6 AM. Morning or evening trial?"], ["Is a trainer available?", "Yes. Shall I book a session with a trainer?"]]], ["Travel agency", [["Do you have Goa packages?", "Yes. How many people and which dates?"], ["Can I get a quote?", "Sure. Share your destination and travel month."], ["Do you book flights too?", "Yes. Where are you flying from?"]]], ["Retail store", [["Is this item in stock?", "Let me check. Which size or colour do you need?"], ["Do you deliver?", "Please share your area and our team will confirm."], ["Can I see new arrivals?", "Sharing the latest catalogue now."]]]];
(()=>{const log=$('#log'),stg=$$('#stages span'),qs=$('#qs'),tabs=$$('#tabs button');let timers=[],busy=false;
 const add=(c,text)=>{const d=document.createElement('div');d.className=c;d.textContent=text;log.appendChild(d);log.scrollTop=log.scrollHeight;return d};
 const later=(f,ms)=>timers.push(setTimeout(f,calm?0:ms));
 const reset=()=>stg.forEach(x=>x.classList.remove('on'));
 const ask=(b,q,r)=>{if(busy)return;busy=true;b.classList.add('done');reset();add('m',q);stg[0].classList.add('on');
  const t=add('typing','');t.innerHTML='<i></i><i></i><i></i>';
  later(()=>{t.remove();add('m o',r);stg[1].classList.add('on')},900);later(()=>{stg[2].classList.add('on');busy=false},1500)};
 const pick=i=>{timers.forEach(clearTimeout);timers=[];busy=false;reset();$('#bn').textContent=B[i][0];log.innerHTML='';add('m o','Hello! How can we help you today?');
  tabs.forEach((x,j)=>x.setAttribute('aria-pressed',i===j));
  qs.replaceChildren(...B[i][1].map(([q,r])=>{const b=document.createElement('button');b.type='button';b.textContent=q;b.onclick=()=>ask(b,q,r);return b}))};
 tabs.forEach((b,i)=>b.onclick=()=>pick(i));pick(0);
 once(log,()=>{if(!qs.querySelector('.done'))qs.firstChild.click()},.6)})();

/* business deck: pinned while scroll walks through every card */
(()=>{const sec=$('.flows'),deck=$('#deck'),cards=$$('.fc'),names=$$('#dnames button'),count=$('#dcount'),box=$('#dnames'),N=cards.length;
 let pinned=false,f=0,tf=0,p=1,tp=1,at=-1,raf=0,scale=1,sx=null,moved=false;
 const place=()=>{const w=deck.clientWidth,cw=cards[0].offsetWidth,gap=w<700?Math.max(26,(w-cw)/4):Math.min(170,(w-cw-60)/6.4),h=N/2;
  cards.forEach((c,i)=>{const d=((i-f+h)%N+N)%N-h,k=Math.abs(d),m=Math.min(k,1),s=Math.sign(d);
   c.style.transform=`translate3d(calc(-50% + ${(d*(gap*p+3))*scale}px),${k*k*4*p}px,${(60*(1-m)-85*k*m)*p-k*2}px) rotateY(${-s*Math.min(k,3)*11*p}deg) rotateZ(${d*(2.2*p+1.2*(1-p))}deg) scale(${scale})`;
   c.style.zIndex=100-Math.round(k*20);c.style.opacity=cl(4-k);c.style.pointerEvents=k>3.5?'none':''});
  const now=((Math.round(f)%N)+N)%N;
  cards.forEach((c,i)=>{const on=i===now&&p>.6;c.classList.toggle('front',on);c.setAttribute('aria-current',i===now?'true':'false')});
  if(now!==at){at=now;count.textContent=`0${at+1} / 0${N}`;names.forEach((b,i)=>b.setAttribute('aria-pressed',i===at));box.scrollLeft=names[at].offsetLeft-box.clientWidth/2+names[at].offsetWidth/2}};
 const tick=()=>{f+=(tf-f)*(calm?1:.2);p+=(tp-p)*(calm?1:.2);const done=Math.abs(tf-f)<.002&&Math.abs(tp-p)<.002;if(done){f=tf;p=tp}place();raf=done?0:requestAnimationFrame(tick)};
 const run=()=>{if(!raf)raf=requestAnimationFrame(tick)};
 const span=()=>sec.offsetHeight-innerHeight;
 const onScroll=()=>{if(!pinned)return;const top=sec.getBoundingClientRect().top;tp=cl((innerHeight*.9-top)/(innerHeight*.75));
  tf=cl((-top/span()-.03)/.86)*(N-1);run()};
 const size=()=>{pinned=!calm&&innerHeight>=560;sec.classList.toggle('pinned',pinned);
  const h=cards[0].offsetHeight;scale=1;
  if(pinned){const stage=sec.firstElementChild,cs=getComputedStyle(stage),other=[...stage.children].filter(x=>x!==deck).reduce((a,x)=>a+x.offsetHeight,0);
   scale=cl((innerHeight-parseFloat(cs.paddingTop)-parseFloat(cs.paddingBottom)-other-24)/(h+30),.55,1)}
  deck.style.height=Math.round((h+40)*scale)+'px';if(pinned)onScroll();else{tp=p=1;run()}place()};
 /* every control moves the page to that card's scroll position */
 const go=i=>{i=pinned?cl(i,0,N-1):(i+N)%N;if(pinned)scrollTo({top:sec.getBoundingClientRect().top+scrollY+(.03+i/(N-1)*.86)*span()+1,behavior:'smooth'});else{const c=((tf%N)+N)%N;let d=i-c;if(d>N/2)d-=N;if(d<-N/2)d+=N;tf+=d;run()}};
 addEventListener('scroll',onScroll,{passive:true});addEventListener('resize',size);
 cards.forEach((c,i)=>c.onclick=()=>{if(!moved)go(i)});
 names.forEach((b,i)=>b.onclick=()=>go(i));
 $('#dprev').onclick=()=>go(at-1);$('#dnext').onclick=()=>go(at+1);
 deck.onkeydown=e=>{const k=e.key==='ArrowRight'?1:e.key==='ArrowLeft'?-1:0;if(k){e.preventDefault();go(at+k)}};
 deck.onpointerdown=e=>{sx=e.clientX;moved=false};
 deck.onpointerup=e=>{if(sx===null)return;const d=e.clientX-sx;sx=null;if(Math.abs(d)>40){moved=true;go(at+(d<0?1:-1))}};
 deck.onpointercancel=()=>sx=null;
 document.fonts.ready.then(size);size()})();

/* pointer glow and tilt, mouse only */
if(!calm&&matchMedia('(hover:hover) and (pointer:fine)').matches)$$('.card,.price,.nq,.demo').forEach(c=>{c.classList.add('glow');
 c.addEventListener('pointermove',e=>{const r=c.getBoundingClientRect(),x=(e.clientX-r.left)/r.width,y=(e.clientY-r.top)/r.height;c.style.setProperty('--mx',x*100+'%');c.style.setProperty('--my',y*100+'%');
  if(c.matches('.card,.price'))c.style.transform=`perspective(900px) rotateX(${(.5-y)*4}deg) rotateY(${(x-.5)*5}deg) translateY(-4px)`});
 c.addEventListener('pointerleave',()=>c.style.transform='')});

/* footer wordmark */
(()=>{const g=$('.giant');if(calm){g.pauseAnimations();return}g.classList.add('wait');once(g.parentElement,()=>g.classList.remove('wait'))})();

/* current section in nav, progress bar, mobile book-a-demo dock */
const links=$$('nav .l a[href^="#"]');
const spy=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting)links.forEach(a=>a.classList.toggle('here',a.hash==='#'+e.target.id))}),{rootMargin:'-45% 0px -50% 0px'});
$$('main section').forEach(x=>spy.observe(x));
const prog=$('#prog'),dock=$('#dock'),hero=$('.hero .cta'),closer=$('.end');let tick=0;
const onScroll=()=>{tick=0;prog.style.transform=`scaleX(${cl(scrollY/(document.documentElement.scrollHeight-innerHeight))})`;
 const show=hero.getBoundingClientRect().bottom<0&&closer.getBoundingClientRect().top>innerHeight;dock.classList.toggle('show',show);dock.inert=!show};
const req=()=>{if(!tick)tick=requestAnimationFrame(onScroll)};
addEventListener('scroll',req,{passive:true});addEventListener('resize',req);onScroll();
})();
/* guide explainer */
(()=>{const g=document.getElementById('guide');if(!g)return;const $=s=>g.querySelector(s),$$=s=>[...g.querySelectorAll(s)];
const tabs=$$('[role=tab]'),panels=$$('[role=tabpanel]');
const press=(list,b)=>list.forEach(x=>{x.classList.toggle('on',x===b);x.setAttribute('aria-pressed',x===b)});
const open=i=>{tabs.forEach((t,j)=>{t.classList.toggle('on',i===j);t.setAttribute('aria-selected',i===j);t.tabIndex=i===j?0:-1});panels.forEach((p,j)=>p.hidden=i!==j);const l=tabs[i].parentElement;l.scrollLeft=tabs[i].offsetLeft-l.clientWidth/2+tabs[i].offsetWidth/2};
tabs.forEach((t,i)=>{t.onclick=()=>open(i);t.onkeydown=e=>{const k=e.key==='ArrowRight'?1:e.key==='ArrowLeft'?-1:0;if(k){e.preventDefault();const n=(i+k+tabs.length)%tabs.length;open(n);tabs[n].focus()}}});
panels.forEach((p,i)=>p.hidden=!!i);
/* app vs crm */
const seg=$$('.d0 .seg button');seg.forEach(b=>b.onclick=()=>{press(seg,b);const k=b.dataset.v==='1'?'b':'a';$$('.d0 [data-a]').forEach(e=>e.textContent=e.dataset[k]);$$('.d0 .inbox em').forEach(e=>e.classList.toggle('on',k==='b'))});
/* setup steps */
const S=[['Pick the number','Use one that is not active on the WhatsApp app.'],['Connect and verify','We link it to the official API and help with Meta verification.'],['Configure','Inbox, pipeline and welcome reply are set up.'],['Go live','Your team is trained and replies from one place.']],st=$$('.d1 .st button');let s=0;
const step=i=>{s=i;st.forEach((b,j)=>{b.classList.toggle('on',j<=i);b.setAttribute('aria-label','Step '+(j+1))});$('.bar4 i').style.width=(i/3*100)+'%';$('#stt').textContent=S[i][0];$('#std').textContent=S[i][1];$('#stn').textContent=i===3?'Start again':'Next step'};
st.forEach((b,i)=>b.onclick=()=>step(i));$('#stn').onclick=()=>step((s+1)%4);step(0);
/* 24-hour window */
const hr=$('#hr');hr.oninput=()=>{const h=+hr.value,open=h<24;$('#hrv').textContent=h;$('#hrs').textContent=open?'Normal reply allowed':'Approved template needed';$('#hrs').style.color=open?'#8FE3B0':'#FFB38A';$('#hrd').textContent=open?`About ${24-h} hours left in the service window.`:'The window has closed. It reopens when the customer messages you.'};hr.oninput();
/* campaign checks */
const c=$$('.d4 .chk button'),ck=$$('.d6 .ask button');
c.forEach(b=>b.onclick=()=>{b.setAttribute('aria-pressed',b.getAttribute('aria-pressed')!=='true');const n=c.filter(x=>x.getAttribute('aria-pressed')==='true').length,m=$('.meter3 i');m.style.width=[12,40,68,100][n]+'%';m.style.background=['#FF8A70','#FFB36B','#E3C77E','#8FE3B0'][n];$('#rsk').textContent=['High risk of blocks','Still risky','Almost there','Good to send'][n]});
ck.forEach(b=>b.onclick=()=>{b.setAttribute('aria-pressed',b.getAttribute('aria-pressed')!=='true');$('#pv').textContent=ck.filter(x=>x.getAttribute('aria-pressed')==='true').length+' of 5 checked'});
/* weekly numbers */
const ti=$$('.tiles button'),bars=$$('.bars i');ti.forEach(b=>b.onclick=()=>{press(ti,b);$('#mt').textContent=b.dataset.t;b.dataset.h.split(',').forEach((h,i)=>bars[i].style.height=h+'%')});
/* business type */
const bz=$$('.wrapx button'),chat=$('.mini-chat');bz.forEach(b=>b.onclick=()=>{press(bz,b);const [q,r,x]=chat.children;q.textContent=b.dataset.q;r.textContent=b.dataset.r;x.textContent=b.dataset.g;chat.classList.remove('play');void chat.offsetWidth;chat.classList.add('play')});
/* bill estimate */
const sr=$('#sr'),mk=$('#mk'),n=v=>v.toLocaleString('en-IN');const bill=()=>{const a=+sr.value,m=+mk.value,paid=Math.max(0,a-1000),x=paid*.115,y=m*.86;$('#srv').textContent=n(a);$('#mkv').textContent=n(m);$('#bill').textContent='₹'+n(Math.round(x+y));$('#billd').textContent=`${n(paid)} paid replies ₹${n(Math.round(x))} + marketing ₹${n(Math.round(y))}`};sr.oninput=mk.oninput=bill;bill()})();
(()=>{const g=document.getElementById('guide');if(!g)return;const $=s=>g.querySelector(s),$$=s=>[...g.querySelectorAll(s)];
const host=$('.host'),bot=$('.bot'),tip=$('#tip'),tabs=$$('[role=tab]'),calm=matchMedia('(prefers-reduced-motion:reduce)').matches;
const T=['One phone or a whole team? Flip the switch and watch the inbox.','Setup has four steps. Press Next step and I will walk you through.','Drag the slider. After 24 hours you need an approved template.','Move both sliders to estimate your monthly Meta message bill.','Switch on all three checks before you send a campaign.','Tap a number to see what it tells you.','Comparing providers? Tick what each one gets right.','Pick your business and see a sample chat.'];
let cur=0,timer=0;
const hop=()=>{if(calm)return;bot.classList.remove('hop');void bot.offsetWidth;bot.classList.add('hop')};
const say=i=>{cur=i;tip.textContent=T[i];tip.classList.remove('play');void tip.offsetWidth;tip.classList.add('play');$('#cnt').textContent=(i+1)+' / '+T.length;hop()};
const stop=()=>{clearInterval(timer);timer=0;$('#tour').textContent='Play tour';$('#tour').setAttribute('aria-pressed','false')};
tabs.forEach((t,i)=>new MutationObserver(()=>{if(t.getAttribute('aria-selected')==='true'&&cur!==i)say(i)}).observe(t,{attributes:true,attributeFilter:['aria-selected']}));
$('#nx').onclick=()=>{stop();tabs[(cur+1)%T.length].click()};
$('#tour').onclick=e=>{if(timer)return stop();e.target.textContent='Pause tour';e.target.setAttribute('aria-pressed','true');tabs[(cur+1)%T.length].click();timer=setInterval(()=>tabs[(cur+1)%T.length].click(),4500)};
g.querySelector('.ex').addEventListener('pointerdown',stop);tabs.forEach(t=>t.addEventListener('pointerdown',stop));
bot.onclick=hop;
if(!calm)host.onpointermove=e=>{if(e.pointerType!=='mouse')return;const r=host.getBoundingClientRect();host.style.setProperty('--mx',((e.clientX-r.left)/r.width-.5).toFixed(3));host.style.setProperty('--my',((e.clientY-r.top)/r.height-.5).toFixed(3))};
new IntersectionObserver(([x])=>{host.classList.toggle('live',x.isIntersecting);if(!x.isIntersecting&&timer)stop()},{threshold:.15}).observe(host);
const icons=$$('.biz img'),bz=$$('.wrapx button');bz.forEach((b,i)=>b.addEventListener('click',()=>icons.forEach((m,j)=>m.classList.toggle('on',i===j))))})();
(()=>{const f=document.getElementById('faq');if(!f)return;const q=f.querySelector('#fqs'),chips=[...f.querySelectorAll('.fq-chips button')],items=[...f.querySelectorAll('details')];let cat='all';
const run=()=>{const t=q.value.trim().toLowerCase();let n=0;items.forEach(d=>{const ok=(cat==='all'||d.dataset.c===cat)&&(!t||d.textContent.toLowerCase().includes(t));d.hidden=!ok;if(ok)n++});f.querySelector('.fq-none').hidden=!!n;f.querySelector('#fqt').textContent=t||cat!=='all'?n+(n===1?' answer found':' answers found'):'Still have a question?'};
q.oninput=run;chips.forEach(b=>b.onclick=()=>{cat=b.dataset.f;chips.forEach(x=>{x.classList.toggle('on',x===b);x.setAttribute('aria-pressed',x===b)});run()});
items.forEach(d=>d.addEventListener('toggle',()=>{if(!d.open)return;const b=f.querySelector('.fq-bot');b.classList.remove('hop');void b.offsetWidth;b.classList.add('hop')}));
new IntersectionObserver(([x])=>f.classList.toggle('live',x.isIntersecting)).observe(f)})();