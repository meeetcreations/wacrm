export const metadata = {
  title: "Pricing — Meeet Creations CRM",
  description:
    "Meeet Creations WhatsApp CRM pricing. Starter ₹999/month, Growth ₹1,999/month, Pro ₹2,999/month. Founding offer for the first 17 clients.",
};

const waLink = (plan: string) =>
  "https://wa.me/918000006591?text=" +
  encodeURIComponent(
    `Hi! I would like to get started with the ${plan} plan of Meeet Creations CRM under the founding offer.`
  );

const glass: React.CSSProperties = {
  background: "rgba(255,255,255,0.06)",
  backdropFilter: "blur(16px) saturate(160%)",
  WebkitBackdropFilter: "blur(16px) saturate(160%)",
  border: "1px solid rgba(245,166,35,0.35)",
  borderRadius: 20,
  boxShadow:
    "inset 0 1px 0 rgba(255,255,255,.25), 0 18px 40px rgba(0,0,0,.45)",
  padding: 28,
};

const plans = [
  {
    name: "Starter",
    price: "₹999",
    setup: "₹4,999",
    tagline: "For small businesses getting started on WhatsApp.",
    features: [
      "Shared team inbox — unlimited team members",
      "Instant welcome reply for every new lead",
      "Sales pipeline to track every enquiry",
      "Broadcast campaigns with approved templates",
      "Message charges at Meta's rate — zero markup",
      "Standard support",
    ],
    featured: false,
  },
  {
    name: "Growth",
    price: "₹1,999",
    setup: "₹4,999",
    tagline: "For businesses that want automation to do the follow-up.",
    features: [
      "Everything in Starter",
      "AI replies that answer common questions instantly",
      "Follow-up automation for leads that go silent",
      "Lead qualification and smart routing",
      "Message charges at Meta's rate — zero markup",
      "Priority support",
    ],
    featured: true,
  },
  {
    name: "Pro",
    price: "₹2,999",
    setup: "₹9,999",
    tagline: "For growing teams that need a system built around them.",
    features: [
      "Everything in Growth",
      "Multi-team setup with roles and permissions",
      "Custom automation built for your workflow",
      "Advanced reporting on leads and conversions",
      "Message charges at Meta's rate — zero markup",
      "Dedicated support",
    ],
    featured: false,
  },
];

