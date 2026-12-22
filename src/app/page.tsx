import type { Metadata } from "next";
import { Sora, Playfair_Display } from "next/font/google";

const sora = Sora({ subsets: ["latin"], weight: ["400","600","700","800"], variable: "--font-sora" });
const playfair = Playfair_Display({ subsets: ["latin"], weight: ["600","700"], style: ["italic"], variable: "--font-playfair" });

export const metadata: Metadata = {
  title: "Meeet Creations CRM — Every WhatsApp Lead Answered in 5 Minutes",
  description: "The premium WhatsApp CRM that replies instantly, tracks every lead in a pipeline, and follows up automatically. Plans from ₹999/month, zero markup on Meta rates.",
  robots: { index: true, follow: true },
};

const WA = "https://wa.me/918000006591?text=" + encodeURIComponent("Hi! I would like a demo of Meeet Creations CRM under the founding offer.");
const GOLD="#f5a623", GL="#ffd479";

const css=`
*{box-sizing:border-box}
.mc-wrap{max-width:1180px;margin:0 auto;padding:0 20px;position:relative;z-index:2}
.mc-orb{position:absolute;border-radius:50%;filter:blur(70px);pointer-events:none;z-index:0}
@keyframes float1{0%,100%{transform:translate(0,0) scale(1)}50%{transform:translate(60px,40px) scale(1.15)}}
@keyframes float2{0%,100%{transform:translate(0,0)}50%{transform:translate(-70px,60px) scale(1.2)}}
@keyframes fadeUp{from{opacity:0;transform:translateY(28px)}to{opacity:1;transform:none}}
@keyframes shine{0%{background-position:0% 50%}50%{background-position:100% 50%}100%{background-position:0% 50%}}
@keyframes typing{0%,60%,100%{transform:translateY(0);opacity:.4}30%{transform:translateY(-6px);opacity:1}}
@keyframes pulse{0%{box-shadow:0 0 0 0 rgba(245,166,35,.55)}70%{box-shadow:0 0 0 16px rgba(245,166,35,0)}100%{box-shadow:0 0 0 0 rgba(245,166,35,0)}}
@keyframes marquee{from{transform:translateX(0)}to{transform:translateX(-50%)}}
@keyframes popIn{0%{opacity:0;transform:translateY(14px) scale(.97)}100%{opacity:1;transform:none}}
.mc-hero>*{animation:fadeUp .9s ease both}
.mc-hero>*:nth-child(2){animation-delay:.15s}
.mc-glass{background:linear-gradient(145deg,rgba(255,255,255,.09),rgba(255,255,255,.03));backdrop-filter:blur(20px) saturate(170%);-webkit-backdrop-filter:blur(20px) saturate(170%);border:1px solid rgba(245,166,35,.30);border-radius:24px;box-shadow:inset 0 1px 0 rgba(255,255,255,.25),0 24px 50px rgba(0,0,0,.5)}
.mc-card{transition:transform .35s cubic-bezier(.2,.8,.2,1),border-color .35s,box-shadow .35s}
.mc-card:hover{transform:translateY(-8px) scale(1.015);border-color:rgba(245,166,35,.8);box-shadow:inset 0 1px 0 rgba(255,255,255,.3),0 32px 64px rgba(245,166,35,.18)}
.mc-btn{display:inline-block;padding:15px 30px;border-radius:999px;font-weight:800;font-size:16px;text-decoration:none;transition:transform .25s,box-shadow .25s}
.mc-btn-gold{background:linear-gradient(120deg,#ffd479,#f5a623,#ff8a00,#ffd479);background-size:220% auto;animation:shine 4s linear infinite;color:#1a1000;box-shadow:0 14px 34px rgba(245,166,35,.45)}
.mc-btn-gold:hover{transform:translateY(-3px) scale(1.03)}
.mc-btn-ghost{background:rgba(255,255,255,.06);color:#fff;border:1px solid rgba(255,255,255,.28);backdrop-filter:blur(12px)}
.mc-btn-ghost:hover{transform:translateY(-3px);border-color:rgba(245,166,35,.8)}
.mc-grad{background:linear-gradient(100deg,#fff3d6,#ffd479,#f5a623,#ff8a00,#ffd479);background-size:220% auto;-webkit-background-clip:text;background-clip:text;color:transparent;animation:shine 5s linear infinite}
.mc-serif{font-family:var(--font-playfair),Georgia,serif;font-style:italic;font-weight:600}
.mc-grid3{display:grid;grid-template-columns:repeat(3,1fr);gap:22px}
.mc-grid2{display:grid;grid-template-columns:1.05fr .95fr;gap:52px;align-items:center}
.mc-nav{display:flex;gap:28px;align-items:center}
.mc-nav a{color:#e8e8e8;text-decoration:none;font-size:15px;font-weight:700}
.mc-nav a:hover{color:${GL}}
.mc-dot{width:8px;height:8px;border-radius:50%;background:#ffd479;display:inline-block;animation:typing 1.2s infinite}
.mc-marquee{display:flex;gap:14px;width:max-content;animation:marquee 28s linear infinite}
.mc-marquee:hover{animation-play-state:paused}
.mc-chip{white-space:nowrap;padding:10px 20px;border-radius:999px;background:rgba(255,255,255,.06);border:1px solid rgba(245,166,35,.35);font-weight:700;font-size:14px;color:#ffe9bb}
details.mc-faq{padding:22px 26px}
details.mc-faq summary{cursor:pointer;font-weight:800;font-size:17px;list-style:none}
details.mc-faq summary::-webkit-details-marker{display:none}
details.mc-faq summary::after{content:"+";float:right;color:${GOLD};font-size:24px;line-height:1}
details.mc-faq[open] summary::after{content:"–"}
.mc-table{width:100%;border-collapse:collapse;font-size:15px}
.mc-table th,.mc-table td{padding:15px 16px;text-align:left;border-bottom:1px solid rgba(255,255,255,.1)}
.mc-sticky{position:fixed;left:50%;transform:translateX(-50%);bottom:18px;z-index:50;display:flex;gap:12px;align-items:center;padding:10px 12px 10px 22px;border-radius:999px;background:rgba(12,9,4,.82);backdrop-filter:blur(20px);border:1px solid rgba(245,166,35,.55);box-shadow:0 20px 50px rgba(0,0,0,.6);animation:popIn .8s .6s ease both}
.mc-msg{animation:popIn .7s ease both}
@media(max-width:900px){.mc-grid3{grid-template-columns:1fr}.mc-grid2{grid-template-columns:1fr;gap:38px}.mc-nav a.mc-hide{display:none}.mc-sticky{width:calc(100% - 24px);justify-content:space-between}}
`;

