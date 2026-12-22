import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Meeet Creations CRM — The 5-Minute WhatsApp Reply System",
  description:
    "Meeet Creations CRM replies to every WhatsApp lead within minutes, tracks it in a sales pipeline, and follows up automatically. Plans from ₹999/month with zero markup on Meta message charges.",
  robots: { index: true, follow: true },
};

const WA =
  "https://wa.me/918000006591?text=" +
  encodeURIComponent(
    "Hi! I would like a demo of Meeet Creations CRM under the founding offer."
  );

const GOLD = "#f5a623";
const GOLD_LIGHT = "#ffd479";

const css = `
  .mc-wrap{max-width:1160px;margin:0 auto;padding:0 20px}
  .mc-glass{background:rgba(255,255,255,.055);backdrop-filter:blur(18px) saturate(160%);-webkit-backdrop-filter:blur(18px) saturate(160%);border:1px solid rgba(245,166,35,.28);border-radius:22px;box-shadow:inset 0 1px 0 rgba(255,255,255,.22),0 20px 44px rgba(0,0,0,.45)}
  .mc-card{transition:transform .25s ease,border-color .25s ease}
  .mc-card:hover{transform:translateY(-4px);border-color:rgba(245,166,35,.65)}
  .mc-btn{display:inline-block;padding:14px 28px;border-radius:999px;font-weight:700;font-size:16px;text-decoration:none;transition:transform .2s ease,box-shadow .2s ease}
  .mc-btn-gold{background:linear-gradient(135deg,#ffd479,#f5a623 55%,#d97c06);color:#1a1000;box-shadow:0 12px 30px rgba(245,166,35,.35),inset 0 1px 0 rgba(255,255,255,.6)}
  .mc-btn-gold:hover{transform:translateY(-2px);box-shadow:0 18px 38px rgba(245,166,35,.45),inset 0 1px 0 rgba(255,255,255,.6)}
  .mc-btn-ghost{background:rgba(255,255,255,.06);color:#fff;border:1px solid rgba(255,255,255,.25);backdrop-filter:blur(12px)}
  .mc-btn-ghost:hover{transform:translateY(-2px);border-color:rgba(245,166,35,.7)}
  .mc-grid3{display:grid;grid-template-columns:repeat(3,1fr);gap:20px}
  .mc-grid2{display:grid;grid-template-columns:1fr 1fr;gap:48px;align-items:center}
  .mc-nav-links{display:flex;gap:28px;align-items:center}
  .mc-nav-links a{color:#ddd;text-decoration:none;font-size:15px;font-weight:600}
  .mc-nav-links a:hover{color:${GOLD_LIGHT}}
  details.mc-faq{padding:20px 24px}
  details.mc-faq summary{cursor:pointer;font-weight:700;font-size:17px;list-style:none}
  details.mc-faq summary::-webkit-details-marker{display:none}
  details.mc-faq summary::after{content:"+";float:right;color:${GOLD};font-size:22px;line-height:1}
  details.mc-faq[open] summary::after{content:"–"}
  .mc-table{width:100%;border-collapse:collapse;font-size:15px}
  .mc-table th,.mc-table td{padding:14px 16px;text-align:left;border-bottom:1px solid rgba(255,255,255,.1)}
  @media(max-width:900px){.mc-grid3{grid-template-columns:1fr}.mc-grid2{grid-template-columns:1fr;gap:36px}.mc-nav-links a.mc-hide{display:none}}
`;

const features = [
  { icon: "💬", title: "Shared Team Inbox", text: "Your whole team replies from one business number. Every chat is saved on the lead — no more enquiries lost on a staff member's personal phone." },
  { icon: "⚡", title: "Instant Welcome Automation", text: "The moment a new lead messages you, they get a warm, professional reply and land straight in your pipeline. Even at 2 AM." },
  { icon: "📊", title: "Sales Pipeline", text: "See every enquiry move from New Lead to Won on one board. You always know who needs a call, a demo, or a gentle nudge." },
  { icon: "🤖", title: "AI Replies", text: "Common questions about fees, timings, and location are answered instantly by AI trained on your business — your team steps in only when it matters." },
  { icon: "📣", title: "Broadcast Campaigns", text: "Send offers, batch announcements, and reminders to your opted-in customers with Meta-approved templates, at Meta's own message rate." },
  { icon: "🔁", title: "Automatic Follow-Ups", text: "A lead goes silent? The system follows up for you on schedule, so interested customers never slip away because someone forgot." },
];

