import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Meeet Creations CRM — WhatsApp CRM for growing businesses",
  description:
    "A WhatsApp CRM that replies to every lead in five minutes: shared team inbox, instant welcome replies, sales pipeline and follow-up automation. Plans from ₹999/month.",
  robots: { index: true, follow: true },
};

const WA_DEMO =
  "https://wa.me/918000006591?text=" +
  encodeURIComponent("Hi! I would like a demo of Meeet Creations CRM.");

const css = `
.lp { background:#faf8f3; color:#1c1917; font-family:var(--font-sans),Inter,system-ui,sans-serif; -webkit-font-smoothing:antialiased; }
.lp * { box-sizing:border-box; }
.lp a { color:inherit; text-decoration:none; }
.lp-wrap { max-width:1120px; margin:0 auto; padding:0 24px; }
@keyframes lpFade { from { opacity:0; transform:translateY(8px); } to { opacity:1; transform:none; } }
.lp-fade { animation:lpFade .6s ease both; }
.lp-fade2 { animation:lpFade .6s ease .12s both; }
@media (prefers-reduced-motion: reduce) { .lp-fade,.lp-fade2 { animation:none; } }
.lp-nav { border-bottom:1px solid #1f1f1f; position:sticky; top:0; background:rgba(10,10,10,.92); backdrop-filter:blur(8px); z-index:20; }
.lp-nav-in { display:flex; align-items:center; justify-content:space-between; height:64px; }
.lp-logo img { height:30px; width:auto; display:block; }
.lp-links { display:flex; align-items:center; gap:32px; font-size:14px; color:#a3a3a3; }
.lp-links a:hover { color:#f5f5f4; }
.lp-btn { display:inline-flex; align-items:center; gap:8px; font-size:14px; font-weight:600; padding:10px 18px; border-radius:8px; border:1px solid transparent; cursor:pointer; transition:background .15s,border-color .15s; }
.lp-btn-gold { background:#d4a017; color:#111; }
.lp-btn-gold:hover { background:#e3b02a; }
.lp-btn-ghost { border-color:#d6d0c2; color:#1c1917; background:#fff; }
.lp-hero .lp-btn-ghost,.lp-final .lp-btn-ghost { border-color:#3a3a3a; color:#f5f5f4; background:transparent; }
.lp-btn-ghost:hover { border-color:#b8ae96; background:#f5f0e4; }
.lp-hero .lp-btn-ghost:hover,.lp-final .lp-btn-ghost:hover { border-color:#555; background:#161616; }
.lp-btn-sm { padding:8px 14px; }
.lp-hero { padding:96px 0 84px; text-align:center; background:radial-gradient(900px 420px at 50% -80px, rgba(212,160,23,.16), transparent 65%), #0c0b09; color:#f5f5f4; }
.lp-badge { display:inline-block; font-size:13px; color:#d4a017; border:1px solid #3a2f10; background:#171204; padding:5px 12px; border-radius:999px; margin-bottom:28px; }
.lp-hero h1 { font-size:56px; line-height:1.08; letter-spacing:-.03em; font-weight:700; margin:0 auto 20px; max-width:760px; }
.lp-hero p { font-size:18px; line-height:1.6; color:#a3a3a3; max-width:620px; margin:0 auto 36px; }
.lp-ctas { display:flex; gap:12px; justify-content:center; flex-wrap:wrap; }
.lp-ctas .lp-btn { padding:13px 24px; font-size:15px; }
.lp-note { margin-top:18px; font-size:13px; color:#737373; }
.lp-shot { margin:64px auto 0; max-width:960px; text-align:left; border:1px solid #262626; border-radius:12px; background:#101010; overflow:hidden; box-shadow:0 24px 64px rgba(0,0,0,.55); }
.lp-chrome { display:flex; align-items:center; gap:8px; padding:12px 16px; border-bottom:1px solid #222; background:#141414; }
.lp-dot { width:10px; height:10px; border-radius:50%; background:#333; }
.lp-url { margin-left:12px; font-size:12px; color:#737373; background:#0d0d0d; border:1px solid #242424; border-radius:6px; padding:4px 12px; }
.lp-app { display:grid; grid-template-columns:180px 300px 1fr; min-height:420px; }
.lp-side { border-right:1px solid #222; padding:18px 12px; background:#0d0d0d; }
.lp-side-item { display:flex; align-items:center; gap:10px; font-size:13px; color:#a3a3a3; padding:8px 10px; border-radius:7px; margin-bottom:2px; }
.lp-side-item.on { background:#1c1c1c; color:#f5f5f4; font-weight:600; }
.lp-side-item .n { margin-left:auto; font-size:11px; background:#d4a017; color:#111; font-weight:700; border-radius:999px; padding:1px 7px; }
.lp-list { border-right:1px solid #222; }
.lp-list-h { padding:16px 18px 12px; font-size:14px; font-weight:600; display:flex; justify-content:space-between; align-items:center; }
.lp-list-h span { font-size:12px; color:#737373; font-weight:400; }
.lp-row { display:flex; gap:12px; padding:13px 18px; border-top:1px solid #1a1a1a; }
.lp-row.on { background:#161616; }
.lp-av { width:38px; height:38px; border-radius:50%; background:#262626; color:#d4a017; font-size:13px; font-weight:700; display:flex; align-items:center; justify-content:center; flex:none; }
.lp-row-main { min-width:0; flex:1; }
.lp-row-top { display:flex; justify-content:space-between; gap:8px; }
.lp-name { font-size:13.5px; font-weight:600; white-space:nowrap; overflow:hidden; text-overflow:ellipsis; }
.lp-time { font-size:11px; color:#737373; flex:none; }
.lp-prev { font-size:12.5px; color:#8a8a8a; white-space:nowrap; overflow:hidden; text-overflow:ellipsis; margin-top:2px; }
.lp-tag { display:inline-block; margin-top:6px; font-size:10.5px; font-weight:600; letter-spacing:.02em; color:#d4a017; border:1px solid #3a2f10; border-radius:4px; padding:1px 6px; }
.lp-unread { flex:none; align-self:center; font-size:11px; font-weight:700; background:#d4a017; color:#111; border-radius:999px; padding:1px 7px; }
.lp-chat { display:flex; flex-direction:column; background:#0c0c0c; }
.lp-chat-h { padding:14px 20px; border-bottom:1px solid #222; display:flex; align-items:center; gap:12px; }
.lp-chat-h .lp-name { font-size:14px; }
.lp-chat-h .sub { font-size:12px; color:#737373; }
.lp-stage { margin-left:auto; font-size:11.5px; font-weight:600; color:#a3a3a3; border:1px solid #2e2e2e; border-radius:999px; padding:4px 11px; white-space:nowrap; }
.lp-stage b { color:#d4a017; font-weight:600; }
.lp-msgs { padding:22px 20px; display:flex; flex-direction:column; gap:10px; flex:1; }
.lp-msg { max-width:72%; font-size:13.5px; line-height:1.5; padding:10px 14px; border-radius:12px; }
.lp-msg.in { background:#1e1e1e; border:1px solid #2a2a2a; border-bottom-left-radius:4px; align-self:flex-start; }
.lp-msg.out { background:#2a2108; border:1px solid #3a2f10; border-bottom-right-radius:4px; align-self:flex-end; }
.lp-sys { align-self:center; font-size:11.5px; color:#737373; border:1px solid #242424; border-radius:999px; padding:4px 12px; text-align:center; }
.lp-input { margin:0 20px 20px; border:1px solid #2a2a2a; border-radius:9px; padding:11px 14px; font-size:13px; color:#5c5c5c; display:flex; justify-content:space-between; }
.lp-input b { color:#d4a017; font-weight:600; }
.lp-sec { padding:88px 0; }
.lp-sec.alt { background:#ffffff; border-top:1px solid #eee7d8; border-bottom:1px solid #eee7d8; }
.lp-eyebrow { font-size:13px; font-weight:600; letter-spacing:.08em; text-transform:uppercase; color:#d4a017; margin-bottom:14px; }
.lp-sec h2 { font-size:36px; letter-spacing:-.02em; font-weight:700; margin:0 0 14px; }
.lp-sec .lead { font-size:17px; line-height:1.6; color:#57534e; max-width:640px; margin:0; }
.lp-trust { padding:44px 0; text-align:center; background:#faf8f3; }
.lp-trust p { font-size:13px; letter-spacing:.08em; text-transform:uppercase; color:#8a8378; margin:0 0 20px; }
.lp-trust-row { display:flex; justify-content:center; flex-wrap:wrap; gap:14px 40px; font-size:17px; font-weight:600; color:#44403c; }
.lp-grid { display:grid; grid-template-columns:repeat(3,1fr); gap:1px; background:#e7e0cf; border:1px solid #e7e0cf; box-shadow:0 12px 32px rgba(60,48,16,.06); border-radius:12px; overflow:hidden; margin-top:48px; }
.lp-cell { background:#ffffff; padding:32px 28px; }
.lp-cell svg { color:#d4a017; margin-bottom:18px; }
.lp-cell h3 { font-size:16px; font-weight:600; margin:0 0 8px; }
.lp-cell p { font-size:14.5px; line-height:1.6; color:#57534e; margin:0; }
.lp-steps { display:grid; grid-template-columns:repeat(3,1fr); gap:32px; margin-top:48px; }
.lp-step .num { font-size:13px; font-weight:700; color:#92600a; border:1px solid #e3cf8f; background:#fbf3d9; width:30px; height:30px; border-radius:50%; display:flex; align-items:center; justify-content:center; margin-bottom:16px; }
.lp-step h3 { font-size:16px; font-weight:600; margin:0 0 8px; }
.lp-step p { font-size:14.5px; line-height:1.6; color:#57534e; margin:0; }
.lp-plans { display:grid; grid-template-columns:repeat(3,1fr); gap:20px; margin-top:48px; align-items:stretch; }
.lp-plan { border:1px solid #e7e0cf; border-radius:14px; padding:32px 28px; background:#ffffff; box-shadow:0 8px 24px rgba(60,48,16,.05); display:flex; flex-direction:column; }
.lp-plan.featured { border-color:#d4a017; background:#14110a; color:#f5f5f4; box-shadow:0 20px 44px rgba(60,48,16,.18); }
.lp-plan.featured .lp-setup,.lp-plan.featured li { color:#d6d3cd; }
.lp-plan.featured li { border-top-color:#2e2a20; }
.lp-plan.featured .lp-price span { color:#a8a29e; }
.lp-plan .pname { font-size:15px; font-weight:600; display:flex; align-items:center; gap:10px; }
.lp-pop { font-size:11px; font-weight:700; letter-spacing:.04em; text-transform:uppercase; color:#111; background:#d4a017; border-radius:999px; padding:2px 9px; }
.lp-price { font-size:40px; font-weight:700; letter-spacing:-.02em; margin:18px 0 2px; }
.lp-price span { font-size:15px; font-weight:400; color:#8a8378; }
.lp-setup { font-size:13.5px; color:#78716c; margin-bottom:24px; }
.lp-plan ul { list-style:none; margin:0 0 28px; padding:0; flex:1; }
.lp-plan li { font-size:14px; color:#44403c; padding:7px 0 7px 24px; position:relative; border-top:1px solid #f0ead9; }
.lp-plan li::before { content:""; position:absolute; left:2px; top:13px; width:12px; height:7px; border-left:2px solid #d4a017; border-bottom:2px solid #d4a017; transform:rotate(-45deg); }
.lp-plan .lp-btn { justify-content:center; width:100%; }
.lp-table-wrap { margin-top:48px; border:1px solid #e7e0cf; background:#fff; box-shadow:0 8px 24px rgba(60,48,16,.05); border-radius:12px; overflow-x:auto; }
.lp-table { width:100%; border-collapse:collapse; font-size:14.5px; min-width:640px; }
.lp-table th,.lp-table td { text-align:left; padding:16px 20px; border-top:1px solid #f0ead9; }
.lp-table thead th { border-top:none; font-size:13px; letter-spacing:.04em; text-transform:uppercase; color:#78716c; font-weight:600; background:#faf6ec; }
.lp-table td:first-child { color:#78716c; }
.lp-table td.us { font-weight:600; color:#1c1917; background:#fdfaf2; }
.lp-foot-note { font-size:12.5px; color:#8a8378; margin-top:14px; }
.lp-faq { margin-top:40px; border-top:1px solid #e7e0cf; }
.lp-faq details { border-bottom:1px solid #e7e0cf; padding:20px 4px; }
.lp-faq summary { font-size:16px; font-weight:600; cursor:pointer; list-style:none; display:flex; justify-content:space-between; gap:16px; }
.lp-faq summary::-webkit-details-marker { display:none; }
.lp-faq summary::after { content:"+"; color:#d4a017; font-weight:400; }
.lp-faq details[open] summary::after { content:"–"; }
.lp-faq p { font-size:15px; line-height:1.65; color:#57534e; margin:14px 0 2px; max-width:760px; }
.lp-final { text-align:center; padding:96px 0; background:radial-gradient(800px 380px at 50% 120%, rgba(212,160,23,.18), transparent 65%), #0c0b09; color:#f5f5f4; }
.lp-final h2 { font-size:36px; letter-spacing:-.02em; margin:0 0 14px; }
.lp-final p { color:#b8b4ac; font-size:17px; margin:0 auto 32px; max-width:560px; line-height:1.6; }
.lp-footer { border-top:1px solid #26231d; padding:40px 0; background:#0c0b09; color:#f5f5f4; }
.lp-footer-in { display:flex; justify-content:space-between; align-items:center; gap:24px; flex-wrap:wrap; }
.lp-footer nav { display:flex; gap:28px; font-size:14px; color:#a8a29e; flex-wrap:wrap; }
.lp-footer nav a:hover { color:#f5f5f4; }
.lp-copy { font-size:12.5px; color:#78716c; margin-top:24px; line-height:1.6; }
@media (max-width:900px) {
  .lp-app { grid-template-columns:280px 1fr; }
  .lp-side { display:none; }
  .lp-grid,.lp-steps,.lp-plans { grid-template-columns:1fr; }
  .lp-hero h1 { font-size:40px; }
  .lp-sec h2,.lp-final h2 { font-size:29px; }
  .lp-links a:not(.lp-btn) { display:none; }
}
@media (max-width:620px) {
  .lp-app { grid-template-columns:1fr; }
  .lp-list { display:none; }
  .lp-hero { padding:64px 0 56px; }
  .lp-sec { padding:64px 0; }
  .lp-msg { max-width:88%; }
}
`;