const features=[
["💬","Shared Team Inbox","Your whole team replies from one business number. Every chat is saved on the lead — no enquiry lost on a personal phone."],
["⚡","Instant Welcome Automation","A new lead messages you and gets a warm, professional reply in seconds — then lands straight in your pipeline. Even at 2 AM."],
["📊","Sales Pipeline","Watch every enquiry move from New Lead to Won on one beautiful board. Always know who needs a call or a nudge."],
["🤖","AI Replies","Fees, timings, location — common questions answered instantly by AI trained on your business. Your team steps in when it matters."],
["📣","Broadcast Campaigns","Offers, batch announcements and reminders to opted-in customers with Meta-approved templates, at Meta's own rate."],
["🔁","Automatic Follow-Ups","A lead goes silent? The system follows up on schedule, so interested customers never slip away because someone forgot."],
];
const quotes=[
["The problem","“Leads were coming from ads, but replies happened hours later. By then, the customer had already joined someone else.”"],
["The shift","“Now the first reply goes out before our team even sees the phone. The lead feels heard — instantly.”"],
["The result","“One inbox, one pipeline, zero forgotten follow-ups. We finally know exactly where every enquiry stands.”"],
];
const plans=[
{name:"Starter",price:"₹999",note:"+ ₹4,999 one-time setup",blurb:"Team inbox, instant welcome reply, pipeline, and broadcasts.",featured:false},
{name:"Growth",price:"₹1,999",note:"+ ₹4,999 one-time setup",blurb:"Everything in Starter, plus AI replies and follow-up automation.",featured:true},
{name:"Pro",price:"₹2,999",note:"+ ₹9,999 one-time setup",blurb:"Custom automation, multi-team setup, and dedicated support.",featured:false},
];
const comparison=[
["Monthly plan","₹999 onwards","₹2,699+","₹1,500+"],
["Team members","Unlimited","3 users included","Owner + 5 agents"],
["Chatbot / AI replies","Included in Growth","Limited by plan","₹1,350–2,500 extra"],
["Message charges","Meta rate — zero markup","Markup applies","Markup applies"],
["Setup","Done for you, end to end","Self-serve","Self-serve"],
];
const faqs=[
["Do I need a new phone number?","You need a number not currently active on the WhatsApp mobile app. Most businesses take a fresh SIM, and we guide you through it. Your personal and calling numbers stay exactly as they are."],
["What do Meta message charges cost?","Meta charges per delivered template message — currently ₹0.8631 for marketing and about ₹0.115 for utility messages to Indian numbers. With us you pay Meta's rate directly, with zero markup."],
["How long does setup take?","Once your number and business documents are ready, we typically have your inbox, automation, and pipeline live within a few working days, including Meta's verification steps."],
["Can my whole team use it?","Yes. Every plan includes unlimited team members with role-based access, so counsellors, sales staff, and managers all work from the same inbox and pipeline."],
["What is the founding offer?","Our first 17 clients lock in founding pricing — setup from ₹4,999 and plans from ₹999/month — with complete done-for-you setup included."],
];