const steps = [
  { n: "1", title: "We connect your number", text: "We set up your business WhatsApp number on the official Meta API, verify your business, and configure everything for you." },
  { n: "2", title: "Automation goes live", text: "Welcome replies, pipeline stages, follow-ups, and AI answers are built around how your business actually sells." },
  { n: "3", title: "You watch leads convert", text: "Every enquiry is answered in minutes and tracked to closure. You check one dashboard instead of chasing screenshots." },
];

const plans = [
  { name: "Starter", price: "₹999", note: "+ ₹4,999 one-time setup", blurb: "Team inbox, instant welcome reply, pipeline, and broadcasts.", featured: false },
  { name: "Growth", price: "₹1,999", note: "+ ₹4,999 one-time setup", blurb: "Everything in Starter, plus AI replies and follow-up automation.", featured: true },
  { name: "Pro", price: "₹2,999", note: "+ ₹9,999 one-time setup", blurb: "Custom automation, multi-team setup, and dedicated support.", featured: false },
];

const comparison: string[][] = [
  ["Monthly plan", "₹999 onwards", "₹2,699+", "₹1,500+"],
  ["Team members", "Unlimited", "3 users included", "Owner + 5 agents"],
  ["Chatbot / AI replies", "Included in Growth", "Limited by plan", "₹1,350–2,500 extra"],
  ["Message charges", "Meta rate — zero markup", "Markup applies", "Markup applies"],
  ["Setup", "Done for you, end to end", "Self-serve", "Self-serve"],
];

const faqs = [
  { q: "Do I need a new phone number?", a: "You need a number that is not currently active on the WhatsApp mobile app. Most businesses take a fresh SIM for this, and we guide you through it. Your existing personal and calling numbers stay exactly as they are." },
  { q: "What do Meta message charges cost?", a: "Meta charges per delivered template message — currently ₹0.8631 for marketing and about ₹0.115 for utility messages to Indian numbers. With us you pay Meta's rate directly, with zero markup from our side. Replies within the 24-hour service window are covered by Meta's free service allowance." },
  { q: "How long does setup take?", a: "Once your number and business documents are ready, we typically have your inbox, automation, and pipeline live within a few working days, including Meta's verification steps." },
  { q: "Can my whole team use it?", a: "Yes. Every plan includes unlimited team members with role-based access, so your counsellors, sales staff, and managers all work from the same inbox and pipeline." },
  { q: "What is the founding offer?", a: "Our first 17 clients lock in founding pricing — setup from ₹4,999 and plans from ₹999/month — with the complete done-for-you setup included. Once the founding seats are filled, standard pricing applies." },
];

function SectionTitle({ kicker, title, sub }: { kicker: string; title: string; sub?: string }) {
  return (
    <div style={{ textAlign: "center", maxWidth: 720, margin: "0 auto 44px" }}>
      <div style={{ color: GOLD, fontWeight: 800, letterSpacing: 2, fontSize: 13, textTransform: "uppercase" }}>{kicker}</div>
      <h2 style={{ fontSize: "clamp(28px,4vw,40px)", margin: "12px 0", lineHeight: 1.15 }}>{title}</h2>
      {sub ? <p style={{ color: "#bbb", fontSize: 17, lineHeight: 1.6, margin: 0 }}>{sub}</p> : null}
    </div>
  );
}