const Icon = ({ d }: { d: string }) => (
  <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    <path d={d} />
  </svg>
);

const features = [
  { icon: "M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z", title: "Shared team inbox", text: "Your whole team replies from one business number. Assign conversations, add notes, and never lose a chat on someone's personal phone." },
  { icon: "M13 2 3 14h7l-1 8 10-12h-7l1-8z", title: "Instant welcome replies", text: "Every new lead gets a reply in seconds — day or night — with your services, prices and next step, before they message a competitor." },
  { icon: "M4 6h4M4 12h4M4 18h4M12 6h8M12 12h8M12 18h8", title: "Sales pipeline", text: "Track each lead from first message to payment in clear stages, so follow-ups stop depending on memory and sticky notes." },
  { icon: "M12 3v3M12 18v3M3 12h3M18 12h3M5.6 5.6l2.1 2.1M16.3 16.3l2.1 2.1M18.4 5.6l-2.1 2.1M7.7 16.3l-2.1 2.1", title: "AI-assisted replies", text: "Draft answers to common questions automatically, in your tone. Your team reviews and sends — faster replies, consistent quality." },
  { icon: "m3 11 18-5v12L3 13v-2zM11.6 16.8a3 3 0 1 1-5.8-1.6", title: "Broadcasts and templates", text: "Send offers and updates to your customer list with Meta-approved templates, at Meta's own message rates — zero markup from us." },
  { icon: "M12 22a10 10 0 1 1 10-10M12 6v6l4 2", title: "Follow-up automation", text: "Leads who go quiet get a polite reminder automatically. Most sales are lost to slow follow-up; this closes that gap." },
];

