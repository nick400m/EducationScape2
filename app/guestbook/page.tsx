"use client";

import { useEffect, useState } from "react";

interface Entry {
  id: string;
  name: string;
  message: string;
  created_at: string;
}

export default function GuestbookPage() {
  const [entries, setEntries] = useState<Entry[]>([]);
  const [name, setName] = useState("");
  const [message, setMessage] = useState("");
  const [error, setError] = useState("");
  const [pending, setPending] = useState(false);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetch("/api/guestbook")
      .then((r) => r.json())
      .then((data) => { setEntries(data); setLoading(false); })
      .catch(() => setLoading(false));
  }, []);

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setError("");
    setPending(true);

    const res = await fetch("/api/guestbook", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ name, message }),
    });
    const data = await res.json();
    setPending(false);

    if (!res.ok) {
      setError(data.error ?? "Something went wrong.");
      return;
    }

    setEntries([data, ...entries]);
    setName("");
    setMessage("");
  }

  function formatDate(iso: string) {
    return new Date(iso).toLocaleDateString("en-GB", {
      day: "numeric", month: "short", year: "numeric",
    });
  }

  return (
    <main id="guestbook" style={{ background: "#c0c0c0", minHeight: "60vh" }}>
      <div className="section-title">📖 GUESTBOOK — SIGN IT OR ELSE!! 📖</div>
      <div className="fancy-hr" />

      <div className="alert-box" role="note">
        <span style={{ fontSize: "1.5rem" }}>📖</span>
        <div>
          <strong>Welcome to the Magic Teacher Guestbook!</strong> — Leave a message for the world to see. Be nice. We will read it. Probably.{" "}
          <span className="blink" style={{ color: "#ff0000", fontWeight: 900 }}>● LIVE</span>
        </div>
      </div>

      {/* Sign the guestbook */}
      <div style={{ padding: "16px 20px" }}>
        <div className="win95-raised" style={{ maxWidth: 480, margin: "0 auto" }}>
          <div className="win95-titlebar">
            <span>✍️ Sign the Guestbook</span>
            <span className="win95-close-btn">✕</span>
          </div>
          <div style={{ padding: "16px" }}>
            <form onSubmit={handleSubmit} style={{ display: "flex", flexDirection: "column", gap: 10 }}>
              <div>
                <label
                  htmlFor="gb-name"
                  style={{ display: "block", fontSize: "0.8rem", fontFamily: "'Comic Sans MS', cursive", color: "#003300", marginBottom: 3 }}
                >
                  👤 Your Name:
                </label>
                <input
                  id="gb-name"
                  type="text"
                  required
                  maxLength={60}
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  className="win95-inset"
                  style={{ width: "100%", padding: "4px 6px", fontFamily: "'Comic Sans MS', cursive", fontSize: "0.85rem", background: "#fff", color: "#000", border: "none", outline: "none" }}
                />
              </div>
              <div>
                <label
                  htmlFor="gb-message"
                  style={{ display: "block", fontSize: "0.8rem", fontFamily: "'Comic Sans MS', cursive", color: "#003300", marginBottom: 3 }}
                >
                  💬 Your Message: <span style={{ color: "#555" }}>({message.length}/500)</span>
                </label>
                <textarea
                  id="gb-message"
                  required
                  maxLength={500}
                  rows={3}
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  className="win95-inset"
                  style={{ width: "100%", padding: "4px 6px", fontFamily: "'Comic Sans MS', cursive", fontSize: "0.85rem", background: "#fff", color: "#000", border: "none", outline: "none", resize: "vertical" }}
                />
              </div>

              {error && (
                <div className="win95-inset" style={{ padding: "6px 8px", background: "#fff0f0", color: "#cc0000", fontSize: "0.78rem", fontFamily: "'Comic Sans MS', cursive" }}>
                  ⚠️ {error}
                </div>
              )}

              <button className="win95-btn" type="submit" disabled={pending} style={{ fontSize: "0.9rem", padding: "6px" }}>
                {pending ? "⏳ Sending..." : "📨 Sign the Guestbook!!!"}
              </button>
            </form>
          </div>
        </div>
      </div>

      <div className="fancy-hr" />

      {/* Entries */}
      <div style={{ padding: "0 20px 20px" }}>
        {loading && (
          <p style={{ fontFamily: "'Comic Sans MS', cursive", color: "#003300", textAlign: "center", padding: 16 }}>
            ⏳ Loading entries...
          </p>
        )}
        {!loading && entries.length === 0 && (
          <div className="win95-inset" style={{ padding: "12px 14px", textAlign: "center" }}>
            <p style={{ fontFamily: "'Comic Sans MS', cursive", fontSize: "0.85rem", color: "#003300" }}>
              😢 No entries yet! Be the first to sign the guestbook!
            </p>
          </div>
        )}
        {entries.map((entry) => (
          <div key={entry.id} className="win95-inset" style={{ padding: "12px 14px", marginBottom: 10 }}>
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 6 }}>
              <strong style={{ fontFamily: "'Comic Sans MS', cursive", fontSize: "0.9rem", color: "#007A3D" }}>
                ✏️ {entry.name}
              </strong>
              <span style={{ fontFamily: "'Comic Sans MS', cursive", fontSize: "0.7rem", color: "#555" }}>
                📅 {formatDate(entry.created_at)}
              </span>
            </div>
            <p style={{ fontFamily: "'Comic Sans MS', cursive", fontSize: "0.82rem", color: "#002200", lineHeight: 1.5 }}>
              {entry.message}
            </p>
          </div>
        ))}
      </div>
    </main>
  );
}
