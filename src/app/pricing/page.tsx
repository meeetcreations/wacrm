export const metadata = {
  title: "Pricing — Meeet Creations CRM",
  description: "WhatsApp CRM jo lead ko 5 minute mein reply kare. Setup ₹4,999 + ₹999/month, Founding offer — first 17 clients.",
};

const WA = "https://wa.me/918000006591?text=" + encodeURIComponent("Hi! Mujhe Meeet Creations CRM ka Founding offer — first 17 clients chahiye.");

const glass: React.CSSProperties = {
  background: "rgba(255,255,255,0.06)",
  backdropFilter: "blur(16px) saturate(160%)",
  WebkitBackdropFilter: "blur(16px) saturate(160%)",
  border: "1px solid rgba(245,166,35,0.35)",
  borderRadius: 20,
  boxShadow: "inset 0 1px 0 rgba(255,255,255,.25), 0 18px 40px rgba(0,0,0,.45)",
  padding: 28,
};

export default function PricingPage() {
  return (
    <main style={{ minHeight: "100vh", background: "radial-gradient(900px 500px at 85% -10%, rgba(245,166,35,.18), transparent 60%), radial-gradient(700px 450px at -10% 110%, rgba(232,118,45,.14), transparent 60%), #050505", color: "#fff", fontFamily: "system-ui, sans-serif", padding: "56px 20px 72px" }}>
      <div style={{ maxWidth: 980, margin: "0 auto", textAlign: "center" }}>
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src="/logo-final.svg" alt="Meeet Creations" style={{ width: 190, maxWidth: "70vw", height: "auto", margin: "0 auto 10px" }} />
        <h1 style={{ fontSize: "clamp(30px,5vw,48px)", margin: "12px 0 8px", lineHeight: 1.15 }}>
          Lead aate hi <span style={{ color: "#f5a623" }}>5 minute mein reply</span> — automatic.
        </h1>
        <p style={{ color: "#cfcfcf", fontSize: 18, maxWidth: 680, margin: "0 auto 36px" }}>
          Meeet Creations WhatsApp CRM: shared team inbox, instant welcome reply, follow-up reminder aur sales pipeline — ek hi jagah.
        </p>

        <div style={{ ...glass, maxWidth: 460, margin: "0 auto 40px", textAlign: "left" }}>
          <div style={{ color: "#f5a623", fontWeight: 700, letterSpacing: 1, fontSize: 13 }}>7-DAY FREE TRIAL</div>
          <div style={{ fontSize: 42, fontWeight: 800, margin: "10px 0 2px" }}>₹999<span style={{ fontSize: 18, color: "#bbb" }}>/month</span></div>
          <div style={{ color: "#ddd", marginBottom: 18 }}>+ one-time setup <b>₹4,999</b> (number connect, automation, team training included)</div>
          <ul style={{ lineHeight: 2, paddingLeft: 20, margin: "0 0 24px" }}>
            <li>Unlimited team members — seat limit nahi</li>
            <li>Instant welcome reply + lead pipeline</li>
            <li>24-hour follow-up reminder</li>
            <li>Broadcast + approved templates</li>
            <li>AI reply assistant included</li>
            <li>Message charges seedha Meta rate par — zero markup</li>
          </ul>
          <a href={WA} style={{ display: "block", textAlign: "center", background: "linear-gradient(135deg,#f5a623,#e8762d)", color: "#111", fontWeight: 800, padding: "15px 20px", borderRadius: 14, textDecoration: "none", boxShadow: "0 10px 26px rgba(245,166,35,.35)" }}>
            WhatsApp par free trial shuru karo
          </a>
          <div style={{ textAlign: "center", color: "#aaa", fontSize: 13, marginTop: 12 }}>+91 80000 06591 · Chandigarh</div>
        </div>

        <h2 style={{ fontSize: 26, marginBottom: 18 }}>Market se compare karo</h2>
        <div style={{ overflowX: "auto" }}>
          <table style={{ width: "100%", borderCollapse: "collapse", minWidth: 620, fontSize: 15 }}>
            <thead>
              <tr style={{ color: "#f5a623", textAlign: "left" }}>
                <th style={{ padding: 12 }}></th><th style={{ padding: 12 }}>Meeet Creations</th><th style={{ padding: 12 }}>Wati</th><th style={{ padding: 12 }}>AiSensy</th>
              </tr>
            </thead>
            <tbody style={{ color: "#e8e8e8" }}>
              {[
                ["Monthly plan", "₹999", "₹2,699+", "₹1,500+"],
                ["Team members", "Unlimited", "3 users", "5 agents"],
                ["Chatbot / AI", "Included", "Plan mein limited", "₹1,350–2,500 extra"],
                ["Message markup", "Zero — Meta rate", "Markup", "~26% markup"],
                ["Ads + CRM bundle", "Haan — lead bhi, system bhi", "Nahi", "Nahi"],
              ].map((r) => (
                <tr key={r[0]} style={{ borderTop: "1px solid rgba(255,255,255,.12)" }}>
                  {r.map((c, i) => <td key={i} style={{ padding: 12, textAlign: "left", fontWeight: i === 1 ? 700 : 400, color: i === 1 ? "#ffd27a" : undefined }}>{c}</td>)}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <p style={{ color: "#888", fontSize: 13, marginTop: 28 }}>Competitor prices Dec 2026 ke public pricing pages se. Meta message charges alag se Meta rate par lagte hain.</p>
      </div>
    </main>
  );
}
