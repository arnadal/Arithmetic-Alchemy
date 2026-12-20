// Renders a sprite from rows of characters. Each character maps to a colour in `palette`; "." is transparent.
// Horizontal runs are merged into single <rect>s, so sprites stay tiny and fast.
const cache = new WeakMap();

const runsFor = (rows) => {
  const hit = cache.get(rows);
  if (hit) return hit;
  const runs = [];
  rows.forEach((row, y) => {
    for (let x = 0; x < row.length; ) {
      let w = 1;
      while (row[x + w] === row[x]) w++;
      if (row[x] !== '.') runs.push({ x, y, w, ch: row[x] });
      x += w;
    }
  });
  cache.set(rows, runs);
  return runs;
};

export default function PixelArt({ rows, palette, title, scale, ...props }) {
  const w = Math.max(...rows.map((r) => r.length));
  const h = rows.length;
  if (scale) { props.width = w * scale; props.height = h * scale; }
  else if (typeof props.width === 'number' && props.height == null) props.height = (props.width * h) / w;
  return (
    <svg viewBox={`0 0 ${w} ${h}`} shapeRendering="crispEdges" role={title ? 'img' : 'presentation'} aria-label={title} {...props}>
      {runsFor(rows).map((r) => palette[r.ch] && <rect key={`${r.x}-${r.y}`} x={r.x} y={r.y} width={r.w} height="1" fill={palette[r.ch]} />)}
    </svg>
  );
}