const plans = [
  { name: "Starter", price: "₹999", setup: "+ ₹4,999 one-time setup", featured: false, cta: "Start with Starter", items: ["Shared team inbox, unlimited members", "Instant welcome reply", "Sales pipeline", "Broadcasts with templates", "Zero message markup", "Standard support"] },
  { name: "Growth", price: "₹1,999", setup: "+ ₹4,999 one-time setup", featured: true, cta: "Start with Growth", items: ["Everything in Starter", "AI-assisted replies", "Follow-up automation", "Lead qualification and routing", "Priority support"] },
  { name: "Pro", price: "₹2,999", setup: "+ ₹9,999 one-time setup", featured: false, cta: "Start with Pro", items: ["Everything in Growth", "Multi-team roles and permissions", "Custom automation workflows", "Advanced reporting", "Dedicated support"] },
];

const conversations = [
  { initials: "PS", name: "Priya Sharma", preview: "What are the fees for the A1 batch?", time: "10:24", tag: "New lead", unread: "2", active: true },
  { initials: "RM", name: "Rohan Mehta", preview: "Demo booked for tomorrow, 11 AM", time: "09:58", tag: "Demo booked", unread: "", active: false },
  { initials: "AK", name: "Anjali Kapoor", preview: "Payment done. Please share the receipt", time: "09:31", tag: "Enrolled", unread: "", active: false },
  { initials: "VS", name: "Vikram Singh", preview: "Can I visit your office this weekend?", time: "Yesterday", tag: "Follow-up", unread: "1", active: false },
  { initials: "ND", name: "Neha Desai", preview: "Thank you! The details are clear", time: "Yesterday", tag: "Contacted", unread: "", active: false },
];

