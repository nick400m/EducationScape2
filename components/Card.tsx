type CardProps = {
  emoji: string;
  title: string;
  description: string;
  badge?: string;
};

export default function Card({ emoji, title, description, badge }: CardProps) {
  return (
    <div className="card">
      <div className="win95-titlebar">
        <span>📁 {title}</span>
        <span className="win95-close-btn" aria-hidden="true">✕</span>
      </div>
      <span className="card-emoji" aria-hidden="true">{emoji}</span>
      <div className="card-body">
        <h3 className="card-title">{title}</h3>
        <p className="card-text">{description}</p>
        {badge && <span className="card-badge">⚡ {badge}</span>}
      </div>
    </div>
  );
}
