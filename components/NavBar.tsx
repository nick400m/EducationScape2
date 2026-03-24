"use client";

import Link from "next/link";
import { useSession, signOut } from "next-auth/react";

export default function NavBar() {
  const { data: session } = useSession();

  const links = [
    { label: "🏠 Home", href: "/" },
    { label: "✨ Features", href: "/#features" },
    { label: "📧 Contact", href: "/#contact" },
    { label: "📖 Guestbook", href: "#guestbook" },
    { label: "🔗 Cool Links", href: "#links" },
    { label: "❓ FAQ", href: "#faq" },
  ];

  return (
    <nav className="navbar" role="navigation" aria-label="Main navigation">
      <span className="navbar-brand">✏️ Magic Teacher</span>
      {links.map((link) => (
        <Link key={link.label} href={link.href} className="win95-btn">
          {link.label}
        </Link>
      ))}
      <span
        className="con-flash"
        style={{
          padding: "3px 8px",
          fontSize: "0.7rem",
          fontWeight: 900,
          fontFamily: "'Comic Sans MS', cursive",
        }}
      >
        🚧 UNDER CONSTRUCTION 🚧
      </span>

      {/* Auth button — pushed to far right */}
      <span style={{ marginLeft: "auto" }}>
        {session?.user ? (
          <button
            className="win95-btn"
            style={{ fontSize: "0.75rem", padding: "3px 10px", background: "#4B0082", color: "#FFD700", borderColor: "#FFD700" }}
            onClick={() => signOut({ callbackUrl: "/" })}
          >
            🚪 Sign Out
          </button>
        ) : (
          <Link
            href="/vip"
            className="win95-btn"
            style={{ fontSize: "0.75rem", padding: "3px 10px", background: "#4B0082", color: "#FFD700" }}
          >
            👑 VIP Login
          </Link>
        )}
      </span>
    </nav>
  );
}
