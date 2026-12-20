// Falling cherry blossom petals. Positions are derived from the index, so server and client always match.
export default function Petals({ count = 12 }) {
  return (
    <div className="petals" aria-hidden="true">
      {Array.from({ length: count }, (_, i) => (
        <span
          key={i} className="petal"
          style={{ '--x': `${(i * 37 + 11) % 100}%`, '--s': `${6 + (i % 3) * 2}px`, '--d': `${9 + (i % 5) * 2}s`, '--t': `-${(i * 1.7) % 12}s`, '--sway': `${(i % 2 ? 1 : -1) * (30 + ((i * 7) % 50))}px` }}
        />
      ))}
    </div>
  );
}
