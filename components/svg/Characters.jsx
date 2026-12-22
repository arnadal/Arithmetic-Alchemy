import PixelArt from './Pixel';
import { Grid } from './draw';

const alchemist = () => {
  const g = new Grid(32, 46);
  g.trap(22, 45, 9, 23, 3, 29, 'i').rect(1, 25, 5, 13, 'i').rect(26, 25, 5, 13, 'i');
  g.trap(22, 45, 19, 23, 19, 29, 'n').rect(29, 25, 2, 13, 'n').rect(16, 36, 1, 10, 'n');
  g.rect(2, 36, 3, 3, 's').rect(27, 36, 3, 3, 's');
  for (let i = 0; i < 8; i++) g.rect(11 + Math.floor(i * 0.7), 22 + i, 2, 1, 'c').rect(19 - Math.floor(i * 0.7), 22 + i, 2, 1, 'c');
  g.rect(6, 33, 20, 3, 'o').rect(14, 19, 4, 3, 's');
  g.ellipse(16, 12, 7, 7, 's').ellipse(16, 8, 7.5, 5.5, 'h', -1e9, 10).ellipse(16, 2.5, 2.5, 2.5, 'h');
  g.rect(9, 10, 1, 4, 'h').rect(22, 10, 1, 4, 'h').rect(9, 9, 14, 2, 'r').rect(23, 10, 3, 1, 'r').rect(25, 11, 2, 2, 'r');
  g.rect(13, 12, 1, 2, 'e').rect(18, 12, 1, 2, 'e').rect(12, 11, 3, 1, 'w').rect(17, 11, 3, 1, 'w');
  g.rect(10, 15, 2, 1, 'p').rect(20, 15, 2, 1, 'p').rect(15, 14, 2, 2, 'z');
  g.ellipse(16, 17, 5.5, 3, 'w', 16).trap(19, 26, 11, 21, 14, 18, 'w');
  const d = g.smooth();
  d.paint(26, 24, 1, 2, 'W', 'e').paint(36, 24, 1, 2, 'W', 'e').paint(24, 7, 8, 2, '1', 'h').paint(22, 10, 4, 2, '1', 'h'); // eye glints, hair shine
  d.paint(6, 86, 52, 2, 'Y', 'in').paint(2, 68, 60, 2, 'Y', 'in').paint(12, 70, 40, 1, '2', 'o').paint(30, 66, 4, 6, 'Y', 'o'); // gold trim, sash knot
  [14, 20, 44].forEach((x) => d.paint(x, 74, 2, 12, '4', 'i').paint(x + 2, 76, 1, 10, '5', 'i')); // robe folds
  [[12, 56], [48, 60], [18, 80], [38, 78]].forEach(([x, y]) => d.paint(x, y + 1, 4, 1, 'Y', 'in').paint(x + 1, y, 2, 3, 'Y', 'in')); // stars
  d.paint(30, 40, 1, 10, 'i', 'w').paint(34, 40, 1, 8, 'i', 'w'); // beard strands
  return d.hiRes();
};

const customer = (kasa) => {
  const g = new Grid(24, 36);
  g.trap(16, 33, 6, 18, 3, 21, 'c').rect(0, 18, 5, 11, 'c').rect(19, 18, 5, 11, 'c').trap(18, 33, 14, 18, 14, 21, 'C');
  g.rect(1, 28, 3, 3, 's').rect(20, 28, 3, 3, 's').rect(5, 23, 14, 4, 'b').rect(10, 14, 4, 3, 's');
  for (let i = 0; i < 6; i++) g.rect(9 + Math.floor(i * 0.6), 16 + i, 2, 1, 'w').rect(13 - Math.floor(i * 0.6), 16 + i, 2, 1, 'w');
  g.ellipse(12, 8, 6.5, 6.5, 's').ellipse(12, 5, 7, 5, 'h', -1e9, 7).rect(5, 6, 2, 6, 'h').rect(17, 6, 2, 6, 'h');
  g.rect(9, 9, 1, 2, 'e').rect(14, 9, 1, 2, 'e').rect(7, 11, 2, 1, 'p').rect(15, 11, 2, 1, 'p').rect(11, 12, 2, 1, 'm');
  g.rect(16, 1, 2, 2, 'a').rect(5, 33, 6, 3, 't').rect(13, 33, 6, 3, 't');
  const out = new Grid(24, 40).paste(g, 0, 4);
  if (kasa) out.trap(0, 7, 11, 13, 1, 23, 'g').trap(0, 7, 12, 13, 12, 23, 'G');
  const d = out.smooth();
  d.paint(18, 26, 1, 2, 'W', 'e').paint(28, 26, 1, 2, 'W', 'e').paint(16, 11, 7, 2, '1', 'h').paint(14, 14, 3, 2, '1', 'h');
  [[9, 46], [33, 44], [13, 62], [30, 66], [3, 48], [41, 54], [19, 70]].forEach(([x, y]) => d.paint(x, y + 1, 3, 1, '3', 'cC').paint(x + 1, y, 1, 3, '3', 'cC')); // blossoms
  d.paint(10, 54, 28, 1, 'Y', 'b').paint(22, 54, 4, 8, 'Y', 'b').paint(10, 61, 28, 1, '6', 'b'); // obi cord and knot
  d.paint(12, 63, 1, 10, '2', 'c').paint(35, 63, 1, 10, '2', 'cC').paint(2, 56, 8, 1, 'Y', 'cC').paint(38, 56, 8, 1, 'Y', 'cC'); // folds, sleeve trim
  return d.hiRes();
};

