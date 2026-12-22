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

// Extra detail colours: fixed ones, plus lighter or darker tones of a sprite's own palette.
const FIXED = { W: '#ffffff', Y: '#f3c75e' };
const TONES = { 1: ['h', '#fff'], 2: ['c', '#000'], 3: ['c', '#fff'], 4: ['i', '#000'], 5: ['i', '#fff'], 6: ['s', '#000'] };
const fillFor = (palette, ch) => palette[ch] ?? FIXED[ch] ?? (TONES[ch] && `color-mix(in srgb, ${palette[TONES[ch][0]]} 72%, ${TONES[ch][1]})`);

export default function PixelArt({ rows, palette, title, scale, ...props }) {
  const w = Math.max(...rows.map((r) => r.length));
  const h = rows.length;
  const px = scale / (rows.res ?? 1);
  if (scale) { props.width = w * px; props.height = h * px; }
  else if (typeof props.width === 'number' && props.height == null) props.height = (props.width * h) / w;
  return (
    <svg viewBox={`0 0 ${w} ${h}`} shapeRendering="crispEdges" role={title ? 'img' : 'presentation'} aria-label={title} {...props}>
      {runsFor(rows).map((r) => fillFor(palette, r.ch) && <rect key={`${r.x}-${r.y}`} x={r.x} y={r.y} width={r.w} height="1" fill={fillFor(palette, r.ch)} />)}
    </svg>
  );
}
