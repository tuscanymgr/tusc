import { useState, useEffect, useRef } from "react";

const GOLD = "#C9A84C";
const GOLD2 = "#E8C96A";
const DARK = "#0A0C10";
const CARD = "#0F1218";
const CARD2 = "#141820";
const BORDER = "#1E2530";
const TEXT = "#E8EAF0";
const MUTED = "#6B7485";
const GREEN = "#2ECC8A";
const RED = "#E84545";

function useCountUp(target, duration = 1800, start = false) {
  const [value, setValue] = useState(0);
  useEffect(() => {
    if (!start) return;
    let startTime = null;
    const step = (timestamp) => {
      if (!startTime) startTime = timestamp;
      const progress = Math.min((timestamp - startTime) / duration, 1);
      const ease = 1 - Math.pow(1 - progress, 3);
      setValue(Math.floor(ease * target));
      if (progress < 1) requestAnimationFrame(step);
    };
    requestAnimationFrame(step);
  }, [target, duration, start]);
  return value;
}

function useInView(ref) {
  const [inView, setInView] = useState(false);
  useEffect(() => {
    const obs = new IntersectionObserver(([e]) => { if (e.isIntersecting) setInView(true); }, { threshold: 0.15 });
    if (ref.current) obs.observe(ref.current);
    return () => obs.disconnect();
  }, []);
  return inView;
}

function AnimatedStat({ value, prefix = "", suffix = "", label, color = GOLD, duration = 1800 }) {
  const ref = useRef();
  const inView = useInView(ref);
  const count = useCountUp(value, duration, inView);
  return (
    <div ref={ref} style={{ textAlign: "center" }}>
      <div style={{ fontFamily: "'Playfair Display', serif", fontSize: 42, fontWeight: 700, color, lineHeight: 1, letterSpacing: -1 }}>
        {prefix}{count.toLocaleString()}{suffix}
      </div>
      <div style={{ fontFamily: "'DM Sans', sans-serif", fontSize: 11, color: MUTED, marginTop: 6, textTransform: "uppercase", letterSpacing: 2 }}>{label}</div>
    </div>
  );
}

function GoldLine() {
  return <div style={{ height: 1, background: `linear-gradient(90deg, transparent, ${GOLD}, transparent)`, margin: "32px 0", opacity: 0.4 }} />;
}

function Tag({ children, color = GOLD }) {
  return (
    <span style={{ display: "inline-block", padding: "3px 10px", borderRadius: 3, border: `1px solid ${color}40`, background: `${color}12`, color, fontSize: 10, fontFamily: "'DM Sans', sans-serif", letterSpacing: 1.5, textTransform: "uppercase", fontWeight: 600 }}>
      {children}
    </span>
  );
}

function SectionHeader({ tag, title, subtitle }) {
  return (
    <div style={{ marginBottom: 32 }}>
      <Tag>{tag}</Tag>
      <h2 style={{ fontFamily: "'Playfair Display', serif", fontSize: 30, fontWeight: 700, color: TEXT, margin: "10px 0 8px", lineHeight: 1.2 }}>{title}</h2>
      {subtitle && <p style={{ fontFamily: "'DM Sans', sans-serif", color: MUTED, fontSize: 14, lineHeight: 1.6, maxWidth: 560, margin: 0 }}>{subtitle}</p>}
    </div>
  );
}

const touchData = [
  { time: "0-5 min", channel: "📞 Phone", action: "Immediate call. Qualify the lead, pitch the $99 look-and-lease offer, and lock in a tour before they move on.", urgency: "critical" },
  { time: "+2 hrs", channel: "💬 SMS", action: "Tour link and scheduling calendar sent. Keep it warm and conversational, not pushy.", urgency: "high" },
  { time: "Day 2", channel: "📧 Email", action: "Property brochure with the real differentiators: dual dog parks, hardwood floors, walkability score.", urgency: "high" },
  { time: "Day 3", channel: "📞 Voicemail", action: "Second call attempt with a voicemail. Remind them the March Madness deadline is real and coming fast.", urgency: "medium" },
  { time: "Day 5", channel: "💬 SMS", action: '"Still looking in Arlington? Our $199 special ends soon and units are moving fast."', urgency: "medium" },
  { time: "Day 8", channel: "📧 Email", action: "Neighborhood spotlight. NAS Fort Worth, UTA, major highways, local dining. This is where they want to live.", urgency: "low" },
  { time: "Day 14", channel: "☎️ Break-Up", action: "File is being closed due to high demand. Scarcity is the final push that gets hesitant leads off the fence.", urgency: "critical" },
];

const referralOptions = [
  { icon: "🏆", name: "Yeti Rambler", desc: "Premium insulated drinkware with subtle Tuscany Square branding. People actually want this.", value: "$45-50" },
  { icon: "🔊", name: "Amazon Echo Dot", desc: "Smart home upgrade for the unit. Residents love getting tech as a gift.", value: "$49.99" },
  { icon: "☕", name: "Local Restaurant Card", desc: "$50 merchant-specific gift card to a South Davis spot. TREC compliant because it is not cash-convertible.", value: "$50.00" },
  { icon: "🐾", name: "Pet Lover Bundle", desc: "Premium leash, dog treats, grooming kit. Speaks directly to who lives here.", value: "~$50" },
];

