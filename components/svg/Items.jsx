import PixelArt from './Pixel';
import { Grid } from './draw';

const PAL = { k: '#2a1a12', w: '#e4f4ff', v: '#a9c8e2', W: '#ffffff', b: '#b07a3e', B: '#7e5026', q: '#d9a566', t: '#d9382c', z: '#f6ecd6' };
const liquid = (h) => ({ c: `hsl(${h} 85% 58%)`, d: `hsl(${h} 70% 38%)`, h: `hsl(${h} 95% 82%)` });

// Round glass flask, cork stopper, bubbles and a little paper tag.
const bottle = () => {
  const g = new Grid(16, 23);
  g.ellipse(8, 15, 7.5, 7.5, 'w');
  g.ellipse(8, 16, 6.3, 6.3, 'd', 11);
  g.ellipse(7.2, 15.2, 5, 5, 'c', 11);
  for (let x = 0; x < 16; x++) if ('cd'.includes(g.get(x, 11))) g.set(x, 11, 'h');
  g.rect(5, 17, 2, 2, 'h').rect(10, 14, 1, 1, 'h').rect(9, 19, 1, 1, 'h');
  g.rect(3, 12, 1, 4, 'W').rect(4, 11, 1, 1, 'W');
  g.rect(6, 4, 4, 4, 'w').rect(9, 4, 1, 4, 'v').rect(5, 3, 6, 1, 'w');
  g.rect(5, 0, 6, 3, 'b').rect(5, 2, 6, 1, 'B').rect(6, 0, 2, 1, 'q');
  g.rect(10, 5, 3, 4, 't').rect(11, 6, 1, 1, 'z').rect(9, 5, 1, 1, 't');
  return g.outline().rows();
};
const miniBottle = () => {
  const g = new Grid(9, 12);
  g.rect(3, 0, 3, 2, 'b').rect(3, 2, 3, 3, 'w').ellipse(4.5, 8, 4.2, 4, 'w');
  g.ellipse(4.5, 8.5, 3.2, 3.2, 'd', 7).ellipse(4, 8, 2.2, 2.2, 'c', 7).rect(2, 7, 1, 2, 'W');
  return g.outline().rows();
};
const coin = () => {
  const g = new Grid(12, 12);
  g.ellipse(6, 6, 5.5, 5.5, 'o').ellipse(5.5, 5.5, 4.5, 4.5, 'y').rect(5, 5, 2, 2, 'k').rect(3, 3, 2, 1, 'h');
  return g.outline().rows();
};
// Three hand-shaped flame frames; <Fire> cycles through them so the fire flickers in place.
const flame = (f) => {
  const g = new Grid(10, 14);
  const [top, lean] = [[1, 0], [0, 1], [2, -1]][f];
  g.ellipse(5, 9.5, 4.5, 4.5, 'r').trap(top, 8, 5 + lean, 6 + lean, 1, 9, 'r');
  g.ellipse(5, 10.5, 3, 3.5, 'o').trap(4 + top, 9, 5 + lean, 6 + lean, 3, 7, 'o').ellipse(5, 11.5, 1.8, 2.5, 'y');
  return g.rows();
};
const lantern = () => {
  const g = new Grid(14, 22);
  g.ellipse(7, 11, 6.5, 8, 'r').rect(4, 0, 6, 2, 'k').rect(4, 20, 6, 2, 'k');
  [7, 10, 13, 16].forEach((y) => { for (let x = 0; x < 14; x++) if (g.get(x, y) === 'r') g.set(x, y, 'R'); });
  g.rect(3, 6, 1, 6, 'h');
  return g.outline().rows();
};

const BOTTLE = bottle();
const MINI = miniBottle();
const COIN = coin();
const FLAMES = [0, 1, 2].map(flame);
const LANTERN = lantern();
const HEART = ['..kkk.kkk..', '.kRRRkRRRk.', 'kRhRRRRRRRk', 'kRhRRRRRRRk', 'kRRRRRRRRRk', '.kRRRRRRRk.', '..kRRRRRk..', '...kRRRk...', '....kRk....', '.....k.....'];
const SPARKLE = ['...y...', '...y...', '..yyy..', 'yyyyyyy', '..yyy..', '...y...', '...y...'];

export const Bottle = ({ hue = 280, ...p }) => <PixelArt rows={BOTTLE} palette={{ ...PAL, ...liquid(hue) }} title="Potion" {...p} />;
export const MiniBottle = ({ hue = 280, ...p }) => <PixelArt rows={MINI} palette={{ ...PAL, ...liquid(hue) }} {...p} />;
export const Coin = (p) => <PixelArt rows={COIN} palette={{ k: '#4a3000', o: '#c98a1a', y: '#ffd23f', h: '#fff3a6' }} title="Gold coin" {...p} />;
export const Heart = (p) => <PixelArt rows={HEART} palette={{ k: '#2a1a12', R: '#e8445a', h: '#ffb3c1' }} title="Heart" {...p} />;
export const Sparkle = (p) => <PixelArt rows={SPARKLE} palette={{ y: '#fff3a6' }} {...p} />;
export const Fire = (p) => (
  <g>
    {FLAMES.map((rows, i) => (
      <PixelArt key={i} rows={rows} palette={{ r: '#e8392c', o: '#ff9a1f', y: '#ffe55c' }} className="a-fr" style={{ animationDelay: `${-i * 0.2}s` }} {...p} />
    ))}
  </g>
);
export const Lantern = (p) => <PixelArt rows={LANTERN} palette={{ k: '#2a1a12', r: '#e03a2c', R: '#a82a20', h: '#ff9a8a' }} {...p} />;
