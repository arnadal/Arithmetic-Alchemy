import PixelArt from './Pixel';
import { Grid } from './draw';
import { Alchemist, ManekiNeko } from './Characters';
import { Flame, Lantern, MiniBottle } from './Items';
import { anim, delay } from '@/lib/animations';
import { hueFor } from '@/lib/game';

const BGP = {
  k: '#2a1a12', t: '#5a3a24', T: '#7a5033', l: '#a8774a', L: '#c99a63', p: '#f0e4c8', P: '#dfcfa6',
  f: '#b3b56b', g: '#c6c882', F: '#6e7a3c', r: '#d9382c', c: '#f6ecd6', a: '#8fd0ee', b: '#b4e1f3', d: '#d7f1f7',
  u: '#5b6faa', U: '#46568a', w: '#ffffff', v: '#69a655', V: '#4a8040', y: '#f7b3c8', Y: '#fcd6e1', x: '#e58bab',
  s: '#e8b53a', S: '#8a8a94', Z: '#5f5f6c', e: '#b9b2a2', n: '#3a2a22'
};

// The view through the window: Mt. Fuji, a red sun, hills and a cherry blossom branch.
const windowView = () => {
  const g = new Grid(148, 64);
  g.rect(0, 0, 148, 22, 'a').rect(0, 22, 148, 22, 'b').rect(0, 44, 148, 20, 'd');
  g.ellipse(104, 20, 7, 7, 'r');
  g.ellipse(30, 12, 10, 3, 'w').ellipse(38, 10, 7, 3, 'w').ellipse(124, 28, 9, 2.5, 'w');
  g.trap(14, 36, 69, 77, 50, 96, 'u').trap(36, 62, 50, 96, 10, 136, 'u');
  g.trap(14, 36, 73, 77, 73, 96, 'U').trap(36, 62, 73, 96, 73, 136, 'U');
  g.trap(14, 26, 69, 77, 61, 85, 'w');
  for (let x = 60; x <= 86; x += 4) g.rect(x, 26, 2, 3, 'w');
  g.ellipse(20, 68, 50, 14, 'V').ellipse(100, 72, 60, 12, 'v').ellipse(150, 70, 40, 10, 'V');
  g.trap(24, 64, 128, 134, 126, 136, 'T');
  for (let i = 0; i < 16; i++) g.rect(128 - i, 36 + Math.floor(i * 0.6), 3, 2, 'T');
  [[122, 28, 14, 9], [114, 38, 9, 6], [138, 36, 10, 7]].forEach(([x, y, rx, ry]) => {
    g.ellipse(x + 2, y + 2, rx, ry, 'x').ellipse(x, y, rx, ry, 'y').ellipse(x - 3, y - 3, rx * 0.5, ry * 0.4, 'Y');
  });
  [[104, 30], [108, 44], [130, 46], [96, 40]].forEach(([x, y]) => g.rect(x, y, 2, 2, 'Y'));
  [36, 74, 112].forEach((x) => g.rect(x, 0, 2, 64, 't'));
  return g.rect(0, 31, 148, 2, 't');
};

const background = () => {
  const g = new Grid(320, 180);
  g.rect(0, 0, 320, 88, 'p').rect(0, 0, 320, 10, 't').rect(0, 0, 320, 2, 'T').rect(0, 10, 320, 2, 'P');
  [0, 60, 254, 314].forEach((x) => g.rect(x, 10, 6, 78, 't').rect(x, 10, 1, 78, 'T'));
  g.rect(82, 14, 156, 70, 't').rect(82, 14, 156, 2, 'T').paste(windowView(), 86, 18);
  g.rect(78, 84, 164, 3, 'l').rect(78, 87, 164, 1, 'k');
  g.rect(0, 88, 320, 5, 't').rect(0, 88, 320, 1, 'T').rect(0, 93, 320, 15, 'T');
  for (let x = 0; x < 320; x += 8) g.rect(x, 93, 1, 15, 't');
  g.rect(0, 107, 320, 1, 'k').rect(0, 108, 320, 72, 'f');
  for (let row = 0; row < 3; row++) {
    for (let x = (row % 2 ? 40 : 0) - 80; x < 320; x += 80) {
      const y = 108 + row * 32;
      g.rect(x, y, 80, 2, 'F').rect(x, y, 2, 32, 'F');
      for (let yy = y + 4; yy < y + 30; yy += 4) g.rect(x + 2, yy, 78, 1, 'g');
    }
  }
  [40, 62, 84].forEach((y) => g.rect(8, y, 52, 3, 'l').rect(8, y + 3, 52, 1, 'k'));
  // hanging scroll with a zen circle
  g.rect(272, 22, 28, 3, 't').rect(274, 25, 24, 50, 'c').rect(274, 25, 2, 50, 'r').rect(296, 25, 2, 50, 'r').rect(272, 75, 28, 3, 't');
  g.ellipse(286, 48, 9, 9, 'k').ellipse(286, 48, 6, 6, 'c').rect(286, 38, 8, 4, 'c').rect(284, 64, 3, 6, 'r');
  // stone hearth
  g.rect(258, 132, 54, 16, 'S').rect(258, 132, 54, 4, 'e').rect(258, 136, 54, 1, 'Z').rect(258, 148, 54, 1, 'k');
  [14, 28, 42].forEach((x) => g.rect(258 + x, 137, 1, 5, 'Z'));
  [7, 21, 35, 49].forEach((x) => g.rect(258 + x, 142, 1, 6, 'Z'));
  g.rect(258, 142, 54, 1, 'Z');
  return g.rows();
};