const weeklyActions = [
  { item: "$199 and $99 March Madness special live on all ILS platforms" },
  { item: "March Madness flyer designed and distribution underway at UTA, laundromats, and local businesses" },
  { item: "7-touch dialing cadence activated on all current leads" },
  { item: "72-hour unresponsive applicant cancellation protocol implemented" },
  { item: "Office and show units deep-cleaned and luxury hotel scent-staged" },
  { item: "Pups and Pastries event date confirmed with prospect tours scheduled the same morning" },
  { item: "Referral program signage posted in mailroom, leasing desk, and hallways" },
  { item: "Waitlist framework active for leads beyond current inventory" },
  { item: "Pre-move-out inspections being scheduled 30 days out for the next round of turns" },
  { item: "Weekly performance reporting cadence set up: leads, tours, applications, leases signed" },
];

const revenueData = [
  { month: "Mo 1", rent_drop: 1100, concession: 199, label: "Mo 1" },
  { month: "Mo 2", rent_drop: 1100, concession: 1200, label: "Mo 2" },
  { month: "Mo 3", rent_drop: 1100, concession: 1200, label: "Mo 3" },
  { month: "Mo 4", rent_drop: 1100, concession: 1200, label: "Mo 4" },
  { month: "Mo 5", rent_drop: 1100, concession: 1200, label: "Mo 5" },
  { month: "Mo 6", rent_drop: 1100, concession: 1200, label: "Mo 6" },
  { month: "Mo 7", rent_drop: 1100, concession: 1200, label: "Mo 7" },
  { month: "Mo 8", rent_drop: 1100, concession: 1200, label: "Mo 8" },
  { month: "Mo 9", rent_drop: 1100, concession: 1200, label: "Mo 9" },
  { month: "Mo 10", rent_drop: 1100, concession: 1200, label: "Mo 10" },
  { month: "Mo 11", rent_drop: 1100, concession: 1200, label: "Mo 11" },
  { month: "Mo 12", rent_drop: 1100, concession: 1200, label: "Mo 12" },
];

function RevenueChart() {
  const ref = useRef();
  const inView = useInView(ref);
  const maxVal = 1300;
  return (
    <div ref={ref}>
      <div style={{ display: "flex", gap: 16, marginBottom: 16 }}>
        <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
          <div style={{ width: 12, height: 12, borderRadius: 2, background: RED, opacity: 0.7 }} />
          <span style={{ fontFamily: "'DM Sans', sans-serif", fontSize: 12, color: MUTED }}>Rent Reduction Strategy</span>
        </div>
        <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
          <div style={{ width: 12, height: 12, borderRadius: 2, background: GOLD }} />
          <span style={{ fontFamily: "'DM Sans', sans-serif", fontSize: 12, color: MUTED }}>$199 Concession Strategy</span>
        </div>
      </div>
      <div style={{ display: "flex", gap: 4, alignItems: "flex-end", height: 120 }}>
        {revenueData.map((d, i) => (
          <div key={i} style={{ flex: 1, display: "flex", gap: 2, alignItems: "flex-end" }}>
            <div style={{
              flex: 1,
              height: inView ? `${(d.rent_drop / maxVal) * 100}%` : 0,
              background: `${RED}70`,
              borderRadius: "2px 2px 0 0",
              transition: `height 0.8s cubic-bezier(.4,0,.2,1) ${i * 50}ms`,
              minHeight: inView ? 4 : 0,
            }} />
            <div style={{
              flex: 1,
              height: inView ? `${(d.concession / maxVal) * 100}%` : 0,
              background: i === 0 ? `${GOLD}50` : GOLD,
              borderRadius: "2px 2px 0 0",
              transition: `height 0.8s cubic-bezier(.4,0,.2,1) ${i * 50 + 25}ms`,
              minHeight: inView ? 4 : 0,
            }} />
          </div>
        ))}
      </div>
      <div style={{ display: "flex", gap: 4, marginTop: 6 }}>
        {revenueData.map((d, i) => (
          <div key={i} style={{ flex: 1, textAlign: "center", fontSize: 9, color: MUTED, fontFamily: "'DM Sans', sans-serif" }}>{d.label}</div>
        ))}
      </div>
    </div>
  );
}

