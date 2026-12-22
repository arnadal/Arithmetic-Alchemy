// Tiny pixel-art toolkit: draw shapes on a character grid, add an outline, export rows for <PixelArt>.
export class Grid {
  constructor(w, h) {
    this.w = w;
    this.h = h;
    this.c = Array.from({ length: h }, () => Array(w).fill('.'));
  }
  get(x, y) { return this.c[y]?.[x] ?? '.'; }
  set(x, y, ch) {
    if (x >= 0 && y >= 0 && x < this.w && y < this.h) this.c[y][x] = ch;
    return this;
  }
  rect(x, y, w, h, ch) {
    for (let j = 0; j < h; j++) for (let i = 0; i < w; i++) this.set(x + i, y + j, ch);
    return this;
  }
  ellipse(cx, cy, rx, ry, ch, minY = -1e9, maxY = 1e9) {
    for (let y = Math.floor(cy - ry); y <= Math.ceil(cy + ry); y++) {
      if (y < minY || y > maxY) continue;
      for (let x = Math.floor(cx - rx); x <= Math.ceil(cx + rx); x++) {
        const dx = (x + 0.5 - cx) / rx;
        const dy = (y + 0.5 - cy) / ry;
        if (dx * dx + dy * dy <= 1) this.set(x, y, ch);
      }
    }
    return this;
  }
  // Slanted block: edges go from (a0..b0) on row y0 to (a1..b1) on row y1.
  trap(y0, y1, a0, b0, a1, b1, ch) {
    for (let y = y0; y <= y1; y++) {
      const t = y1 === y0 ? 0 : (y - y0) / (y1 - y0);
      const a = Math.round(a0 + (a1 - a0) * t);
      this.rect(a, y, Math.round(b0 + (b1 - b0) * t) - a, 1, ch);
    }
    return this;
  }
  paste(o, ox, oy) {
    o.c.forEach((row, y) => row.forEach((v, x) => { if (v !== '.') this.set(ox + x, oy + y, v); }));
    return this;
  }
  // Returns a new grid, 1px bigger on every side, with an outline around all shapes.
  outline(ch = 'k') {
    const o = new Grid(this.w + 2, this.h + 2);
    this.c.forEach((row, y) => row.forEach((v, x) => { o.c[y + 1][x + 1] = v; }));
    const edge = [];
    for (let y = 0; y < o.h; y++) for (let x = 0; x < o.w; x++) {
      if (o.get(x, y) !== '.') continue;
      if ([[1, 0], [-1, 0], [0, 1], [0, -1]].some(([dx, dy]) => o.get(x + dx, y + dy) !== '.')) edge.push([x, y]);
    }
    edge.forEach(([x, y]) => o.set(x, y, ch));
    return o;
  }
  // Doubles the resolution and rounds off stair-steps (Scale2x).
  smooth() {
    const o = new Grid(this.w * 2, this.h * 2);
    for (let y = 0; y < this.h; y++) for (let x = 0; x < this.w; x++) {
      const p = this.get(x, y), a = this.get(x, y - 1), b = this.get(x + 1, y), c = this.get(x - 1, y), d = this.get(x, y + 1);
      o.set(2 * x, 2 * y, c === a && c !== d && a !== b ? a : p).set(2 * x + 1, 2 * y, a === b && a !== c && b !== d ? b : p);
      o.set(2 * x, 2 * y + 1, d === c && d !== b && c !== a ? c : p).set(2 * x + 1, 2 * y + 1, b === d && b !== a && d !== c ? d : p);
    }
    return o;
  }
  // Recolours a block, but only where one of the characters in `on` already is.
  paint(x, y, w, h, ch, on) {
    for (let j = y; j < y + h; j++) for (let i = x; i < x + w; i++) if (on.includes(this.get(i, j))) this.set(i, j, ch);
    return this;
  }
  hiRes() {
    const rows = this.outline().rows();
    rows.res = 2;
    return rows;
  }
  rows() { return this.c.map((r) => r.join('')); }
}