function Title({kicker,title,sub}:{kicker:string;title:React.ReactNode;sub?:string}){
 return <div style={{textAlign:"center",maxWidth:760,margin:"0 auto 46px"}}>
  <div style={{color:GOLD,fontWeight:800,letterSpacing:3,fontSize:12,textTransform:"uppercase"}}>{kicker}</div>
  <h2 style={{fontSize:"clamp(30px,4.4vw,46px)",margin:"14px 0",lineHeight:1.12,letterSpacing:-.5}}>{title}</h2>
  {sub?<p style={{color:"#c9c9c9",fontSize:17,lineHeight:1.65,margin:0}}>{sub}</p>:null}
 </div>;
}

export default function LandingPage(){
 return <main className={`${sora.variable} ${playfair.variable}`} style={{minHeight:"100vh",background:"#060504",color:"#fff",fontFamily:"var(--font-sora),var(--font-sans),system-ui,sans-serif",overflowX:"hidden",position:"relative",paddingBottom:110}}>
  <style dangerouslySetInnerHTML={{__html:css}}/>
  <div className="mc-orb" style={{width:560,height:560,background:"rgba(245,166,35,.34)",top:-180,left:-140,animation:"float1 11s ease-in-out infinite"}}/>
  <div className="mc-orb" style={{width:460,height:460,background:"rgba(255,122,0,.22)",top:120,right:-160,animation:"float2 13s ease-in-out infinite"}}/>
  <div className="mc-orb" style={{width:520,height:520,background:"rgba(245,166,35,.16)",top:"55%",left:"38%",animation:"float1 15s ease-in-out infinite"}}/>

  <header className="mc-wrap" style={{display:"flex",justifyContent:"space-between",alignItems:"center",paddingTop:22,paddingBottom:22}}>
   {/* eslint-disable-next-line @next/next/no-img-element */}
   <img src="/logo-final.svg" alt="Meeet Creations" style={{height:48,width:"auto"}}/>
   <nav className="mc-nav">
    <a className="mc-hide" href="#features">Features</a><a className="mc-hide" href="#how">How it works</a><a className="mc-hide" href="/pricing">Pricing</a><a href="/login">Login</a>
    <a href={WA} className="mc-btn mc-btn-gold" style={{padding:"11px 24px",fontSize:15}}>Book a Demo</a>
   </nav>
  </header>

  <section className="mc-wrap mc-hero" style={{paddingTop:64,paddingBottom:64}}>
   <div className="mc-grid2">
    <div>
     <div className="mc-glass" style={{display:"inline-flex",gap:8,alignItems:"center",padding:"9px 18px",borderRadius:999,fontSize:13,fontWeight:800,color:GL}}>
      <span style={{width:8,height:8,borderRadius:"50%",background:"#4ade80",animation:"pulse 1.8s infinite"}}/> Founding offer — first 17 clients only
     </div>
     <h1 style={{fontSize:"clamp(42px,6vw,72px)",lineHeight:1.04,margin:"26px 0 20px",letterSpacing:-1.5,fontWeight:800}}>
      Every WhatsApp lead answered in <span className="mc-grad">5 minutes.</span><br/>
      <span className="mc-serif" style={{fontSize:".62em",color:"#ffe9bb"}}>Even while you sleep.</span>
     </h1>
     <p style={{color:"#d4d4d4",fontSize:19,lineHeight:1.7,margin:"0 0 32px",maxWidth:560}}>
      Most businesses don&apos;t have a lead problem — they have a &ldquo;what happens in the next 5 minutes&rdquo; problem. We reply instantly, track every enquiry, and follow up automatically.
     </p>
     <div style={{display:"flex",gap:14,flexWrap:"wrap"}}>
      <a href={WA} className="mc-btn mc-btn-gold" style={{animation:"shine 4s linear infinite,pulse 2.4s infinite"}}>Get a Free Demo on WhatsApp →</a>
      <a href="/pricing" className="mc-btn mc-btn-ghost">See Pricing</a>
     </div>
     <div style={{display:"flex",gap:34,flexWrap:"wrap",marginTop:44}}>
      {[["5 min","first reply, every time"],["24/7","automation never sleeps"],["₹999/mo","plans that start small"],["0%","markup on Meta rates"]].map(([b,s])=>(
       <div key={b}><div style={{fontSize:28,fontWeight:800}} className="mc-grad">{b}</div><div style={{color:"#aaa",fontSize:13,marginTop:2}}>{s}</div></div>
      ))}
     </div>
    </div>

    <div className="mc-glass" style={{padding:28,borderRadius:32,transform:"rotate(1deg)"}}>
     <div style={{display:"flex",alignItems:"center",gap:12,marginBottom:20}}>
      <div style={{width:46,height:46,borderRadius:"50%",background:"linear-gradient(135deg,#ffd479,#d97c06)",display:"flex",alignItems:"center",justifyContent:"center",fontWeight:900,color:"#1a1000",fontSize:20}}>M</div>
      <div><div style={{fontWeight:800,fontSize:17}}>Your Business</div><div style={{color:"#4ade80",fontSize:13}}>● online — replies instantly</div></div>
      <div style={{marginLeft:"auto",background:"rgba(245,166,35,.2)",color:GL,padding:"6px 13px",borderRadius:999,fontSize:12,fontWeight:800}}>NEW LEAD</div>
     </div>
     <div className="mc-msg" style={{background:"rgba(255,255,255,.1)",borderRadius:"18px 18px 18px 5px",padding:"13px 17px",maxWidth:"84%",marginBottom:12,lineHeight:1.55}}>
      Hi, I saw your ad. What are the fees and batch timings?<div style={{color:"#999",fontSize:11,marginTop:5}}>9:41 PM</div>
     </div>
     <div style={{display:"flex",gap:5,padding:"8px 14px",marginBottom:12}}><span className="mc-dot"/><span className="mc-dot" style={{animationDelay:".18s"}}/><span className="mc-dot" style={{animationDelay:".36s"}}/></div>
     <div className="mc-msg" style={{animationDelay:".4s",background:"linear-gradient(135deg,rgba(245,166,35,.38),rgba(245,166,35,.16))",border:"1px solid rgba(245,166,35,.5)",borderRadius:"18px 18px 5px 18px",padding:"13px 17px",maxWidth:"88%",marginLeft:"auto",marginBottom:14,lineHeight:1.55}}>
      Welcome! Thanks for reaching out. Our next batch starts Monday — I have saved your seat for a free demo. Shall I book you for tomorrow at 11 AM?
      <div style={{color:"#e8d5ae",fontSize:11,marginTop:5}}>9:41 PM ✓✓ · sent automatically in 8 seconds</div>
     </div>
     <div style={{display:"flex",gap:8,flexWrap:"wrap",marginTop:18}}>
      {["New Lead","Contacted","Demo Booked ✓","Won"].map((s,i)=>(
       <span key={s} style={{padding:"8px 15px",borderRadius:999,fontSize:13,fontWeight:800,background:i===2?"linear-gradient(135deg,#ffd479,#f5a623)":"rgba(255,255,255,.08)",color:i===2?"#1a1000":"#ccc",border:"1px solid rgba(255,255,255,.16)"}}>{s}</span>
      ))}
     </div>
     <p style={{color:"#aaa",fontSize:13,margin:"17px 0 0",lineHeight:1.6}}>Lead captured, answered, and moved to Demo Booked — before your team even saw the phone.</p>
    </div>
   </div>
  </section>

  <div style={{overflow:"hidden",padding:"8px 0 30px",position:"relative",zIndex:2,maskImage:"linear-gradient(90deg,transparent,#000 8%,#000 92%,transparent)",WebkitMaskImage:"linear-gradient(90deg,transparent,#000 8%,#000 92%,transparent)"}}>
   <div className="mc-marquee">
    {[...Array(2)].flatMap((_,k)=>["⚡ Instant Replies","🤖 AI Answers","📊 Sales Pipeline","👥 Unlimited Team","📣 Broadcasts","🔁 Auto Follow-Ups","💬 Shared Inbox","0% Message Markup"].map(t=><span key={k+t} className="mc-chip">{t}</span>))}
   </div>
  </div>

  <section className="mc-wrap" style={{paddingTop:52,paddingBottom:72}}>
   <Title kicker="The Problem" title={<>Leads don&apos;t go cold.<br/><span className="mc-serif mc-grad">They get answered late.</span></>} sub="You spend on ads to make the phone ring — then the enquiry sits unread, the follow-up is forgotten, and the customer joins whoever replied first."/>
   <div className="mc-grid3">
    {[["⏳","Slow first replies","An enquiry answered after hours is an enquiry your competitor already closed. Speed is the first filter customers use."],
      ["📱","Chats scattered everywhere","Leads live on personal phones and in screenshots. When a staff member leaves, your customer history leaves with them."],
      ["🕳️","No follow-up system","Most sales need more than one touch. Without automatic follow-ups, interested leads quietly disappear."]].map(([i,t,x])=>(
     <div key={t} className="mc-glass mc-card" style={{padding:30}}><div style={{fontSize:34}}>{i}</div><h3 style={{margin:"16px 0 9px",fontSize:21}}>{t}</h3><p style={{color:"#c4c4c4",lineHeight:1.7,margin:0}}>{x}</p></div>
    ))}
   </div>
  </section>

  <section id="features" className="mc-wrap" style={{paddingTop:40,paddingBottom:72}}>
   <Title kicker="Features" title={<>One system for <span className="mc-grad">every conversation</span></>} sub="Built on Meta's official WhatsApp Business API — the same platform the big brands use, set up and managed for you."/>
   <div className="mc-grid3">
    {features.map(([i,t,x])=>(
     <div key={t} className="mc-glass mc-card" style={{padding:30}}><div style={{fontSize:34}}>{i}</div><h3 style={{margin:"16px 0 9px",fontSize:21}}>{t}</h3><p style={{color:"#c4c4c4",lineHeight:1.7,margin:0}}>{x}</p></div>
    ))}
   </div>
  </section>

  <section className="mc-wrap" style={{paddingTop:40,paddingBottom:72}}>
   <Title kicker="Why It Works" title={<>From missed leads to <span className="mc-serif mc-grad">booked demos</span></>}/>
   <div className="mc-grid3">
    {quotes.map(([k,q])=>(
     <figure key={k} className="mc-glass mc-card" style={{padding:32,margin:0}}>
      <div style={{color:GOLD,fontSize:40,lineHeight:1,fontFamily:"Georgia,serif"}}>&ldquo;</div>
      <blockquote style={{margin:"8px 0 18px",fontSize:18,lineHeight:1.65}}>{q}</blockquote>
      <figcaption style={{color:GL,fontWeight:800,fontSize:13,letterSpacing:2,textTransform:"uppercase"}}>{k}</figcaption>
     </figure>
    ))}
   </div>
   <p style={{textAlign:"center",color:"#888",fontSize:13,marginTop:18}}>Illustrative scenarios based on the problems this system is built to solve.</p>
  </section>

  <section id="how" className="mc-wrap" style={{paddingTop:40,paddingBottom:72}}>
   <Title kicker="How It Works" title="Live in three simple steps" sub="No technical work at your end. We handle Meta verification, setup, automation, and team training."/>
   <div className="mc-grid3">
    {[["1","We connect your number","We set up your business WhatsApp number on the official Meta API, verify your business, and configure everything for you."],
      ["2","Automation goes live","Welcome replies, pipeline stages, follow-ups, and AI answers are built around how your business actually sells."],
      ["3","You watch leads convert","Every enquiry is answered in minutes and tracked to closure. One dashboard instead of chasing screenshots."]].map(([n,t,x])=>(
     <div key={n} className="mc-glass mc-card" style={{padding:32,textAlign:"center"}}>
      <div style={{width:60,height:60,margin:"0 auto",borderRadius:"50%",background:"linear-gradient(135deg,#ffd479,#d97c06)",color:"#1a1000",fontSize:26,fontWeight:900,display:"flex",alignItems:"center",justifyContent:"center",boxShadow:"0 14px 32px rgba(245,166,35,.5)"}}>{n}</div>
      <h3 style={{margin:"20px 0 9px",fontSize:21}}>{t}</h3><p style={{color:"#c4c4c4",lineHeight:1.7,margin:0}}>{x}</p>
     </div>
    ))}
   </div>
  </section>

  <section className="mc-wrap" style={{paddingTop:40,paddingBottom:72}}>
   <Title kicker="Pricing" title={<>Honest pricing. <span className="mc-grad">Zero markup.</span></>} sub="Founding offer for our first 17 clients. Every plan includes unlimited team members and done-for-you setup."/>
   <div className="mc-grid3">
    {plans.map(p=>(
     <div key={p.name} className="mc-glass mc-card" style={{padding:34,textAlign:"center",borderColor:p.featured?"rgba(245,166,35,.9)":undefined,transform:p.featured?"scale(1.04)":undefined}}>
      {p.featured?<div style={{display:"inline-block",background:"linear-gradient(135deg,#ffd479,#f5a623)",color:"#1a1000",fontWeight:900,fontSize:12,padding:"6px 16px",borderRadius:999,marginBottom:16,letterSpacing:1}}>★ MOST POPULAR</div>:null}
      <h3 style={{margin:"0 0 8px",fontSize:21}}>{p.name}</h3>
      <div style={{fontSize:50,fontWeight:900,letterSpacing:-1}}>{p.price}<span style={{fontSize:16,color:"#aaa",fontWeight:600}}>/month</span></div>
      <div style={{color:GL,fontSize:14,fontWeight:800,marginBottom:15}}>{p.note}</div>
      <p style={{color:"#c4c4c4",lineHeight:1.65,margin:"0 0 24px"}}>{p.blurb}</p>
      <a href="/pricing" className={p.featured?"mc-btn mc-btn-gold":"mc-btn mc-btn-ghost"} style={{padding:"13px 28px",fontSize:15}}>View {p.name} Plan</a>
     </div>
    ))}
   </div>
  </section>

  <section className="mc-wrap" style={{paddingTop:40,paddingBottom:72}}>
   <Title kicker="Comparison" title="Why businesses switch to us"/>
   <div className="mc-glass" style={{padding:"12px 16px",overflowX:"auto"}}>
    <table className="mc-table"><thead><tr><th></th><th style={{color:GL}}>Meeet Creations CRM</th><th>Wati</th><th>AiSensy</th></tr></thead>
    <tbody>{comparison.map(r=><tr key={r[0]}><td style={{fontWeight:800}}>{r[0]}</td><td style={{color:GL,fontWeight:800}}>{r[1]}</td><td style={{color:"#c4c4c4"}}>{r[2]}</td><td style={{color:"#c4c4c4"}}>{r[3]}</td></tr>)}</tbody></table>
   </div>
   <p style={{color:"#888",fontSize:13,marginTop:14}}>Competitor figures from their public India pricing pages, December 2026. Plans and rates may change; verify before purchase.</p>
  </section>

  <section className="mc-wrap" style={{paddingTop:40,paddingBottom:72,maxWidth:880}}>
   <Title kicker="FAQ" title="Questions, answered"/>
   <div style={{display:"grid",gap:14}}>
    {faqs.map(([q,a])=><details key={q} className="mc-glass mc-faq"><summary>{q}</summary><p style={{color:"#c4c4c4",lineHeight:1.75,margin:"15px 0 2px"}}>{a}</p></details>)}
   </div>
  </section>

  <section className="mc-wrap" style={{paddingBottom:70}}>
   <div className="mc-glass" style={{padding:"64px 34px",textAlign:"center",background:"radial-gradient(650px 320px at 50% 0%,rgba(245,166,35,.34),transparent 70%),rgba(255,255,255,.05)"}}>
    <h2 style={{fontSize:"clamp(30px,4.6vw,48px)",margin:"0 0 16px",lineHeight:1.14,letterSpacing:-.5}}>Your next lead is already on its way.<br/><span className="mc-serif mc-grad">Be the business that replies first.</span></h2>
    <p style={{color:"#d4d4d4",fontSize:18,lineHeight:1.7,maxWidth:640,margin:"0 auto 32px"}}>Message us on WhatsApp for a live demo. We will show you the exact system your customers will experience — in about 90 seconds.</p>
    <a href={WA} className="mc-btn mc-btn-gold" style={{fontSize:18,padding:"17px 38px"}}>Chat on WhatsApp: +91 80000 06591</a>
    <div style={{color:"#aaa",fontSize:14,marginTop:17}}>Founding offer — first 17 clients lock in founding pricing.</div>
   </div>
  </section>

  <footer style={{borderTop:"1px solid rgba(255,255,255,.1)",padding:"38px 0 46px",position:"relative",zIndex:2}}>
   <div className="mc-wrap" style={{display:"flex",justifyContent:"space-between",alignItems:"center",gap:24,flexWrap:"wrap"}}>
    {/* eslint-disable-next-line @next/next/no-img-element */}
    <img src="/logo-final.svg" alt="Meeet Creations" style={{height:42,width:"auto"}}/>
    <div style={{color:"#aaa",fontSize:14,lineHeight:1.75}}>Meeet Creations · Chandigarh, India<br/>
     <a href="mailto:info@meeetcreations.com" style={{color:"#ccc"}}>info@meeetcreations.com</a> · <a href={WA} style={{color:"#ccc"}}>+91 80000 06591</a></div>
    <div style={{display:"flex",gap:22,fontSize:14}}>
     <a href="/pricing" style={{color:"#ccc",textDecoration:"none"}}>Pricing</a>
     <a href="/privacy-policy" style={{color:"#ccc",textDecoration:"none"}}>Privacy Policy</a>
     <a href="/login" style={{color:"#ccc",textDecoration:"none"}}>Login</a>
    </div>
   </div>
   <div className="mc-wrap" style={{color:"#777",fontSize:13,marginTop:24}}>© 2026 Meeet Creations. WhatsApp is a trademark of Meta Platforms, Inc. This product is not affiliated with or endorsed by Meta.</div>
  </footer>

  <div className="mc-sticky">
   <span style={{fontWeight:800,fontSize:14}}>⚡ Founding offer — <span style={{color:GL}}>17 seats only</span></span>
   <a href={WA} className="mc-btn mc-btn-gold" style={{padding:"11px 24px",fontSize:15}}>Book Free Demo</a>
  </div>
 </main>;
}