export default function PricingPage() {
  return (
    <main
      style={{
        minHeight: "100vh",
        background:
          "radial-gradient(900px 500px at 85% -10%, rgba(245,166,35,.18), transparent 60%), radial-gradient(700px 450px at -10% 110%, rgba(232,118,45,.14), transparent 60%), #050505",
        color: "#fff",
        fontFamily: "system-ui, sans-serif",
        padding: "56px 20px 72px",
      }}
    >
      <div style={{ maxWidth: 1120, margin: "0 auto", textAlign: "center" }}>
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src="/logo-final.svg"
          alt="Meeet Creations"
          style={{ width: 190, maxWidth: "70vw", height: "auto", margin: "0 auto 10px" }}
        />
        <h1
          style={{
            fontSize: "clamp(30px,5vw,48px)",
            margin: "12px 0 8px",
            lineHeight: 1.15,
          }}
        >
          Every lead answered in{" "}
          <span style={{ color: "#f5a623" }}>5 minutes</span> — automatically.
        </h1>
        <p
          style={{
            color: "#cfcfcf",
            fontSize: 18,
            maxWidth: 720,
            margin: "0 auto 14px",
          }}
        >
          Meeet Creations WhatsApp CRM brings your shared team inbox, instant
          replies, follow-up automation and sales pipeline together in one
          place.
        </p>
        <p
          style={{
            color: "#ffd27a",
            fontWeight: 700,
            letterSpacing: 0.5,
            margin: "0 auto 40px",
          }}
        >
          Founding offer — available to our first 17 clients only.
        </p>

        <div
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(auto-fit, minmax(280px, 1fr))",
            gap: 22,
            alignItems: "stretch",
            marginBottom: 52,
            textAlign: "left",
          }}
        >
          {plans.map((plan) => (
            <section
              key={plan.name}
              style={{
                ...glass,
                display: "flex",
                flexDirection: "column",
                border: plan.featured
                  ? "1px solid rgba(245,166,35,0.85)"
                  : glass.border,
                boxShadow: plan.featured
                  ? "inset 0 1px 0 rgba(255,255,255,.3), 0 22px 48px rgba(245,166,35,.22)"
                  : glass.boxShadow,
              }}
            >
              <div
                style={{
                  color: "#f5a623",
                  fontWeight: 700,
                  letterSpacing: 1.5,
                  fontSize: 13,
                  textTransform: "uppercase",
                }}
              >
                {plan.name}
                {plan.featured ? " · Most popular" : ""}
              </div>
              <div style={{ fontSize: 42, fontWeight: 800, margin: "12px 0 2px" }}>
                {plan.price}
                <span style={{ fontSize: 18, color: "#bbb" }}>/month</span>
              </div>
              <div style={{ color: "#ddd", marginBottom: 8 }}>
                + one-time setup <b>{plan.setup}</b>
              </div>
              <p style={{ color: "#bbb", margin: "0 0 18px", lineHeight: 1.5 }}>
                {plan.tagline}
              </p>
              <ul style={{ lineHeight: 1.9, paddingLeft: 20, margin: "0 0 26px", flex: 1 }}>
                {plan.features.map((feature) => (
                  <li key={feature}>{feature}</li>
                ))}
              </ul>
              <a
                href={waLink(plan.name)}
                style={{
                  display: "block",
                  textAlign: "center",
                  background: "linear-gradient(135deg,#f5a623,#e8762d)",
                  color: "#111",
                  fontWeight: 800,
                  padding: "15px 20px",
                  borderRadius: 14,
                  textDecoration: "none",
                  boxShadow: "0 10px 26px rgba(245,166,35,.35)",
                }}
              >
                Get started with {plan.name} on WhatsApp
              </a>
            </section>
          ))}
        </div>

        <p style={{ color: "#aaa", fontSize: 14, margin: "0 auto 48px" }}>
          Setup includes connecting your WhatsApp number, configuring your
          automation and training your team. Questions? Message us on WhatsApp
          at +91 80000 06591.
        </p>

        <h2 style={{ fontSize: 26, marginBottom: 18 }}>
          How we compare with the market
        </h2>
        <div style={{ overflowX: "auto" }}>
          <table
            style={{
              width: "100%",
              borderCollapse: "collapse",
              minWidth: 640,
              fontSize: 15,
            }}
          >
            <thead>
              <tr style={{ color: "#f5a623", textAlign: "left" }}>
                <th style={{ padding: 12 }}></th>
                <th style={{ padding: 12 }}>Meeet Creations</th>
                <th style={{ padding: 12 }}>Wati</th>
                <th style={{ padding: 12 }}>AiSensy</th>
              </tr>
            </thead>
            <tbody style={{ color: "#e8e8e8" }}>
              {[
                ["Monthly plan", "From ₹999", "₹2,699+", "₹1,500+"],
                ["Team members", "Unlimited", "3 users", "5 agents"],
                [
                  "Chatbot / AI",
                  "Included on Growth and Pro",
                  "Limited by plan",
                  "₹1,350–2,500 extra",
                ],
                ["Message markup", "Zero — Meta's rate", "Markup applied", "~26% markup"],
                [
                  "Ads + CRM bundle",
                  "Yes — leads and the reply system together",
                  "No",
                  "No",
                ],
              ].map((row) => (
                <tr
                  key={row[0]}
                  style={{ borderTop: "1px solid rgba(255,255,255,.12)" }}
                >
                  {row.map((cell, i) => (
                    <td
                      key={i}
                      style={{
                        padding: 12,
                        textAlign: "left",
                        fontWeight: i === 1 ? 700 : 400,
                        color: i === 1 ? "#ffd27a" : undefined,
                      }}
                    >
                      {cell}
                    </td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <p style={{ color: "#888", fontSize: 13, marginTop: 28 }}>
          Competitor prices are taken from their public pricing pages as of
          December 2026. Meta message charges are billed separately at Meta's
          standard rates.
        </p>
      </div>
    </main>
  );
}