export default function LandingPage() {
  return (
    <main
      style={{
        minHeight: "100vh",
        background:
          "radial-gradient(900px 500px at 15% -5%, rgba(245,166,35,.22), transparent 60%), radial-gradient(800px 480px at 90% 10%, rgba(245,166,35,.12), transparent 60%), radial-gradient(700px 600px at 50% 110%, rgba(245,166,35,.10), transparent 60%), #070605",
        color: "#fff",
        fontFamily: "var(--font-sans), Inter, system-ui, sans-serif",
        overflowX: "hidden",
      }}
    >
      <style dangerouslySetInnerHTML={{ __html: css }} />

      <header className="mc-wrap" style={{ display: "flex", justifyContent: "space-between", alignItems: "center", paddingTop: 22, paddingBottom: 22 }}>
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src="/logo-final.svg" alt="Meeet Creations" style={{ height: 46, width: "auto" }} />
        <nav className="mc-nav-links">
          <a className="mc-hide" href="#features">Features</a>
          <a className="mc-hide" href="#how">How it works</a>
          <a className="mc-hide" href="/pricing">Pricing</a>
          <a href="/login">Login</a>
          <a href={WA} className="mc-btn mc-btn-gold" style={{ padding: "10px 22px", fontSize: 15 }}>Book a Demo</a>
        </nav>
      </header>

      <section className="mc-wrap" style={{ paddingTop: 56, paddingBottom: 72 }}>
        <div className="mc-grid2">
          <div>
            <div className="mc-glass" style={{ display: "inline-block", padding: "8px 16px", borderRadius: 999, fontSize: 13, fontWeight: 700, color: GOLD_LIGHT }}>
              Founding offer — first 17 clients only
            </div>
            <h1 style={{ fontSize: "clamp(38px,5.4vw,60px)", lineHeight: 1.08, margin: "22px 0 18px" }}>
              Every WhatsApp lead answered in{" "}
              <span style={{ background: "linear-gradient(90deg,#ffd479,#f5a623)", WebkitBackgroundClip: "text", backgroundClip: "text", color: "transparent" }}>
                5 minutes.
              </span>
            </h1>
            <p style={{ color: "#ccc", fontSize: 19, lineHeight: 1.65, margin: "0 0 30px" }}>
              Most businesses don&apos;t have a lead problem — they have a &ldquo;what happens in the next
              5 minutes&rdquo; problem. Meeet Creations CRM replies instantly, tracks every enquiry in
              a pipeline, and follows up automatically, so no lead ever waits for a callback that
              comes too late.
            </p>
            <div style={{ display: "flex", gap: 14, flexWrap: "wrap" }}>
              <a href={WA} className="mc-btn mc-btn-gold">Get a Free Demo on WhatsApp</a>
              <a href="/pricing" className="mc-btn mc-btn-ghost">See Pricing</a>
            </div>
            <div style={{ display: "flex", gap: 28, flexWrap: "wrap", marginTop: 38 }}>
              {[
                ["5 min", "first reply, every time"],
                ["24/7", "automation never sleeps"],
                ["₹999/mo", "plans that start small"],
                ["0%", "markup on Meta rates"],
              ].map(([big, small]) => (
                <div key={big}>
                  <div style={{ fontSize: 24, fontWeight: 800, color: GOLD_LIGHT }}>{big}</div>
                  <div style={{ color: "#999", fontSize: 13 }}>{small}</div>
                </div>
              ))}
            </div>
          </div>

          <div className="mc-glass" style={{ padding: 26, borderRadius: 28 }}>
            <div style={{ display: "flex", alignItems: "center", gap: 12, marginBottom: 18 }}>
              <div style={{ width: 42, height: 42, borderRadius: "50%", background: "linear-gradient(135deg,#ffd479,#d97c06)", display: "flex", alignItems: "center", justifyContent: "center", fontWeight: 900, color: "#1a1000" }}>M</div>
              <div>
                <div style={{ fontWeight: 800 }}>Your Business</div>
                <div style={{ color: "#8f8", fontSize: 13 }}>● online — replies instantly</div>
              </div>
              <div style={{ marginLeft: "auto", background: "rgba(245,166,35,.18)", color: GOLD_LIGHT, padding: "5px 12px", borderRadius: 999, fontSize: 12, fontWeight: 800 }}>NEW LEAD</div>
            </div>
            <div style={{ background: "rgba(255,255,255,.09)", borderRadius: "16px 16px 16px 4px", padding: "12px 16px", maxWidth: "82%", marginBottom: 12, lineHeight: 1.5 }}>
              Hi, I saw your ad. What are the fees and batch timings?
              <div style={{ color: "#888", fontSize: 11, marginTop: 4 }}>9:41 PM</div>
            </div>
            <div style={{ background: "linear-gradient(135deg,rgba(245,166,35,.32),rgba(245,166,35,.16))", border: "1px solid rgba(245,166,35,.4)", borderRadius: "16px 16px 4px 16px", padding: "12px 16px", maxWidth: "86%", marginLeft: "auto", marginBottom: 12, lineHeight: 1.5 }}>
              Welcome! Thanks for reaching out. Our next batch starts Monday, and I have saved
              your seat for a free demo. Shall I book you for tomorrow at 11 AM?
              <div style={{ color: "#cba", fontSize: 11, marginTop: 4 }}>9:41 PM ✓✓ · sent automatically</div>
            </div>
            <div style={{ display: "flex", gap: 8, flexWrap: "wrap", marginTop: 18 }}>
              {["New Lead", "Contacted", "Demo Booked", "Won"].map((stage, i) => (
                <span
                  key={stage}
                  style={{
                    padding: "7px 14px",
                    borderRadius: 999,
                    fontSize: 13,
                    fontWeight: 700,
                    background: i === 2 ? "linear-gradient(135deg,#ffd479,#f5a623)" : "rgba(255,255,255,.08)",
                    color: i === 2 ? "#1a1000" : "#bbb",
                    border: "1px solid rgba(255,255,255,.14)",
                  }}
                >
                  {stage}
                </span>
              ))}
            </div>
            <p style={{ color: "#999", fontSize: 13, margin: "16px 0 0" }}>
              Lead captured, answered, and moved to Demo Booked — before your team even saw the phone.
            </p>
          </div>
        </div>
      </section>

      <section className="mc-wrap" style={{ paddingTop: 40, paddingBottom: 72 }}>
        <SectionTitle
          kicker="The Problem"
          title="Leads don't go cold. They get answered late."
          sub="You spend on ads to make the phone ring — then the enquiry sits unread, the follow-up is forgotten, and the customer joins whoever replied first."
        />
        <div className="mc-grid3">
          {[
            ["⏳", "Slow first replies", "An enquiry answered after hours is an enquiry your competitor already closed. Speed is the first filter customers use."],
            ["📱", "Chats scattered everywhere", "Leads live on personal phones and in screenshots. When a staff member leaves, your customer history leaves with them."],
            ["🕳️", "No follow-up system", "Most sales need more than one touch. Without automatic follow-ups, interested leads quietly disappear."],
          ].map(([icon, title, text]) => (
            <div key={title} className="mc-glass mc-card" style={{ padding: 28 }}>
              <div style={{ fontSize: 30 }}>{icon}</div>
              <h3 style={{ margin: "14px 0 8px", fontSize: 20 }}>{title}</h3>
              <p style={{ color: "#bbb", lineHeight: 1.65, margin: 0 }}>{text}</p>
            </div>
          ))}
        </div>
      </section>

      <section id="features" className="mc-wrap" style={{ paddingTop: 40, paddingBottom: 72 }}>
        <SectionTitle
          kicker="Features"
          title="One system for every WhatsApp conversation"
          sub="Built on Meta's official WhatsApp Business API — the same platform the big brands use, set up and managed for you."
        />
        <div className="mc-grid3">
          {features.map((f) => (
            <div key={f.title} className="mc-glass mc-card" style={{ padding: 28 }}>
              <div style={{ fontSize: 30 }}>{f.icon}</div>
              <h3 style={{ margin: "14px 0 8px", fontSize: 20 }}>{f.title}</h3>
              <p style={{ color: "#bbb", lineHeight: 1.65, margin: 0 }}>{f.text}</p>
            </div>
          ))}
        </div>
      </section>

      <section id="how" className="mc-wrap" style={{ paddingTop: 40, paddingBottom: 72 }}>
        <SectionTitle kicker="How It Works" title="Live in three simple steps" sub="No technical work at your end. We handle Meta verification, setup, automation, and team training." />
        <div className="mc-grid3">
          {steps.map((s) => (
            <div key={s.n} className="mc-glass mc-card" style={{ padding: 30, textAlign: "center" }}>
              <div style={{ width: 56, height: 56, margin: "0 auto", borderRadius: "50%", background: "linear-gradient(135deg,#ffd479,#d97c06)", color: "#1a1000", fontSize: 24, fontWeight: 900, display: "flex", alignItems: "center", justifyContent: "center", boxShadow: "0 12px 28px rgba(245,166,35,.4)" }}>
                {s.n}
              </div>
              <h3 style={{ margin: "18px 0 8px", fontSize: 20 }}>{s.title}</h3>
              <p style={{ color: "#bbb", lineHeight: 1.65, margin: 0 }}>{s.text}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="mc-wrap" style={{ paddingTop: 40, paddingBottom: 72 }}>
        <SectionTitle kicker="Pricing" title="Honest pricing, zero message markup" sub="Founding offer for our first 17 clients. Every plan includes unlimited team members and done-for-you setup." />
        <div className="mc-grid3">
          {plans.map((p) => (
            <div
              key={p.name}
              className="mc-glass mc-card"
              style={{
                padding: 32,
                textAlign: "center",
                borderColor: p.featured ? "rgba(245,166,35,.85)" : undefined,
              }}
            >
              {p.featured ? (
                <div style={{ display: "inline-block", background: "linear-gradient(135deg,#ffd479,#f5a623)", color: "#1a1000", fontWeight: 800, fontSize: 12, padding: "5px 14px", borderRadius: 999, marginBottom: 14 }}>
                  MOST POPULAR
                </div>
              ) : null}
              <h3 style={{ margin: "0 0 6px", fontSize: 20 }}>{p.name}</h3>
              <div style={{ fontSize: 44, fontWeight: 900 }}>
                {p.price}
                <span style={{ fontSize: 16, color: "#aaa", fontWeight: 600 }}>/month</span>
              </div>
              <div style={{ color: GOLD_LIGHT, fontSize: 14, fontWeight: 700, marginBottom: 14 }}>{p.note}</div>
              <p style={{ color: "#bbb", lineHeight: 1.6, margin: "0 0 22px" }}>{p.blurb}</p>
              <a href="/pricing" className={p.featured ? "mc-btn mc-btn-gold" : "mc-btn mc-btn-ghost"} style={{ padding: "12px 26px", fontSize: 15 }}>
                View {p.name} Plan
              </a>
            </div>
          ))}
        </div>
        <p style={{ textAlign: "center", color: "#888", fontSize: 14, marginTop: 24 }}>
          Meta message charges are billed at Meta&apos;s own rate — we add zero markup. Full details on the{" "}
          <a href="/pricing" style={{ color: GOLD_LIGHT }}>pricing page</a>.
        </p>
      </section>

      <section className="mc-wrap" style={{ paddingTop: 40, paddingBottom: 72 }}>
        <SectionTitle kicker="Comparison" title="Why businesses switch to us" />
        <div className="mc-glass" style={{ padding: "10px 14px", overflowX: "auto" }}>
          <table className="mc-table">
            <thead>
              <tr>
                <th style={{ color: "#999" }}></th>
                <th style={{ color: GOLD_LIGHT }}>Meeet Creations CRM</th>
                <th>Wati</th>
                <th>AiSensy</th>
              </tr>
            </thead>
            <tbody>
              {comparison.map((row) => (
                <tr key={row[0]}>
                  <td style={{ fontWeight: 700 }}>{row[0]}</td>
                  <td style={{ color: GOLD_LIGHT, fontWeight: 700 }}>{row[1]}</td>
                  <td style={{ color: "#bbb" }}>{row[2]}</td>
                  <td style={{ color: "#bbb" }}>{row[3]}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <p style={{ color: "#777", fontSize: 13, marginTop: 14 }}>
          Competitor figures from their public India pricing pages, December 2026. Plans and rates may change; verify before purchase.
        </p>
      </section>

      <section className="mc-wrap" style={{ paddingTop: 40, paddingBottom: 72, maxWidth: 860 }}>
        <SectionTitle kicker="FAQ" title="Questions, answered" />
        <div style={{ display: "grid", gap: 14 }}>
          {faqs.map((f) => (
            <details key={f.q} className="mc-glass mc-faq">
              <summary>{f.q}</summary>
              <p style={{ color: "#bbb", lineHeight: 1.7, margin: "14px 0 2px" }}>{f.a}</p>
            </details>
          ))}
        </div>
      </section>

      <section className="mc-wrap" style={{ paddingBottom: 80 }}>
        <div
          className="mc-glass"
          style={{
            padding: "56px 32px",
            textAlign: "center",
            background:
              "radial-gradient(600px 300px at 50% 0%, rgba(245,166,35,.28), transparent 70%), rgba(255,255,255,.05)",
          }}
        >
          <h2 style={{ fontSize: "clamp(28px,4vw,42px)", margin: "0 0 14px", lineHeight: 1.15 }}>
            Your next lead is already on its way.
            <br />
            <span style={{ color: GOLD_LIGHT }}>Be the business that replies first.</span>
          </h2>
          <p style={{ color: "#ccc", fontSize: 18, lineHeight: 1.65, maxWidth: 620, margin: "0 auto 30px" }}>
            Message us on WhatsApp for a live demo. We will show you the exact system your
            customers will experience — in about 90 seconds.
          </p>
          <a href={WA} className="mc-btn mc-btn-gold" style={{ fontSize: 18, padding: "16px 36px" }}>
            Chat on WhatsApp: +91 80000 06591
          </a>
          <div style={{ color: "#999", fontSize: 14, marginTop: 16 }}>
            Founding offer — first 17 clients lock in founding pricing.
          </div>
        </div>
      </section>

      <footer style={{ borderTop: "1px solid rgba(255,255,255,.1)", padding: "36px 0 44px" }}>
        <div className="mc-wrap" style={{ display: "flex", justifyContent: "space-between", alignItems: "center", gap: 24, flexWrap: "wrap" }}>
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src="/logo-final.svg" alt="Meeet Creations" style={{ height: 40, width: "auto" }} />
          <div style={{ color: "#999", fontSize: 14, lineHeight: 1.7 }}>
            Meeet Creations · Chandigarh, India
            <br />
            <a href="mailto:info@meeetcreations.com" style={{ color: "#bbb" }}>info@meeetcreations.com</a>
            {" · "}
            <a href={WA} style={{ color: "#bbb" }}>+91 80000 06591</a>
          </div>
          <div style={{ display: "flex", gap: 22, fontSize: 14 }}>
            <a href="/pricing" style={{ color: "#bbb", textDecoration: "none" }}>Pricing</a>
            <a href="/privacy-policy" style={{ color: "#bbb", textDecoration: "none" }}>Privacy Policy</a>
            <a href="/login" style={{ color: "#bbb", textDecoration: "none" }}>Login</a>
          </div>
        </div>
        <div className="mc-wrap" style={{ color: "#666", fontSize: 13, marginTop: 24 }}>
          © 2026 Meeet Creations. WhatsApp is a trademark of Meta Platforms, Inc. This product is not affiliated with or endorsed by Meta.
        </div>
      </footer>
    </main>
  );
}
