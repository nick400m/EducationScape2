"use client";

import { useState } from "react";
import { signIn } from "next-auth/react";
import { useRouter } from "next/navigation";

export default function LoginPage() {
  const router = useRouter();
  const [mode, setMode] = useState<"login" | "register">("login");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [pending, setPending] = useState(false);

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setError("");
    setPending(true);

    if (mode === "register") {
      const res = await fetch("/api/register", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email, password }),
      });
      const data = await res.json();
      if (!res.ok) {
        setError(data.error ?? "Registration failed.");
        setPending(false);
        return;
      }
    }

    const result = await signIn("credentials", {
      email,
      password,
      redirect: false,
    });

    setPending(false);

    if (result?.error) {
      setError("Invalid email or password.");
    } else {
      router.push("/vip");
    }
  }

  return (
    <main style={{ padding: "24px 16px", background: "#c0c0c0", minHeight: "60vh" }}>
      <div className="win95-raised" style={{ maxWidth: 360, margin: "0 auto" }}>
        <div className="win95-titlebar">
          <span>🔐 VIP Teacher Access</span>
          <span className="win95-close-btn">✕</span>
        </div>
        <div style={{ padding: "20px 16px" }}>
          {/* Mode toggle */}
          <div style={{ display: "flex", marginBottom: 16, gap: 0 }}>
            <button
              className="win95-btn"
              style={{
                flex: 1,
                background: mode === "login" ? "#007A3D" : "#c0c0c0",
                color: mode === "login" ? "#FFF200" : "#007A3D",
              }}
              onClick={() => { setMode("login"); setError(""); }}
              type="button"
            >
              🔑 Login
            </button>
            <button
              className="win95-btn"
              style={{
                flex: 1,
                background: mode === "register" ? "#007A3D" : "#c0c0c0",
                color: mode === "register" ? "#FFF200" : "#007A3D",
              }}
              onClick={() => { setMode("register"); setError(""); }}
              type="button"
            >
              📝 Register
            </button>
          </div>

          <form onSubmit={handleSubmit} style={{ display: "flex", flexDirection: "column", gap: 10 }}>
            <div>
              <label
                htmlFor="email"
                style={{ display: "block", fontSize: "0.8rem", fontFamily: "'Comic Sans MS', cursive", color: "#003300", marginBottom: 3 }}
              >
                📧 Email Address:
              </label>
              <input
                id="email"
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="win95-inset"
                style={{
                  width: "100%",
                  padding: "4px 6px",
                  fontFamily: "'Comic Sans MS', cursive",
                  fontSize: "0.85rem",
                  background: "#fff",
                  color: "#000",
                  border: "none",
                  outline: "none",
                }}
              />
            </div>
            <div>
              <label
                htmlFor="password"
                style={{ display: "block", fontSize: "0.8rem", fontFamily: "'Comic Sans MS', cursive", color: "#003300", marginBottom: 3 }}
              >
                🔒 Password:
              </label>
              <input
                id="password"
                type="password"
                required
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className="win95-inset"
                style={{
                  width: "100%",
                  padding: "4px 6px",
                  fontFamily: "'Comic Sans MS', cursive",
                  fontSize: "0.85rem",
                  background: "#fff",
                  color: "#000",
                  border: "none",
                  outline: "none",
                }}
              />
            </div>

            {error && (
              <div className="win95-inset" style={{ padding: "6px 8px", background: "#fff0f0", color: "#cc0000", fontSize: "0.78rem", fontFamily: "'Comic Sans MS', cursive" }}>
                ⚠️ {error}
              </div>
            )}

            <button className="win95-btn" type="submit" disabled={pending} style={{ marginTop: 4, fontSize: "0.9rem", padding: "6px" }}>
              {pending ? "⏳ Please wait..." : mode === "login" ? "🚀 Login to VIP Area" : "📝 Create Account"}
            </button>
          </form>

          {mode === "register" && (
            <p style={{ fontSize: "0.7rem", fontFamily: "'Comic Sans MS', cursive", color: "#555", marginTop: 10, textAlign: "center" }}>
              Password must be at least 8 characters.
            </p>
          )}
        </div>
      </div>
    </main>
  );
}
