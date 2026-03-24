import { auth } from "@/auth";
import { redirect } from "next/navigation";
import SignOutButton from "@/components/SignOutButton";

const vipPerks = [
  { emoji: "👑", title: "Secret Lesson Plans™", description: "Top-secret lesson plans so good they're basically classified. The government doesn't want you to have these. We don't know which government. All of them, probably." },
  { emoji: "🥂", title: "VIP Staffroom Access™", description: "A digital staffroom where nobody talks about Ofsted, the printer works, and there is always milk in the fridge. Revolutionary." },
  { emoji: "🎖️", title: "Gold Star Generator™", description: "Produce unlimited gold star certificates for students, parents, and yourself. You deserve one. You've been through a lot." },
  { emoji: "🤫", title: "Secret Observation Tips™", description: "Exclusive guides for surviving observations written by teachers who have survived observations. Twice. Against all odds." },
  { emoji: "🧘", title: "Zen Marking Mode™", description: "Mark essays in a calm, distraction-free environment with whale sounds and motivational quotes. Still won't make them less painful." },
  { emoji: "🏆", title: "Teacher of the Year Vote™", description: "Cast your annual vote for Teacher of the Year. You can only vote for yourself. That's intentional. You earned this." },
];

export default async function VipPage() {
  const session = await auth();

  if (!session?.user) {
    redirect("/login");
  }

  return (
    <main style={{ background: "#c0c0c0", minHeight: "60vh" }}>
      {/* VIP Hero */}
      <section
        style={{
          background: "linear-gradient(135deg, #4B0082, #7B00D4, #FFD700)",
          borderBottom: "5px solid #FFD700",
          borderTop: "5px solid #FFD700",
          textAlign: "center",
          padding: "28px 16px 20px",
        }}
      >
        <div style={{ fontSize: "1.2rem", letterSpacing: 6, color: "#FFD700", marginBottom: 6 }}>
          ★ ★ ★ ★ ★ ★ ★ ★ ★ ★
        </div>
        <h1
          style={{
            fontSize: "clamp(1.8rem, 7vw, 3.2rem)",
            fontWeight: 900,
            color: "#FFD700",
            fontFamily: "'Comic Sans MS', cursive",
            textShadow: "3px 3px 0 #4B0082, 6px 6px 0 #000",
            letterSpacing: 2,
          }}
        >
          👑 VIP TEACHER LOUNGE 👑
        </h1>
        <p
          style={{
            fontFamily: "'Comic Sans MS', cursive",
            color: "#fff",
            fontSize: "0.95rem",
            marginTop: 8,
            textShadow: "1px 1px 0 #000",
          }}
        >
          CLASSIFIED — FOR ELITE EDUCATORS ONLY
        </p>
        <p
          style={{
            fontFamily: "'Comic Sans MS', cursive",
            color: "#FFD700",
            fontSize: "0.8rem",
            marginTop: 6,
          }}
        >
          Welcome back, <strong>{session.user.email}</strong>! You made it. 🎉
        </p>
        <div style={{ marginTop: 14 }}>
          <SignOutButton />
        </div>
        <div style={{ fontSize: "1.2rem", letterSpacing: 6, color: "#FFD700", marginTop: 8 }}>
          ☆ ☆ ☆ ☆ ☆ ☆ ☆ ☆ ☆ ☆
        </div>
      </section>

      {/* Alert */}
      <div className="alert-box" role="note" style={{ borderColor: "#FFD700", background: "#fffbe6" }}>
        <span style={{ fontSize: "1.5rem" }}>🔐</span>
        <div style={{ color: "#4B0082" }}>
          <strong>TOP SECRET!</strong> — This page is only visible to verified VIP teachers. If you can read this, congratulations: you are special. Please do not tell the NQTs.
        </div>
      </div>

      <div className="fancy-hr" style={{ background: "linear-gradient(to right, #4B0082, #FFD700, #7B00D4, #FFD700, #4B0082)" }} />

      <div
        className="section-title"
        style={{ background: "linear-gradient(to right, #4B0082, #7B00D4, #4B0082)", color: "#FFD700" }}
      >
        👑 YOUR EXCLUSIVE VIP BENEFITS 👑
      </div>
      <div className="fancy-hr" style={{ background: "linear-gradient(to right, #4B0082, #FFD700, #7B00D4, #FFD700, #4B0082)" }} />

      {/* VIP Cards */}
      <section className="card-grid">
        {vipPerks.map((perk) => (
          <div key={perk.title} className="card win95-raised" style={{ borderColor: "#FFD700" }}>
            <div className="card-emoji" style={{ background: "linear-gradient(135deg, #4B0082, #7B00D4)" }}>
              {perk.emoji}
            </div>
            <div className="card-body">
              <div className="card-title" style={{ color: "#4B0082" }}>{perk.title}</div>
              <p className="card-text">{perk.description}</p>
              <span className="card-badge" style={{ background: "#4B0082", color: "#FFD700" }}>VIP ONLY</span>
            </div>
          </div>
        ))}
      </section>

      <div className="fancy-hr" style={{ background: "linear-gradient(to right, #4B0082, #FFD700, #7B00D4, #FFD700, #4B0082)" }} />

      <div style={{ padding: "16px", background: "#c0c0c0", textAlign: "center" }}>
        <p
          style={{
            fontFamily: "'Comic Sans MS', cursive",
            fontSize: "0.75rem",
            color: "#4B0082",
            fontWeight: 900,
          }}
        >
          🔒 This area is protected. Unauthorised access will result in a very stern letter and possible INSET day attendance.
        </p>
      </div>
    </main>
  );
}