const faqs = [
  { q: "Do I need a new number?", a: "You need a number that is not active on the WhatsApp app, since the official WhatsApp Business API takes over that number. Most clients use a fresh SIM for the business; we help you connect it during setup. Your personal WhatsApp stays untouched." },
  { q: "What does setup include?", a: "We connect your number to the official WhatsApp Business API, configure your inbox and pipeline, set up the welcome reply and follow-up automation, and train your team. Most businesses are live within a day." },
  { q: "What do messages cost?", a: "Replies within 24 hours of a customer's message are free. Business-initiated template messages are charged by Meta at its published India rates (about ₹0.86 for marketing, ₹0.12 for utility). We add zero markup — you pay Meta directly." },
  { q: "How is this different from Wati or AiSensy?", a: "Lower monthly cost, unlimited team members, AI and automation included instead of paid add-ons, and no markup on message charges. Setup and support are done for you by our team in Chandigarh, not a help-centre ticket queue." },
  { q: "Can my whole team use it?", a: "Yes. Every plan includes unlimited team members with roles and permissions, so sales, support and management all work from the same inbox without sharing a phone." },
];

export default function LandingPage() {
  return (
    <div className="lp">
      <style dangerouslySetInnerHTML={{ __html: css }} />

      <header className="lp-nav">
        <div className="lp-wrap lp-nav-in">
          <a className="lp-logo" href="/" aria-label="Meeet Creations CRM">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src="/logo-final.svg" alt="Meeet Creations" />
          </a>
          <nav className="lp-links">
            <a href="#features">Features</a>
            <a href="#pricing">Pricing</a>
            <a href="#faq">FAQ</a>
            <a href="/login">Log in</a>
            <a className="lp-btn lp-btn-gold lp-btn-sm" href={WA_DEMO}>Book a demo</a>
          </nav>
        </div>
      </header>

      <section className="lp-hero">
        <div className="lp-wrap">
          <div className="lp-fade">
            <span className="lp-badge">Founding offer — first 17 clients</span>
            <h1>Every WhatsApp lead, answered in five minutes.</h1>
            <p>
              Meeet Creations CRM connects your business number to a shared team
              inbox with instant replies, a sales pipeline and automatic
              follow-ups — so no enquiry waits, and no sale is lost to a slow reply.
            </p>
            <div className="lp-ctas">
              <a className="lp-btn lp-btn-gold" href={WA_DEMO}>Book a free demo</a>
              <a className="lp-btn lp-btn-ghost" href="#pricing">See pricing</a>
            </div>
            <div className="lp-note">Setup done for you in a day · Unlimited team members · Zero message markup</div>
          </div>

          <div className="lp-shot lp-fade2" aria-label="Meeet Creations CRM inbox preview">
            <div className="lp-chrome">
              <span className="lp-dot" /><span className="lp-dot" /><span className="lp-dot" />
              <span className="lp-url">crm.meeetcreations.com/inbox</span>
            </div>
            <div className="lp-app">
              <aside className="lp-side">
                <div className="lp-side-item on">Inbox <span className="n">3</span></div>
                <div className="lp-side-item">Contacts</div>
                <div className="lp-side-item">Pipeline</div>
                <div className="lp-side-item">Broadcasts</div>
                <div className="lp-side-item">Automation</div>
                <div className="lp-side-item">Reports</div>
                <div className="lp-side-item">Settings</div>
              </aside>
              <div className="lp-list">
                <div className="lp-list-h">Conversations <span>All</span></div>
                {conversations.map((c) => (
                  <div key={c.name} className={`lp-row${c.active ? " on" : ""}`}>
                    <div className="lp-av">{c.initials}</div>
                    <div className="lp-row-main">
                      <div className="lp-row-top">
                        <span className="lp-name">{c.name}</span>
                        <span className="lp-time">{c.time}</span>
                      </div>
                      <div className="lp-prev">{c.preview}</div>
                      <span className="lp-tag">{c.tag}</span>
                    </div>
                    {c.unread ? <span className="lp-unread">{c.unread}</span> : null}
                  </div>
                ))}
              </div>
              <div className="lp-chat">
                <div className="lp-chat-h">
                  <div className="lp-av">PS</div>
                  <div>
                    <div className="lp-name">Priya Sharma</div>
                    <div className="sub">+91 98XXX XX210 · via Meta ad</div>
                  </div>
                  <span className="lp-stage">Pipeline: <b>New lead</b></span>
                </div>
                <div className="lp-msgs">
                  <div className="lp-msg in">Hi, I saw your ad. What are the fees for the A1 batch, and when does it start?</div>
                  <div className="lp-sys">Welcome reply sent automatically · 8 seconds</div>
                  <div className="lp-msg out">Hello Priya, thank you for reaching out. The A1 batch starts Monday, 7–8 PM, and the fee is ₹25,000 for the full course. Would you like a free demo class tomorrow?</div>
                  <div className="lp-msg in">Yes, tomorrow evening works for me.</div>
                  <div className="lp-sys">Lead added to pipeline · Demo follow-up scheduled</div>
                </div>
                <div className="lp-input"><span>Write a reply…</span><b>Send</b></div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="lp-trust">
        <div className="lp-wrap">
          <p>Built for businesses that run on WhatsApp</p>
          <div className="lp-trust-row">
            <span>Coaching</span><span>Immigration</span><span>Clinics</span><span>Salons</span><span>Real Estate</span>
          </div>
        </div>
      </section>

      <section className="lp-sec" id="features">
        <div className="lp-wrap">
          <div className="lp-eyebrow">Features</div>
          <h2>Everything between a lead and a sale</h2>
          <p className="lead">One workspace for your number, your team and your follow-ups — set up for you, priced for small businesses.</p>
          <div className="lp-grid">
            {features.map((f) => (
              <div className="lp-cell" key={f.title}>
                <Icon d={f.icon} />
                <h3>{f.title}</h3>
                <p>{f.text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="lp-sec alt">
        <div className="lp-wrap">
          <div className="lp-eyebrow">How it works</div>
          <h2>Live in a day, without the technical work</h2>
          <div className="lp-steps">
            <div className="lp-step">
              <div className="num">1</div>
              <h3>Connect your number</h3>
              <p>We connect your business number to the official WhatsApp Business API and verify your business profile with Meta.</p>
            </div>
            <div className="lp-step">
              <div className="num">2</div>
              <h3>We set up your system</h3>
              <p>Inbox, pipeline stages, welcome reply and follow-up automation are configured for your business, and your team is trained.</p>
            </div>
            <div className="lp-step">
              <div className="num">3</div>
              <h3>Leads get answered</h3>
              <p>Every enquiry receives an instant reply and enters your pipeline. Your team picks up warm conversations, not cold ones.</p>
            </div>
          </div>
        </div>
      </section>

      <section className="lp-sec" id="pricing">
        <div className="lp-wrap">
          <div className="lp-eyebrow">Pricing</div>
          <h2>Simple pricing, no per-seat surprises</h2>
          <p className="lead">Every plan includes unlimited team members and zero markup on Meta message charges. Founding pricing for our first 17 clients.</p>
          <div className="lp-plans">
            {plans.map((p) => (
              <div className={`lp-plan${p.featured ? " featured" : ""}`} key={p.name}>
                <div className="pname">{p.name}{p.featured ? <span className="lp-pop">Most popular</span> : null}</div>
                <div className="lp-price">{p.price}<span>/month</span></div>
                <div className="lp-setup">{p.setup}</div>
                <ul>
                  {p.items.map((i) => <li key={i}>{i}</li>)}
                </ul>
                <a className={`lp-btn ${p.featured ? "lp-btn-gold" : "lp-btn-ghost"}`} href={WA_DEMO}>{p.cta}</a>
              </div>
            ))}
          </div>
          <p className="lp-foot-note">Full plan details on the <a href="/pricing" style={{ color: "#d4a017" }}>pricing page</a>. Meta message charges apply at Meta's published rates.</p>
        </div>
      </section>

      <section className="lp-sec alt">
        <div className="lp-wrap">
          <div className="lp-eyebrow">Comparison</div>
          <h2>How we compare</h2>
          <div className="lp-table-wrap">
            <table className="lp-table">
              <thead>
                <tr><th></th><th>Meeet Creations CRM</th><th>Wati</th><th>AiSensy</th></tr>
              </thead>
              <tbody>
                <tr><td>Monthly plan</td><td className="us">From ₹999</td><td>₹2,699+</td><td>₹1,500+</td></tr>
                <tr><td>Team members</td><td className="us">Unlimited</td><td>3 included</td><td>Owner + 5 agents</td></tr>
                <tr><td>Chatbot and AI replies</td><td className="us">Included</td><td>Limited by plan</td><td>₹1,350–2,500 extra</td></tr>
                <tr><td>Message charges</td><td className="us">Meta rate, 0% markup</td><td>Markup applies</td><td>₹1.09 per marketing message</td></tr>
                <tr><td>Setup and training</td><td className="us">Done for you</td><td>Self-service</td><td>Self-service</td></tr>
              </tbody>
            </table>
          </div>
          <p className="lp-foot-note">Competitor prices from public pricing pages, December 2026. Plans and rates may change.</p>
        </div>
      </section>

      <section className="lp-sec" id="faq">
        <div className="lp-wrap">
          <div className="lp-eyebrow">FAQ</div>
          <h2>Common questions</h2>
          <div className="lp-faq">
            {faqs.map((f) => (
              <details key={f.q}>
                <summary>{f.q}</summary>
                <p>{f.a}</p>
              </details>
            ))}
          </div>
        </div>
      </section>

      <section className="lp-final">
        <div className="lp-wrap">
          <h2>See it on your own leads</h2>
          <p>Book a short demo on WhatsApp. We will show you the inbox, the automation and the pipeline — and exactly what setup looks like for your business.</p>
          <a className="lp-btn lp-btn-gold" href={WA_DEMO} style={{ padding: "13px 26px", fontSize: 15 }}>Book a free demo</a>
          <div className="lp-note">Or message us at +91 80000 06591</div>
        </div>
      </section>

      <footer className="lp-footer">
        <div className="lp-wrap">
          <div className="lp-footer-in">
            <a className="lp-logo" href="/" aria-label="Meeet Creations CRM">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src="/logo-final.svg" alt="Meeet Creations" />
            </a>
            <nav>
              <a href="#features">Features</a>
              <a href="/pricing">Pricing</a>
              <a href="/privacy-policy">Privacy Policy</a>
              <a href="/login">Log in</a>
            </nav>
          </div>
          <p className="lp-copy">
            © 2026 Meeet Creations, Chandigarh. WhatsApp is a trademark of Meta Platforms, Inc.
            Meeet Creations CRM is not affiliated with or endorsed by Meta.
          </p>
        </div>
      </footer>
    </div>
  );
}
