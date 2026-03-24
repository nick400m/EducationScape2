export default function NavBar() {
  const links = [
    { label: "🏠 Home", href: "#home" },
    { label: "✨ Features", href: "#features" },
    { label: "📧 Contact", href: "#contact" },
    { label: "📖 Guestbook", href: "#guestbook" },
    { label: "🔗 Cool Links", href: "#links" },
    { label: "❓ FAQ", href: "#faq" },
  ];

  return (
    <nav className="navbar" role="navigation" aria-label="Main navigation">
      <span className="navbar-brand">✏️ Magic Teacher</span>
      {links.map((link) => (
        <a key={link.label} href={link.href} className="win95-btn">
          {link.label}
        </a>
      ))}
      <span
        className="con-flash"
        style={{
          marginLeft: "auto",
          padding: "3px 8px",
          fontSize: "0.7rem",
          fontWeight: 900,
          fontFamily: "'Comic Sans MS', cursive",
        }}
      >
        🚧 UNDER CONSTRUCTION 🚧
      </span>
    </nav>
  );
}
