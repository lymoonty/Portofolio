export default function SectionCard({ icon: Icon, title, subtitle, tone, onClick }) {
  return (
    <button className={`section-card tone-${tone}`} onClick={onClick}>
      <span className="section-icon"><Icon size={28} strokeWidth={2} /></span>
      <span className="section-copy">
        <strong>{title}</strong>
        <small>{subtitle}</small>
      </span>
    </button>
  );
}
