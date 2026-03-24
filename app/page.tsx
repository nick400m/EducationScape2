import Card from "@/components/Card";

const cards = [
  {
    emoji: "💤",
    title: "AutoGrade 3000™",
    description:
      "Upload 30 essays, go home. Our AI grades them overnight while you watch telly. 94% accuracy — the other 6% it just gives a B+ and hopes for the best.",
    badge: "AWARD WINNING",
  },
  {
    emoji: "📧",
    title: "Parent Email Deflector™",
    description:
      'Tired of "My child NEVER misbehaves" emails at 11pm? AI writes back in 47 different polite ways to say "your kid is absolutely feral." Legally reviewed!',
    badge: "AS SEEN ON BBC",
  },
  {
    emoji: "🐶",
    title: "Homework Excuse Analyser™",
    description:
      'Did the dog REALLY eat it? Our AI cross-references 200,000 excuses and detects lies with 99% accuracy. Spoiler: it was TikTok. It\'s always TikTok.',
    badge: "NEW FOR 1998",
  },
  {
    emoji: "☕",
    title: "Lesson Plan-O-Matic™",
    description:
      "Describe your lesson in 3 words. Get a full plan, differentiation, extension tasks, AND a seating chart before your coffee gets cold. (Coffee still gets cold. Sorry.)",
    badge: "TEACHER APPROVED",
  },
  {
    emoji: "📝",
    title: "Report Comment Bot™",
    description:
      'Never write "has potential" again. Generate 300 unique, legally safe report card comments that all technically mean the same thing but in VERY different fonts.',
    badge: "SAVES WEEKENDS",
  },
  {
    emoji: "🥱",
    title: "Meeting Translator™",
    description:
      'Converts 45 minutes of "going forward", "circle back", and "blue-sky thinking" into 3 actual bullet points. Includes a "time that could have been an email" counter.',
    badge: "STAFF FAVOURITE",
  },
  {
    emoji: "🏃",
    title: "Sub Lesson Autopilot™",
    description:
      "Can't face coming in? AI generates a full emergency sub lesson, prints instructions in size 72 font, and pre-answers the 14 questions you KNOW they'll ask.",
    badge: "EMERGENCY USE",
  },
  {
    emoji: "🎲",
    title: "Random Seating Generator™",
    description:
      "Put an end to the annual \"but I can't sit next to HIM\" saga. AI calculates the scientifically optimal seating plan. Students will still complain. But it won't be YOUR fault.",
    badge: "CONFLICT FREE",
  },
];