export default function TuscanyDashboard() {
  const [activeTouch, setActiveTouch] = useState(null);
  const [activeTab, setActiveTab] = useState("plan");

  return (
    <div style={{
      background: DARK,
      minHeight: "100vh",
      fontFamily: "'DM Sans', sans-serif",
      color: TEXT,
      overflowX: "hidden",
    }}>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Playfair+Display:wght@400;600;700;900&family=DM+Sans:wght@300;400;500;600&display=swap');
        * { box-sizing: border-box; }
        ::-webkit-scrollbar { width: 4px; }
        ::-webkit-scrollbar-track { background: ${DARK}; }
        ::-webkit-scrollbar-thumb { background: ${BORDER}; border-radius: 4px; }
        .touch-row:hover { background: ${CARD2} !important; cursor: pointer; }
        .action-item:hover { background: #0d1520 !important; }
        .referral-card:hover { border-color: ${GOLD}80 !important; transform: translateY(-2px); }
        .referral-card { transition: all 0.2s ease; }
        @keyframes fadeUp { from { opacity: 0; transform: translateY(20px); } to { opacity: 1; transform: translateY(0); } }
        @keyframes shimmer { 0%,100% { opacity: 0.6; } 50% { opacity: 1; } }
        .hero-badge { animation: shimmer 3s ease-in-out infinite; }
        .fade-up { animation: fadeUp 0.7s ease forwards; }
      `}</style>

      {/* TOP NAV */}
      <div style={{ borderBottom: `1px solid ${BORDER}`, padding: "14px 32px", display: "flex", justifyContent: "space-between", alignItems: "center", position: "sticky", top: 0, background: `${DARK}F0`, backdropFilter: "blur(12px)", zIndex: 100 }}>
        <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
          <div style={{ width: 28, height: 28, borderRadius: 6, background: `linear-gradient(135deg, ${GOLD}, ${GOLD2})`, display: "flex", alignItems: "center", justifyContent: "center", fontSize: 14 }}>🏛</div>
          <div>
            <div style={{ fontFamily: "'Playfair Display', serif", fontSize: 14, fontWeight: 700, color: TEXT, letterSpacing: 0.5 }}>TUSCANY SQUARE</div>
            <div style={{ fontSize: 9, color: MUTED, letterSpacing: 2, textTransform: "uppercase" }}>1500 W Lovers Lane · Arlington, TX</div>
          </div>
        </div>
        <div style={{ display: "flex", gap: 8 }}>
          {["plan", "leads", "events", "ops"].map(tab => (
            <button key={tab} onClick={() => setActiveTab(tab)} style={{
              padding: "6px 14px", borderRadius: 4, border: `1px solid ${activeTab === tab ? GOLD : BORDER}`,
              background: activeTab === tab ? `${GOLD}15` : "transparent", color: activeTab === tab ? GOLD : MUTED,
              fontSize: 11, letterSpacing: 1.5, textTransform: "uppercase", cursor: "pointer", fontFamily: "'DM Sans', sans-serif", fontWeight: 600, transition: "all 0.2s"
            }}>
              {tab === "plan" ? "Strategy" : tab === "leads" ? "Leads" : tab === "events" ? "Events" : "Operations"}
            </button>
          ))}
        </div>
        <div style={{ fontSize: 11, color: MUTED, fontFamily: "'DM Sans', sans-serif" }}>
          <span style={{ color: GREEN, marginRight: 6 }}>●</span>March 2026 Turnaround
        </div>
      </div>

      {/* HERO */}
      <div style={{ padding: "64px 32px 48px", borderBottom: `1px solid ${BORDER}`, position: "relative", overflow: "hidden" }}>
        <div style={{ position: "absolute", top: 0, right: 0, width: 600, height: 300, background: `radial-gradient(ellipse at 80% 20%, ${GOLD}08, transparent 60%)`, pointerEvents: "none" }} />
        <div style={{ position: "absolute", bottom: -60, left: -60, width: 300, height: 300, borderRadius: "50%", background: `${GOLD}04`, pointerEvents: "none" }} />

        <div style={{ maxWidth: 900, margin: "0 auto" }}>
          <div className="hero-badge" style={{ display: "inline-block", marginBottom: 16 }}>
            <Tag color={RED}>🚨 Priority Turnaround · Immediate Execution</Tag>
          </div>
          <h1 style={{ fontFamily: "'Playfair Display', serif", fontSize: "clamp(36px, 5vw, 58px)", fontWeight: 900, color: TEXT, lineHeight: 1.1, margin: "0 0 16px", letterSpacing: -1 }}>
            The Tuscany Square<br />
            <span style={{ background: `linear-gradient(90deg, ${GOLD}, ${GOLD2})`, WebkitBackgroundClip: "text", WebkitTextFillColor: "transparent" }}>
              Occupancy Turnaround Plan
            </span>
          </h1>
          <p style={{ fontSize: 16, color: MUTED, lineHeight: 1.7, maxWidth: 620, marginBottom: 36 }}>
            A multi-channel acquisition and retention strategy built to drive 8 move-ins this March. Every tactic here protects NOI, keeps the asset valuation intact, and shows exactly what operational excellence looks like with limited resources.
          </p>

          <div style={{ display: "flex", gap: 48, flexWrap: "wrap" }}>
            <AnimatedStat value={391} suffix="%" label="Lead conversion lift with 5-min response" color={GREEN} />
            <AnimatedStat value={199} prefix="$" label="Total move-in cost for March Madness" color={GOLD} />
            <AnimatedStat value={99} prefix="$" label="Look and Lease within 48 hours" color={GOLD2} />
            <AnimatedStat value={8} label="Target move-ins this month" color={TEXT} />
          </div>
        </div>
      </div>

      <div style={{ maxWidth: 900, margin: "0 auto", padding: "0 32px 80px" }}>

        {/* FINANCIAL CASE */}
        <div style={{ marginTop: 56 }}>
          <SectionHeader
            tag="Financial Strategy"
            title="Why We Protect Base Rent"
            subtitle="With 20,000 plus new DFW units on the market, a lot of managers panic and start cutting rent. That move destroys the asset's long-term value. We front-load the concession instead and keep the monthly rate intact."
          />
          <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 16 }}>
            <div style={{ background: CARD, border: `1px solid ${RED}30`, borderRadius: 8, padding: 24 }}>
              <div style={{ display: "flex", alignItems: "center", gap: 10, marginBottom: 16 }}>
                <div style={{ width: 8, height: 8, borderRadius: "50%", background: RED }} />
                <span style={{ fontSize: 11, color: RED, letterSpacing: 2, textTransform: "uppercase", fontWeight: 600 }}>Rent Reduction Strategy</span>
              </div>
              <div style={{ fontFamily: "'Playfair Display', serif", fontSize: 28, color: RED, fontWeight: 700 }}>$13,200</div>
              <div style={{ fontSize: 12, color: MUTED, marginBottom: 16 }}>12-month total revenue per unit</div>
              {[["Monthly rate", "$1,100 (discounted)"], ["Renewal baseline", "$1,100 and hard to recover"], ["NOI impact", "Permanent deflation"], ["Asset valuation", "Negatively impacted"]].map(([k, v]) => (
                <div key={k} style={{ display: "flex", justifyContent: "space-between", borderTop: `1px solid ${BORDER}`, padding: "8px 0", fontSize: 12 }}>
                  <span style={{ color: MUTED }}>{k}</span><span style={{ color: TEXT }}>{v}</span>
                </div>
              ))}
            </div>
            <div style={{ background: CARD, border: `1px solid ${GOLD}40`, borderRadius: 8, padding: 24 }}>
              <div style={{ display: "flex", alignItems: "center", gap: 10, marginBottom: 16 }}>
                <div style={{ width: 8, height: 8, borderRadius: "50%", background: GOLD }} />
                <span style={{ fontSize: 11, color: GOLD, letterSpacing: 2, textTransform: "uppercase", fontWeight: 600 }}>$199 Concession Strategy ✓</span>
              </div>
              <div style={{ fontFamily: "'Playfair Display', serif", fontSize: 28, color: GOLD, fontWeight: 700 }}>$13,399</div>
              <div style={{ fontSize: 12, color: MUTED, marginBottom: 16 }}>12-month total revenue per unit</div>
              {[["Monthly rate", "$1,200 (market rate preserved)"], ["Renewal baseline", "$1,200 and strong for Year 2"], ["NOI impact", "Month 1 dip only, Months 2-12 intact"], ["Asset valuation", "Protected"]].map(([k, v]) => (
                <div key={k} style={{ display: "flex", justifyContent: "space-between", borderTop: `1px solid ${BORDER}`, padding: "8px 0", fontSize: 12 }}>
                  <span style={{ color: MUTED }}>{k}</span><span style={{ color: GOLD2 }}>{v}</span>
                </div>
              ))}
            </div>
          </div>
          <div style={{ background: CARD, border: `1px solid ${BORDER}`, borderRadius: 8, padding: 24, marginTop: 16 }}>
            <div style={{ fontSize: 12, color: MUTED, marginBottom: 12, letterSpacing: 1, textTransform: "uppercase" }}>Monthly Revenue Per Unit · 12 Month Comparison</div>
            <RevenueChart />
            <div style={{ marginTop: 12, fontSize: 12, color: MUTED }}>Month 1 reflects the upfront concession. Months 2 through 12 show the full market rate holding strong versus the permanently reduced alternative.</div>
          </div>
        </div>

        <GoldLine />

        {/* MARCH MADNESS */}
        <div>
          <SectionHeader
            tag="Acquisition Campaign"
            title='"March Madness" · The $199 Urgency Engine'
            subtitle="A time-limited campaign tied to the NCAA tournament. Hard deadlines make people decide. Prospects right now are being offered 1 to 2.5 months free rent all over the market. They need a different kind of trigger."
          />
          <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr 1fr", gap: 12 }}>
            {[
              { icon: "🏀", label: "$199 Move-In Special", desc: "Total cost to move in. Deposit, admin, and first month all covered. No hidden fees and no fine print.", color: GOLD },
              { icon: "⚡", label: "$99 Look and Lease", desc: "Tour today and apply within 48 hours and the move-in drops to $99. Short window, fast decision, clean close.", color: GOLD2 },
              { icon: "⏰", label: "March 31 Hard Deadline", desc: "Tied directly to tournament season. The deadline is real and non-negotiable and competitors cannot copy it.", color: GREEN },
            ].map(c => (
              <div key={c.label} style={{ background: CARD, border: `1px solid ${BORDER}`, borderRadius: 8, padding: 20 }}>
                <div style={{ fontSize: 28, marginBottom: 10 }}>{c.icon}</div>
                <div style={{ fontFamily: "'Playfair Display', serif", fontSize: 16, color: c.color, fontWeight: 700, marginBottom: 8 }}>{c.label}</div>
                <div style={{ fontSize: 12, color: MUTED, lineHeight: 1.6 }}>{c.desc}</div>
              </div>
            ))}
          </div>
          <div style={{ background: `${GOLD}08`, border: `1px solid ${GOLD}30`, borderRadius: 8, padding: 16, marginTop: 12, display: "flex", alignItems: "center", gap: 12 }}>
            <span style={{ fontSize: 20 }}>📢</span>
            <div style={{ fontSize: 13, color: TEXT, lineHeight: 1.6 }}>
              <strong style={{ color: GOLD }}>Guerrilla Distribution This Week:</strong> March Madness flyers going up at UTA campus boards, South Davis laundromats along Matlock and Cooper, NAS Fort Worth community boards, and local barber shops and grocery stores. Zero cost and high visibility within three miles of the property.
            </div>
          </div>
        </div>

        <GoldLine />

        {/* 7-TOUCH CADENCE */}
        {(activeTab === "plan" || activeTab === "leads") && (
          <div>
            <SectionHeader
              tag="Lead Conversion Protocol"
              title="The 7-Touch ILS Dialing Cadence"
              subtitle="44% of leasing agents stop after one attempt. 92% stop after four. It takes between five and eight touches to actually convert a lead. We run all seven on every single inquiry, no exceptions."
            />
            <div style={{ background: CARD, border: `1px solid ${BORDER}`, borderRadius: 8, overflow: "hidden" }}>
              <div style={{ display: "grid", gridTemplateColumns: "80px 110px 1fr 80px", padding: "10px 20px", borderBottom: `1px solid ${BORDER}` }}>
                {["Timing", "Channel", "Action", "Priority"].map(h => (
                  <div key={h} style={{ fontSize: 10, color: MUTED, letterSpacing: 1.5, textTransform: "uppercase" }}>{h}</div>
                ))}
              </div>
              {touchData.map((t, i) => {
                const urgencyColor = t.urgency === "critical" ? GOLD : t.urgency === "high" ? GREEN : t.urgency === "medium" ? "#4A90D9" : MUTED;
                return (
                  <div key={i} className="touch-row"
                    onClick={() => setActiveTouch(activeTouch === i ? null : i)}
                    style={{ display: "grid", gridTemplateColumns: "80px 110px 1fr 80px", padding: "14px 20px", borderBottom: `1px solid ${BORDER}`, background: activeTouch === i ? CARD2 : "transparent", transition: "background 0.15s" }}>
                    <div style={{ fontSize: 12, color: GOLD, fontWeight: 600 }}>{t.time}</div>
                    <div style={{ fontSize: 12, color: TEXT }}>{t.channel}</div>
                    <div style={{ fontSize: 12, color: activeTouch === i ? TEXT : MUTED, lineHeight: 1.5, transition: "color 0.15s" }}>{t.action}</div>
                    <div>
                      <span style={{ display: "inline-block", padding: "2px 8px", borderRadius: 3, border: `1px solid ${urgencyColor}40`, background: `${urgencyColor}12`, color: urgencyColor, fontSize: 9, letterSpacing: 1, textTransform: "uppercase" }}>{t.urgency}</span>
                    </div>
                  </div>
                );
              })}
            </div>
            <div style={{ display: "flex", gap: 16, marginTop: 12 }}>
              <div style={{ flex: 1, background: CARD, border: `1px solid ${BORDER}`, borderRadius: 8, padding: 16, textAlign: "center" }}>
                <div style={{ fontFamily: "'Playfair Display', serif", fontSize: 28, color: GREEN }}>5 min</div>
                <div style={{ fontSize: 11, color: MUTED, marginTop: 4 }}>Maximum lead response time</div>
              </div>
              <div style={{ flex: 1, background: CARD, border: `1px solid ${BORDER}`, borderRadius: 8, padding: 16, textAlign: "center" }}>
                <div style={{ fontFamily: "'Playfair Display', serif", fontSize: 28, color: GOLD }}>391%</div>
                <div style={{ fontSize: 11, color: MUTED, marginTop: 4 }}>Conversion lift vs 30-min response</div>
              </div>
              <div style={{ flex: 1, background: CARD, border: `1px solid ${BORDER}`, borderRadius: 8, padding: 16, textAlign: "center" }}>
                <div style={{ fontFamily: "'Playfair Display', serif", fontSize: 28, color: TEXT }}>72 hrs</div>
                <div style={{ fontSize: 11, color: MUTED, marginTop: 4 }}>Max before applicant cancellation</div>
              </div>
              <div style={{ flex: 1, background: CARD, border: `1px solid ${BORDER}`, borderRadius: 8, padding: 16, textAlign: "center" }}>
                <div style={{ fontFamily: "'Playfair Display', serif", fontSize: 28, color: TEXT }}>$25K+</div>
                <div style={{ fontSize: 11, color: MUTED, marginTop: 4 }}>Lost annual revenue per missed call</div>
              </div>
            </div>
          </div>
        )}

        <GoldLine />

        {/* WAITLIST */}
        <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 16 }}>
          <div style={{ background: CARD, border: `1px solid ${BORDER}`, borderRadius: 8, padding: 24 }}>
            <Tag color={GREEN}>Applicant Cancellation</Tag>
            <h3 style={{ fontFamily: "'Playfair Display', serif", fontSize: 20, color: TEXT, margin: "12px 0 8px" }}>72-Hour Purge Protocol</h3>
            <p style={{ fontSize: 13, color: MUTED, lineHeight: 1.6, marginBottom: 16 }}>An applicant who stops responding cannot hold a unit off the market. We move fast and stay fully within Texas Property Code the whole time.</p>
            {["3 documented contact attempts by phone and email", "Formal cancellation notice issued and sent", "Unit returns to active inventory the same day", "Refundable deposit processed per TX Property Code timelines"].map((s, i) => (
              <div key={i} style={{ display: "flex", gap: 10, marginBottom: 10 }}>
                <div style={{ width: 20, height: 20, borderRadius: "50%", background: `${GREEN}20`, border: `1px solid ${GREEN}40`, display: "flex", alignItems: "center", justifyContent: "center", fontSize: 10, color: GREEN, flexShrink: 0, marginTop: 1 }}>{i + 1}</div>
                <span style={{ fontSize: 13, color: MUTED, lineHeight: 1.5 }}>{s}</span>
              </div>
            ))}
          </div>
          <div style={{ background: CARD, border: `1px solid ${GOLD}30`, borderRadius: 8, padding: 24 }}>
            <Tag>Waitlist Strategy</Tag>
            <h3 style={{ fontFamily: "'Playfair Display', serif", fontSize: 20, color: TEXT, margin: "12px 0 8px" }}>The Insurance Policy</h3>
            <p style={{ fontSize: 13, color: MUTED, lineHeight: 1.6, marginBottom: 16 }}>Once units are filled we shift from chasing leads to having people wait for us. That changes the entire dynamic of every future lease conversation.</p>
            {["Bi-weekly emails keep waitlisted prospects warm and engaged", "First call goes to the waitlist the moment a Notice to Vacate comes in", "Units never touch ILS until the waitlist has been worked through", "Kills vacancy days and removes the need for future $199 concessions"].map((s, i) => (
              <div key={i} style={{ display: "flex", gap: 10, marginBottom: 10 }}>
                <div style={{ width: 8, height: 8, borderRadius: "50%", background: GOLD, flexShrink: 0, marginTop: 5 }} />
                <span style={{ fontSize: 13, color: MUTED, lineHeight: 1.5 }}>{s}</span>
              </div>
            ))}
          </div>
        </div>

        <GoldLine />

        {/* PUPS & PASTRIES */}
        {(activeTab === "plan" || activeTab === "events") && (
          <div>
            <SectionHeader
              tag="Retention and Acquisition Event"
              title='"Pups and Pastries" · Saturday Morning'
              subtitle="72% of renters own pets. Our two dog parks are the biggest competitive edge we have. This event puts that edge on full display for both current residents and the prospects we are bringing in that morning."
            />
            <div style={{ background: CARD, border: `1px solid ${BORDER}`, borderRadius: 8, padding: 28, marginBottom: 16 }}>
              <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 24 }}>
                <div>
                  <div style={{ fontSize: 12, color: GOLD, letterSpacing: 1.5, textTransform: "uppercase", marginBottom: 12 }}>For Residents</div>
                  {["Coffee and donuts bar set up in the leasing lobby using locally sourced goods", "DIY frozen Pup Cups served in both dog parks", "Social media coverage with a property hashtag for organic reach", "Builds the kind of community connection that keeps people from leaving"].map(s => (
                    <div key={s} style={{ display: "flex", gap: 8, marginBottom: 10 }}>
                      <span style={{ color: GOLD, fontSize: 14 }}>✓</span>
                      <span style={{ fontSize: 13, color: MUTED, lineHeight: 1.5 }}>{s}</span>
                    </div>
                  ))}
                </div>
                <div>
                  <div style={{ fontSize: 12, color: GREEN, letterSpacing: 1.5, textTransform: "uppercase", marginBottom: 12 }}>For Prospects</div>
                  {["ILS prospect tours booked for the same Saturday morning", "They walk in and see a real, active, happy community", "$99 look-and-lease close attempted on the spot during the event", "No ad spend can buy the kind of social proof this creates"].map(s => (
                    <div key={s} style={{ display: "flex", gap: 8, marginBottom: 10 }}>
                      <span style={{ color: GREEN, fontSize: 14 }}>✓</span>
                      <span style={{ fontSize: 13, color: MUTED, lineHeight: 1.5 }}>{s}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
            <div style={{ background: `${GOLD}08`, border: `1px solid ${GOLD}25`, borderRadius: 8, padding: 20 }}>
              <div style={{ fontSize: 12, color: GOLD, letterSpacing: 1.5, textTransform: "uppercase", marginBottom: 10 }}>🐾 DIY Pup Cup Recipe · Vet-Safe and Zero Vendor Cost</div>
              <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr 1fr", gap: 16 }}>
                {[["🍌", "1 ripe banana", "Potassium-rich and makes a creamy base"], ["🥛", "1 cup plain yogurt", "Probiotic and a safe dairy alternative for dogs"], ["🥜", "2 tbsp peanut butter", "Must be xylitol-free. Check the label before using"]].map(([icon, name, desc]) => (
                  <div key={name} style={{ textAlign: "center" }}>
                    <div style={{ fontSize: 24, marginBottom: 6 }}>{icon}</div>
                    <div style={{ fontSize: 13, color: TEXT, fontWeight: 500 }}>{name}</div>
                    <div style={{ fontSize: 11, color: MUTED, marginTop: 4 }}>{desc}</div>
                  </div>
                ))}
              </div>
              <div style={{ marginTop: 16, padding: 12, background: `${RED}10`, border: `1px solid ${RED}30`, borderRadius: 6, fontSize: 12, color: TEXT }}>
                ⚠️ <strong style={{ color: RED }}>Safety Check:</strong> Confirm the peanut butter has zero xylitol (birch sugar) before using it. Keep chocolate, grapes, raisins, and macadamia nuts completely off the event area.
              </div>
            </div>
          </div>
        )}

        <GoldLine />

        {/* REFERRAL */}
        <div>
          <SectionHeader
            tag="TREC-Compliant Referral Program"
            title='"Neighbors and Friends" · The Legal $50 Play'
            subtitle="A lot of properties hand out $200 to $500 cash bonuses for referrals without realizing that violates TREC rules. Under Section 535.20, unlicensed resident referrals are capped at $50 in tangible merchandise. We stay clean and still generate word-of-mouth traffic."
          />
          <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 12 }}>
            {referralOptions.map(r => (
              <div key={r.name} className="referral-card" style={{ background: CARD, border: `1px solid ${BORDER}`, borderRadius: 8, padding: 20, cursor: "default" }}>
                <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", marginBottom: 8 }}>
                  <span style={{ fontSize: 28 }}>{r.icon}</span>
                  <span style={{ fontFamily: "'Playfair Display', serif", fontSize: 16, color: GOLD, fontWeight: 700 }}>{r.value}</span>
                </div>
                <div style={{ fontSize: 14, color: TEXT, fontWeight: 600, marginBottom: 6 }}>{r.name}</div>
                <div style={{ fontSize: 12, color: MUTED, lineHeight: 1.5 }}>{r.desc}</div>
              </div>
            ))}
          </div>
          <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr 1fr", gap: 10, marginTop: 12 }}>
            {[["❌", "Cash bonuses", "Illegal under TREC Section 535.20"], ["❌", "Rent credits", "Not permitted for unlicensed referrers"], ["❌", "Visa / MC / AMEX gift cards", "Treated as cash-convertible and prohibited"]].map(([icon, label, note]) => (
              <div key={label} style={{ background: `${RED}08`, border: `1px solid ${RED}20`, borderRadius: 6, padding: 14 }}>
                <div style={{ fontSize: 16, marginBottom: 6 }}>{icon}</div>
                <div style={{ fontSize: 12, color: RED, fontWeight: 600 }}>{label}</div>
                <div style={{ fontSize: 11, color: MUTED, marginTop: 4 }}>{note}</div>
              </div>
            ))}
          </div>
        </div>

        <GoldLine />

        {/* STAGING */}
        {(activeTab === "plan" || activeTab === "ops") && (
          <div>
            <SectionHeader
              tag="Olfactory and Visual Staging"
              title="The Property Has to Feel Expensive"
              subtitle="A prospect decides whether they want to live somewhere within the first few seconds of walking in. No vendor budget is needed to nail that first impression. Sterling and the housekeeper are handling everything daily."
            />
            <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 16 }}>
              <div style={{ background: CARD, border: `1px solid ${BORDER}`, borderRadius: 8, padding: 24 }}>
                <div style={{ fontSize: 12, color: GOLD, letterSpacing: 1.5, textTransform: "uppercase", marginBottom: 16 }}>Cleaning Protocol · Sterling and Housekeeper</div>
                {[["Sweep and mop all hardwood and tile floors", "Daily", GREEN], ["Spot-clean all glass and mirrors throughout", "Daily", GREEN], ["Keep leasing office surfaces cleared and organized", "Continuous", GREEN], ["Dust baseboards, door frames, and ceiling fans", "Bi-weekly", GOLD], ["Detail appliances and run citrus through disposals", "Weekly", GOLD], ["Place baking soda under sinks and in closets", "Weekly", GOLD]].map(([task, freq, c]) => (
                  <div key={task} style={{ display: "flex", justifyContent: "space-between", borderTop: `1px solid ${BORDER}`, padding: "9px 0" }}>
                    <span style={{ fontSize: 12, color: MUTED }}>{task}</span>
                    <span style={{ fontSize: 11, color: c, fontWeight: 600 }}>{freq}</span>
                  </div>
                ))}
              </div>
              <div style={{ background: CARD, border: `1px solid ${GOLD}30`, borderRadius: 8, padding: 24 }}>
                <div style={{ fontSize: 12, color: GOLD, letterSpacing: 1.5, textTransform: "uppercase", marginBottom: 16 }}>DIY Luxury Hotel Scent Protocol</div>
                <div style={{ marginBottom: 16 }}>
                  <div style={{ fontSize: 13, color: TEXT, fontWeight: 600, marginBottom: 4 }}>The "Four Seasons" Blend</div>
                  <div style={{ fontSize: 12, color: MUTED }}>Wild fig with almond and sandalwood. Deep, woody, and feels premium the second you walk in.</div>
                </div>
                <div style={{ marginBottom: 20 }}>
                  <div style={{ fontSize: 13, color: TEXT, fontWeight: 600, marginBottom: 4 }}>The "Westin" Blend</div>
                  <div style={{ fontSize: 12, color: MUTED }}>White tea and thyme. Crisp and clean. Signals the place is well-kept without saying a word.</div>
                </div>
                <div style={{ background: `${GOLD}10`, border: `1px solid ${GOLD}25`, borderRadius: 6, padding: 14 }}>
                  <div style={{ fontSize: 12, color: GOLD, fontWeight: 600, marginBottom: 6 }}>How We Deploy It · No Vendor Needed</div>
                  <div style={{ fontSize: 12, color: MUTED, lineHeight: 1.6 }}>3 to 5 drops of the blend go on cotton balls placed inside HVAC intake vents. The forced air does the rest and diffuses the scent through the entire unit and office. Zero cost. Gets the same result as a $2,000 professional scenting system.</div>
                </div>
              </div>
            </div>
            <div style={{ background: `${GOLD}08`, border: `1px solid ${GOLD}25`, borderRadius: 8, padding: 20, marginTop: 16 }}>
              <div style={{ fontSize: 12, color: GOLD, letterSpacing: 1.5, textTransform: "uppercase", marginBottom: 12 }}>Who Handles What · Internal Labor Split</div>
              <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 24 }}>
                <div>
                  <div style={{ fontSize: 12, color: GREEN, letterSpacing: 1, textTransform: "uppercase", marginBottom: 10 }}>Sterling</div>
                  {["Scent setup and olfactory staging before every showing", "Final quality check on every unit before a tour walks in", "Pre-move-out walk-throughs 15 to 30 days early to catch issues ahead of time", "Coordinating the order of turns to keep inventory moving fast"].map(s => (
                    <div key={s} style={{ display: "flex", gap: 8, marginBottom: 8 }}>
                      <span style={{ color: GREEN, fontSize: 13 }}>→</span>
                      <span style={{ fontSize: 12, color: MUTED, lineHeight: 1.5 }}>{s}</span>
                    </div>
                  ))}
                </div>
                <div>
                  <div style={{ fontSize: 12, color: GOLD, letterSpacing: 1, textTransform: "uppercase", marginBottom: 10 }}>Housekeeper</div>
                  {["Daily cleaning of the leasing office and show units", "Appliance detailing and kitchen staging on every turn", "Baseboard, glass, and surface work throughout the week", "Restocking supplies and keeping the property visitor-ready at all times"].map(s => (
                    <div key={s} style={{ display: "flex", gap: 8, marginBottom: 8 }}>
                      <span style={{ color: GOLD, fontSize: 13 }}>→</span>
                      <span style={{ fontSize: 12, color: MUTED, lineHeight: 1.5 }}>{s}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        )}

        <GoldLine />

        {/* ACTION CHECKLIST */}
        <div>
          <SectionHeader
            tag="This Week · Immediate Action"
            title="All of This Is In Motion Now"
            subtitle="This is not a list of things we are planning to do. Every item below is being worked on right now."
          />
          <div style={{ background: CARD, border: `1px solid ${BORDER}`, borderRadius: 8, overflow: "hidden" }}>
            {weeklyActions.map((a, i) => (
              <div key={i} className="action-item" style={{ display: "flex", gap: 14, alignItems: "flex-start", padding: "14px 20px", borderBottom: i < weeklyActions.length - 1 ? `1px solid ${BORDER}` : "none", transition: "background 0.15s" }}>
                <div style={{ width: 22, height: 22, borderRadius: "50%", background: `${GOLD}15`, border: `1.5px solid ${GOLD}50`, display: "flex", alignItems: "center", justifyContent: "center", fontSize: 11, flexShrink: 0, marginTop: 1, color: GOLD }}>
                  →
                </div>
                <div style={{ flex: 1 }}>
                  <span style={{ fontSize: 13, color: MUTED, lineHeight: 1.5 }}>{a.item}</span>
                </div>
                <Tag color={GOLD}>In Progress</Tag>
              </div>
            ))}
          </div>
        </div>

        <GoldLine />

        {/* CLOSING */}
        <div style={{ background: `linear-gradient(135deg, ${CARD} 0%, #0A1020 100%)`, border: `1px solid ${GOLD}30`, borderRadius: 10, padding: 36, textAlign: "center", position: "relative", overflow: "hidden" }}>
          <div style={{ position: "absolute", top: 0, left: 0, right: 0, bottom: 0, background: `radial-gradient(ellipse at 50% 0%, ${GOLD}08, transparent 60%)`, pointerEvents: "none" }} />
          <div style={{ fontFamily: "'Playfair Display', serif", fontSize: 13, color: GOLD, letterSpacing: 3, textTransform: "uppercase", marginBottom: 12 }}>A Message to Matt, Lauren and Vanessa</div>
          <h2 style={{ fontFamily: "'Playfair Display', serif", fontSize: 28, color: TEXT, fontWeight: 700, lineHeight: 1.3, marginBottom: 16, maxWidth: 520, margin: "0 auto 16px" }}>
            I am not asking for confidence.<br />
            <span style={{ color: GOLD }}>I am earning it.</span>
          </h2>
          <p style={{ fontSize: 14, color: MUTED, lineHeight: 1.8, maxWidth: 540, margin: "0 auto 24px" }}>
            Everything in this plan is already running. I know what this property needs and I know what is at stake. You will get a weekly report from me covering leads, tours, applications, and leases signed. I am running Tuscany Square like it belongs to me.
          </p>
          <div style={{ display: "flex", justifyContent: "center", gap: 24, flexWrap: "wrap" }}>
            <div style={{ textAlign: "center" }}>
              <div style={{ fontFamily: "'Playfair Display', serif", fontSize: 22, color: GOLD }}>Weekly</div>
              <div style={{ fontSize: 11, color: MUTED, marginTop: 4 }}>Performance Reports</div>
            </div>
            <div style={{ width: 1, background: BORDER, height: 40, alignSelf: "center" }} />
            <div style={{ textAlign: "center" }}>
              <div style={{ fontFamily: "'Playfair Display', serif", fontSize: 22, color: GREEN }}>8</div>
              <div style={{ fontSize: 11, color: MUTED, marginTop: 4 }}>Target Move-Ins</div>
            </div>
            <div style={{ width: 1, background: BORDER, height: 40, alignSelf: "center" }} />
            <div style={{ textAlign: "center" }}>
              <div style={{ fontFamily: "'Playfair Display', serif", fontSize: 22, color: TEXT }}>March 31</div>
              <div style={{ fontSize: 11, color: MUTED, marginTop: 4 }}>Campaign Deadline</div>
            </div>
          </div>
          <div style={{ marginTop: 24, fontSize: 13, color: MUTED }}>
            Prepared by <span style={{ color: GOLD, fontWeight: 600 }}>Sterling</span> · Property Manager, Tuscany Square Apartments · March 2026
          </div>
        </div>

      </div>
    </div>
  );
}
