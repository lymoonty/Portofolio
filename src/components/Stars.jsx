// Bintang berkelap-kelip. Posisinya dihitung dari nomor urut supaya tetap sama tiap render.
export default function Stars({ count }) {
  return (
    <span className="stars" aria-hidden="true">
      {Array.from({ length: count }, (_, i) => (
        <i key={i} style={{
          left: `${(i * 37 + 7) % 97}%`,
          top: `${(i * 53 + 11) % 93}%`,
          '--size': `${10 + (i * 7) % 18}px`,
          '--delay': `${-((i * 0.31) % 2.4)}s`,
          '--color': ['#ffd85e', '#ffffff', '#ffb3c8', '#8fb4ee'][i % 4]
        }} />
      ))}
    </span>
  );
}