export default function Home() {
  return (
    <main id="home">
      {/* ===== HERO ===== */}
      <section className="hero">
        <div className="hero-stars" aria-hidden="true">
          ★ ★ ★ ★ ★ ★ ★ ★ ★ ★
        </div>
        <h1 className="hero-title">
          <span className="rainbow">✨ Magic Teacher ✨</span>
        </h1>
        <p className="hero-subtitle">
          🌐 The World&apos;s #1 AI Platform for Exhausted Educators 🌐
        </p>
        <p
          style={{
            color: "#FFF200",
            fontSize: "0.85rem",
            marginTop: "8px",
            fontFamily: "'Comic Sans MS', cursive",
          }}
        >
          <span className="blink">▶</span> Saving teachers&apos; sanity since
          1997 <span className="blink">◀</span>
        </p>
        <div className="hero-stars" aria-hidden="true" style={{ marginTop: 8 }}>
          ☆ ☆ ☆ ☆ ☆ ☆ ☆ ☆ ☆ ☆
        </div>
        <div style={{ marginTop: 14, display: "flex", gap: 10, justifyContent: "center", flexWrap: "wrap" }}>
          <a href="#features" className="win95-btn" style={{ fontSize: "1rem", padding: "8px 20px" }}>
            🚀 GET STARTED FREE!!!
          </a>
          <a href="#features" className="win95-btn" style={{ fontSize: "1rem", padding: "8px 20px" }}>
            📺 WATCH DEMO VIDEO
          </a>
        </div>
        <p
          style={{
            marginTop: 10,
            color: "#808080",
            fontSize: "0.7rem",
            fontFamily: "'Comic Sans MS', cursive",
          }}
        >
          * Demo video is a PowerPoint with clip art. Still better than INSET day.
        </p>
      </section>

      {/* ===== MARQUEE ===== */}
      <div className="marquee-bar" aria-label="Scrolling announcements">
        <div className="marquee-wrap">
          <span className="marquee-inner">
            &nbsp;&nbsp;&nbsp;&nbsp;⭐ NEW! AI now writes your cover lessons AND
            tells your class off remotely &nbsp;&nbsp;|&nbsp;&nbsp; 🏆 Winner:
            Best Education Website 1997 (self-nominated) &nbsp;&nbsp;|&nbsp;&nbsp;
            💻 Works on Windows 95, Windows 98, and Netscape Navigator
            &nbsp;&nbsp;|&nbsp;&nbsp; 🎓 Used by over 12 teachers worldwide
            (three of them intentionally) &nbsp;&nbsp;|&nbsp;&nbsp; ⚠️ AI
            DISCLAIMER: May occasionally grade an essay as &quot;compelling and
            sophisticated&quot; when child clearly wrote it on the bus
            &nbsp;&nbsp;|&nbsp;&nbsp; 📞 TECH SUPPORT LINE: 0800-SEND-HELP
            &nbsp;&nbsp;&nbsp;&nbsp;
          </span>
        </div>
      </div>

      <div className="fancy-hr" />

      {/* ===== ALERT BOX ===== */}
      <div className="alert-box" role="note">
        <span style={{ fontSize: "1.5rem" }} aria-hidden="true">ℹ️</span>
        <div>
          <strong>Welcome to Magic Teacher!</strong> — This site is best viewed
          in <strong>Internet Explorer 4.0</strong> at a resolution of{" "}
          <strong>800×600</strong>. If things look weird, try turning off your
          ad-blocker, updating your Java, and sacrificing a printer cartridge to
          the tech gods.{" "}
          <span className="blink" style={{ color: "#ff0000", fontWeight: 900 }}>
            ● SITE ONLINE
          </span>
        </div>
      </div>

      {/* ===== FEATURES HEADING ===== */}
      <div id="features">
        <div className="section-title">
          🌟 OUR AMAZING FEATURES — CLICK TO LEARN MORE!! 🌟
        </div>
        <div className="fancy-hr" />
      </div>

      {/* ===== CARD GRID ===== */}
      <section className="card-grid" aria-label="Feature cards">
        {cards.map((card) => (
          <Card
            key={card.title}
            emoji={card.emoji}
            title={card.title}
            description={card.description}
            badge={card.badge}
          />
        ))}
      </section>

      <div className="fancy-hr" />

      {/* ===== TESTIMONIALS ===== */}
      <div className="section-title">💬 WHAT REAL TEACHERS SAY!!! 💬</div>
      <div className="fancy-hr" />

      <div style={{ padding: "16px 20px", background: "#c0c0c0", display: "flex", flexDirection: "column", gap: 12 }}>
        {[
          {
            quote:
              "I used to spend every Sunday marking. Now I use Magic Teacher and spend every Sunday... still thinking about marking but from my sofa.",
            name: "— Mrs. B., Year 9 English",
            stars: "★★★★★",
          },
          {
            quote:
              "The Parent Email Deflector saved my career. I typed 'parent says child is gifted, reality is... different' and it returned seventeen beautifully diplomatic paragraphs.",
            name: "— Mr. T., Head of Maths",
            stars: "★★★★★",
          },
          {
            quote:
              "I asked it to write a report comment for a child who 'is learning to keep his hands to himself'. It produced a masterpiece.",
            name: "— Miss K., Year 3",
            stars: "★★★★★",
          },
        ].map((t) => (
          <div key={t.name} className="win95-inset" style={{ padding: "12px 14px" }}>
            <p
              style={{
                fontFamily: "'Comic Sans MS', cursive",
                fontSize: "0.85rem",
                color: "#003300",
                fontStyle: "italic",
              }}
            >
              &ldquo;{t.quote}&rdquo;
            </p>
            <p
              style={{
                fontFamily: "'Comic Sans MS', cursive",
                fontSize: "0.8rem",
                marginTop: 6,
                fontWeight: 900,
                color: "#007A3D",
              }}
            >
              {t.name}&nbsp;&nbsp;
              <span style={{ color: "#ff8800" }}>{t.stars}</span>
            </p>
          </div>
        ))}
      </div>

      <div className="fancy-hr" />

      {/* ===== PRICING ===== */}
      <div className="section-title">💰 PRICING — TOTALLY REASONABLE!! 💰</div>
      <div className="fancy-hr" />

      <div
        style={{
          padding: "16px 20px",
          background: "#c0c0c0",
          display: "grid",
          gridTemplateColumns: "repeat(auto-fit, minmax(200px, 1fr))",
          gap: 12,
        }}
      >
        {[
          {
            plan: "FREE",
            price: "£0/month",
            features: ["AutoGrade (3 essays)", "1 Parent Email", "Our eternal gratitude"],
            colour: "#00A650",
          },
          {
            plan: "PRO",
            price: "£9.99/month",
            features: ["Unlimited grading", "Unlimited parent emails", "Emergency sub lessons", "Free stress ball"],
            colour: "#007A3D",
          },
          {
            plan: "HEADTEACHER",
            price: "£99.99/month",
            features: ["Everything in Pro", "AI writes your Ofsted prep", "Robot to attend parents' evenings", "Therapy sessions (not included)"],
            colour: "#004d26",
          },
        ].map((p) => (
          <div key={p.plan} className="win95-raised" style={{ padding: 12, textAlign: "center" }}>
            <div
              className="win95-titlebar"
              style={{ background: p.colour, justifyContent: "center", marginBottom: 8 }}
            >
              {p.plan} PLAN
            </div>
            <p
              style={{
                fontSize: "1.4rem",
                fontWeight: 900,
                color: p.colour,
                fontFamily: "'Comic Sans MS', cursive",
                marginBottom: 8,
              }}
            >
              {p.price}
            </p>
            <ul
              style={{
                listStyle: "none",
                fontSize: "0.78rem",
                fontFamily: "'Comic Sans MS', cursive",
                color: "#003300",
                textAlign: "left",
                marginBottom: 10,
              }}
            >
              {p.features.map((f) => (
                <li key={f} style={{ marginBottom: 3 }}>
                  ✔ {f}
                </li>
              ))}
            </ul>
            <a href="#" className="win95-btn" style={{ width: "100%", textAlign: "center", display: "block" }}>
              SIGN UP NOW!!!
            </a>
          </div>
        ))}
      </div>

      <div className="fancy-hr" />

      {/* ===== FOOTER ===== */}
      <footer className="footer" id="contact">
        <p style={{ marginBottom: 8 }}>
          <span className="spin-slow" aria-hidden="true">🌐</span>
          &nbsp; You are visitor number: &nbsp;
          <span className="counter-box" aria-label="Visit counter">000042</span>
        </p>
        <p style={{ marginBottom: 6 }}>
          <strong>Magic Teacher</strong> &copy; 1997–1998. All rights reserved.
          Unauthorised copying is bad and we will be very cross.
        </p>
        <p style={{ marginBottom: 6 }}>
          Built with 💖 Microsoft FrontPage 98 &nbsp;|&nbsp;
          <span className="blink" style={{ color: "#FFF200" }}>★ NEW ★</span>
          &nbsp; Now with Flash 3.0 support! &nbsp;|&nbsp;
          <a href="#">Email the Webmaster</a>
        </p>
        <p style={{ color: "#808080", fontSize: "0.68rem" }}>
          Best viewed in Internet Explorer 4.0 at 800×600 resolution with
          JavaScript enabled. If this page looks broken, please upgrade from
          Windows 3.1. This site uses cookies. We don&apos;t know what cookies are
          but everyone seems to be adding them.
        </p>
        <div style={{ marginTop: 10, display: "flex", gap: 8, justifyContent: "center", flexWrap: "wrap" }}>
          <img
            src="https://upload.wikimedia.org/wikipedia/commons/thumb/1/1e/88x31_ie4_logo.gif/88px-88x31_ie4_logo.gif"
            alt="Best viewed in Internet Explorer 4"
            width={88}
            height={31}
            style={{ imageRendering: "pixelated" }}
          />
          <div
            style={{
              width: 88,
              height: 31,
              background: "#007A3D",
              border: "2px solid #FFF200",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              fontSize: "0.55rem",
              fontWeight: 900,
              color: "#FFF200",
              fontFamily: "Arial, sans-serif",
              textAlign: "center",
              lineHeight: 1.1,
            }}
          >
            MADE WITH<br />FRONTPAGE 98
          </div>
          <div
            style={{
              width: 88,
              height: 31,
              background: "#FFF200",
              border: "2px solid #007A3D",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              fontSize: "0.55rem",
              fontWeight: 900,
              color: "#007A3D",
              fontFamily: "'Comic Sans MS', cursive",
              textAlign: "center",
              lineHeight: 1.1,
            }}
          >
            ★ Y2K ★<br />READY!!
          </div>
        </div>
      </footer>
    </main>
  );
}