const counter = () => {
  const g = new Grid(160, 34);
  g.rect(0, 0, 160, 6, 'L').rect(0, 6, 160, 2, 'l').rect(0, 8, 160, 1, 'k').rect(0, 9, 160, 25, 'T').rect(0, 9, 160, 2, 's').rect(0, 31, 160, 3, 'r');
  [4, 44, 84, 124].forEach((x) => g.rect(x, 13, 32, 16, 't').rect(x + 2, 15, 28, 12, 'T').ellipse(x + 16, 21, 4, 4, 's').ellipse(x + 16, 21, 2, 2, 'T'));
  return g.rows();
};

const kama = () => {
  const g = new Grid(36, 31);
  g.ellipse(18, 17, 16.5, 11, 'd').ellipse(16, 15, 13.5, 9, 'i').ellipse(12, 12, 6, 3.5, 'l');
  g.rect(5, 26, 4, 5, 'd').rect(27, 26, 4, 5, 'd').rect(0, 10, 3, 4, 'd').rect(33, 10, 3, 4, 'd');
  g.ellipse(18, 7, 15, 4, 'r').ellipse(18, 7, 13, 3, 'g').ellipse(16, 6.5, 8, 1.5, 'h');
  return g.outline().rows();
};

const BG = background();
const COUNTER = counter();
const KAMA = kama();
const GLOWS = [72, 248];

// The potioneer's workshop: an Edo-style shop with Mt. Fuji outside. Children are drawn on top.
export function WorkshopMap({ children, className, slice = false }) {
  return (
    <svg
      viewBox="0 0 320 180" preserveAspectRatio={slice ? 'xMidYMid slice' : 'xMidYMid meet'}
      shapeRendering="crispEdges" className={className} role="img" aria-label="The alchemist's workshop"
    >
      <PixelArt rows={BG} palette={BGP} x={0} y={0} width={320} height={180} />
      {GLOWS.map((x, i) => (
        <g key={x}>
          <ellipse cx={x} cy={24} rx={20} ry={16} fill="#ffcf5a" opacity=".14" />
          <ellipse cx={x} cy={24} rx={12} ry={10} fill="#ffcf5a" opacity=".16" />
          <g className={anim.sway} style={delay(i, 0.9)}><Lantern x={x - 8} y={10} scale={1} /></g>
        </g>
      ))}
      {[0, 1, 2].flatMap((r) => [0, 1, 2, 3].map((c) => (
        <MiniBottle key={`${r}${c}`} hue={hueFor(r * 4 + c + 2)} x={11 + c * 12} y={[40, 62, 84][r] - 14} scale={1} />
      )))}
      {[270, 290].map((x, i) => <Flame key={x} x={x} y={122} scale={1} className={anim.flicker} style={delay(i, 0.2)} />)}
      <PixelArt rows={KAMA} palette={{ k: '#1f1410', d: '#2d2a3a', i: '#4a4660', l: '#6e6a88', r: '#3a3650', g: '#78e05c', h: '#c8ff9a' }} x={265} y={100} scale={1} title="Bubbling cauldron" />
      {[272, 280, 288].map((x, i) => <rect key={x} x={x} y={98} width={2} height={2} fill="#c8ff9a" className={anim.bubble} style={delay(i, 0.8)} />)}
      <g className={anim.idle}><Alchemist x={190} y={70} scale={1} /></g>
      <PixelArt rows={COUNTER} palette={BGP} x={84} y={116} width={160} height={34} />
      <MiniBottle hue={130} x={150} y={106} scale={1} /><MiniBottle hue={330} x={164} y={106} scale={1} />
      <g className={anim.idle} style={delay(1, 0.5)}><ManekiNeko x={228} y={102} scale={1} /></g>
      {children}
    </svg>
  );
}