const cat = () => {
  const g = new Grid(14, 18);
  g.ellipse(7, 13, 5.5, 5, 'w').ellipse(7, 6.5, 5.5, 4.5, 'w').rect(2, 1, 3, 3, 'w').rect(9, 1, 3, 3, 'w').rect(11, 5, 3, 7, 'w');
  g.rect(3, 2, 1, 1, 'p').rect(10, 2, 1, 1, 'p').rect(4, 6, 1, 2, 'e').rect(9, 6, 1, 2, 'e').rect(7, 8, 1, 1, 'p');
  g.ellipse(4, 4.5, 2, 1.5, 'o').rect(3, 10, 8, 1, 'r').rect(6, 11, 2, 2, 's');
  const d = g.smooth();
  d.paint(8, 12, 1, 2, 'W', 'e').paint(18, 12, 1, 2, 'W', 'e').paint(13, 24, 2, 1, 'e', 's'); // eyes, bell slot
  [[1, 15], [1, 17], [23, 15], [23, 17]].forEach(([x, y]) => d.paint(x, y, 4, 1, 'e', 'w')); // whiskers
  d.paint(6, 32, 1, 3, 'e', 'w').paint(10, 32, 1, 3, 'e', 'w').paint(18, 32, 1, 3, 'e', 'w'); // paws
  return d.hiRes();
};

const ALCHEMIST = alchemist();
const CUSTOMER = [customer(false), customer(true)];
const CAT = cat();

export const LOOKS = [
  { h: '#2b1d1a', s: '#f2caa0', c: '#e0577f', C: '#b83e64', b: '#f6ecd6', a: '#e8b53a' },
  { h: '#1c1c24', s: '#e8b98a', c: '#4a8bd6', C: '#3669ad', b: '#d9382c', a: '#f6ecd6', kasa: true },
  { h: '#7a3b22', s: '#c98d62', c: '#7fae4e', C: '#5f8a38', b: '#2a1a12', a: '#d9382c' },
  { h: '#d8d4cc', s: '#f2caa0', c: '#8a5fc7', C: '#6b45a3', b: '#e8b53a', a: '#e0577f' }
];

export const Alchemist = (p) => (
  <PixelArt
    rows={ALCHEMIST}
    palette={{ k: '#1f1410', h: '#2e2420', s: '#f2caa0', z: '#dea67e', e: '#1f1410', r: '#d9382c', p: '#f09a9a', w: '#f5f5ee', i: '#34508f', n: '#263d73', c: '#f6ecd6', o: '#e8b53a' }}
    title="The alchemist"
    {...p}
  />
);

export const Customer = ({ look = LOOKS[0], ...p }) => (
  <PixelArt
    rows={CUSTOMER[look.kasa ? 1 : 0]}
    palette={{ k: '#1f1410', e: '#1f1410', p: '#f09a9a', m: '#a23b4a', w: '#f6ecd6', t: '#7a5033', g: '#d9b45a', G: '#b88f3a', ...look }}
    title="Customer"
    {...p}
  />
);

export const ManekiNeko = (p) => (
  <PixelArt rows={CAT} palette={{ k: '#1f1410', w: '#fffdf5', p: '#f09a9a', e: '#1f1410', o: '#f0a040', r: '#d9382c', s: '#e8b53a' }} title="Lucky cat" {...p} />
);
