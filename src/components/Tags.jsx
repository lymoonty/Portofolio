export default function Tags({ items }) {
  return <ul className="tags">{items.map(t => <li key={t}>{t}</li>)}</ul>;
}
