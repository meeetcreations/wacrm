/* Loss calculator and plan finder, added above the price cards. Numbers come from the visitor and the price cards. */
(()=>{
'use strict';
const pricing=document.querySelector('#pricing');
if(!pricing)return;
const WA='https://wa.me/918000006591?text=';
const inr=n=>'₹'+Math.round(n).toLocaleString('en-IN');
const plans=Object.fromEntries([...pricing.querySelectorAll('.price')].map(p=>{const amt=p.querySelector('.amt').firstChild.textContent;
  return [p.querySelector('h3').textContent,{amt,month:+amt.replace(/\D/g,''),setup:p.querySelector('.amt+p').textContent}]}));
if(!plans.Starter||!plans.Growth||!plans.Pro)return;

/* calculator */
const calc=document.createElement('section');calc.className='block tc';calc.id='calculator';calc.setAttribute('aria-labelledby','tch');
const range=(id,label,min,max,step,val)=>`<label for="${id}"><span>${label}</span><output id="${id}o"></output></label><input type="range" id="${id}" min="${min}" max="${max}" step="${step}" value="${val}">`;
calc.innerHTML=`<div class="wrap"><div class="tc-box"><div class="tc-in"><h2 id="tch">What do late replies cost you?</h2><p>Move the sliders to match your business.</p>
${range('tc-l','Enquiries a month',20,2000,10,200)}${range('tc-v','Money from one sale',0,100,1,39)}${range('tc-m','Enquiries answered late or never',0,60,5,20)}${range('tc-c','Buyers per 100 quick replies',1,50,1,10)}</div>
<div class="tc-out" aria-live="polite"><p>Sales at risk every month</p><strong id="tc-r"></strong><p id="tc-y"></p><p class="tc-be" id="tc-b"></p><a class="btn g" id="tc-a" target="_blank" rel="noopener">Show me how to fix this <i aria-hidden="true">→</i></a><small>An estimate from your own numbers, not a promise of results.</small></div></div></div>`;
pricing.before(calc);
const $=id=>calc.querySelector('#'+id);
/* the sale value slider is logarithmic: ₹500 to ₹2,00,000 */
const sale=x=>{const v=500*Math.pow(400,x/100),s=v<5000?100:v<50000?500:5000;return Math.round(v/s)*s};
let shown=0,raf=0;
function count(to){
  cancelAnimationFrame(raf);
  if(matchMedia('(prefers-reduced-motion: reduce)').matches){$('tc-r').textContent=inr(shown=to);return}
  const from=shown,t0=performance.now();
  const step=t=>{const k=Math.min(1,(t-t0)/300);shown=from+(to-from)*(1-Math.pow(1-k,3));$('tc-r').textContent=inr(shown);if(k<1)raf=requestAnimationFrame(step)};
  raf=requestAnimationFrame(step);
}
function calculate(){
  const l=+$('tc-l').value,v=sale(+$('tc-v').value),m=+$('tc-m').value,c=+$('tc-c').value,risk=l*m/100*c/100*v,need=Math.ceil(plans.Growth.month/v);
  $('tc-lo').textContent=l.toLocaleString('en-IN');$('tc-vo').textContent=inr(v);$('tc-mo').textContent=m+'%';$('tc-co').textContent=c;
  $('tc-v').setAttribute('aria-valuetext',inr(v));
  count(risk);
  $('tc-y').textContent=`That is about ${inr(risk*12)} a year.`;
  $('tc-b').textContent=`${need} extra sale${need>1?'s':''} a month covers the Growth monthly fee of ${plans.Growth.amt}. Setup fee is separate.`;
  $('tc-a').href=WA+encodeURIComponent(`Hi! I get about ${l} enquiries a month and about ${m}% are answered late. Please show me how Meeet Creations CRM can help.`);
}
calc.querySelectorAll('input').forEach(i=>i.addEventListener('input',calculate));
calculate();

/* plan finder */
const Q=[
 ['What is your business?',['Coaching','Immigration','Clinic','Salon','Real estate','Something else']],
 ['Should AI draft replies and follow-ups happen on their own?',['Yes, I want that','No, a shared inbox is enough']],
 ['Do you need separate teams with their own roles, custom workflows or advanced reports?',['Yes','No']]];
const box=document.createElement('div');box.className='pf';
const head=pricing.querySelector('.prices');head.before(box);
let answers=[],started=false;
function draw(){
  const i=answers.length;
  if(i<Q.length){
    box.innerHTML=`<div class="pf-bar"><i style="width:${i/Q.length*100}%"></i></div><p class="pf-n">Find your plan: question ${i+1} of ${Q.length}</p><h3 tabindex="-1">${Q[i][0]}</h3><div class="pf-o">${Q[i][1].map(o=>`<button type="button">${o}</button>`).join('')}</div>${i?'<button type="button" class="pf-back">← Back</button>':''}`;
    box.querySelectorAll('.pf-o button').forEach(b=>b.onclick=()=>{answers.push(b.textContent);started=true;draw()});
    const back=box.querySelector('.pf-back');if(back)back.onclick=()=>{answers.pop();draw()};
  }else{
    const [biz,ai,teams]=answers,name=teams==='Yes'?'Pro':ai.startsWith('Yes')?'Growth':'Starter',p=plans[name];
    const why={Starter:'Shared inbox with unlimited members, instant welcome reply and sales pipeline.',Growth:'Adds AI-assisted replies, follow-up automation and lead routing.',Pro:'Adds multi-team roles, custom workflows and advanced reporting.'}[name];
    const msg=`Hi! My business: ${biz}. The plan finder suggested ${name} (${p.amt}/month). I would like a free demo.`;
    box.innerHTML=`<div class="pf-bar"><i style="width:100%"></i></div><p class="pf-n">Your plan</p><h3 tabindex="-1">${name}: ${p.amt}/month</h3><p>${p.setup}. ${why}</p><div class="pf-o"><a class="btn g" target="_blank" rel="noopener" href="${WA+encodeURIComponent(msg)}">Book my free demo <i aria-hidden="true">→</i></a></div><button type="button" class="pf-back">Start again</button>`;
    box.querySelector('.pf-back').onclick=()=>{answers=[];draw()};
  }
  pricing.querySelectorAll('.price').forEach(c=>c.classList.toggle('pf-pick',answers.length===Q.length&&c.querySelector('h3').textContent===(answers[2]==='Yes'?'Pro':answers[1].startsWith('Yes')?'Growth':'Starter')));
  if(started)box.querySelector('h3').focus({preventScroll:true});
}
draw();
})();
