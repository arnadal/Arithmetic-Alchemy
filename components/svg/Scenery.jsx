import { memo } from 'react';
import PixelArt from './Pixel';
import { Grid } from './draw';
import { Alchemist, ManekiNeko } from './Characters';
import { Fire, Lantern, MiniBottle } from './Items';
import { anim, delay } from '@/lib/animations';
import { hueFor } from '@/lib/game';

const JP = "'Yu Gothic','Hiragino Sans','Noto Sans JP','Meiryo',sans-serif";
const PETALS = Array.from({ length: 12 }, (_, i) => ({ x: 178 + ((i * 53) % 288), d: 7 + (i % 4) * 1.5, t: -((i * 1.3) % 9), sway: (i % 2 ? 1 : -1) * (14 + ((i * 5) % 26)) }));
const PINES = [176, 196, 248, 300, 338, 380, 430, 458];
const BARS = [243, 320, 397];

const kama = () => {
  const g = new Grid(36, 31);
  g.ellipse(18, 17, 16.5, 11, 'd').ellipse(16, 15, 13.5, 9, 'i').ellipse(12, 12, 6, 3.5, 'l');
  g.rect(5, 26, 4, 5, 'd').rect(27, 26, 4, 5, 'd').rect(0, 10, 3, 4, 'd').rect(33, 10, 3, 4, 'd');
  g.ellipse(18, 7, 15, 4, 'r').ellipse(18, 7, 13, 3, 'g').ellipse(16, 6.5, 8, 1.5, 'h');
  return g.outline().rows();
};
const KAMA = kama();

// Click a prop and it reacts. Toggles a class directly, so nothing re-renders.
const Poke = ({ fx = 'a-wiggle', children }) => (
  <g className="poke" onClick={(e) => e.currentTarget.classList.add(fx)} onAnimationEnd={(e) => e.currentTarget.classList.remove(fx)}>{children}</g>
);

const Stop = ({ o, c, a = 1 }) => <stop offset={o} stopColor={c} stopOpacity={a} />;

const Defs = () => (
  <defs>
    <linearGradient id="aa-sky" x1="0" y1="0" x2="0" y2="1"><Stop o="0" c="#2e2a66" /><Stop o=".3" c="#8a3f7a" /><Stop o=".58" c="#e8644e" /><Stop o=".82" c="#ffa24a" /><Stop o="1" c="#ffd27a" /></linearGradient>
    <radialGradient id="aa-sun"><Stop o="0" c="#fffbe0" /><Stop o=".4" c="#ffd070" a=".9" /><Stop o="1" c="#ffa040" a="0" /></radialGradient>
    <linearGradient id="aa-wall" x1="0" y1="0" x2="0" y2="1"><Stop o="0" c="#1b130e" /><Stop o="1" c="#35251a" /></linearGradient>
    <radialGradient id="aa-glow" cx="320" cy="110" r="330" gradientUnits="userSpaceOnUse"><Stop o="0" c="#ff9a4a" a=".6" /><Stop o=".45" c="#e0703a" a=".2" /><Stop o="1" c="#e0703a" a="0" /></radialGradient>
    <linearGradient id="aa-floor" x1="0" y1="0" x2="0" y2="1"><Stop o="0" c="#2c1b10" /><Stop o="1" c="#3f2917" /></linearGradient>
    <linearGradient id="aa-lit" x1="0" y1="0" x2="0" y2="1"><Stop o="0" c="#ffb45a" a=".55" /><Stop o="1" c="#ff9a40" a=".14" /></linearGradient>
    <linearGradient id="aa-beam" x1="0" y1="0" x2="0" y2="1"><Stop o="0" c="#2b1a10" /><Stop o="1" c="#140b06" /></linearGradient>
    <linearGradient id="aa-top" x1="0" y1="0" x2="0" y2="1"><Stop o="0" c="#d9964f" /><Stop o="1" c="#9a6330" /></linearGradient>
    <linearGradient id="aa-front" x1="0" y1="0" x2="0" y2="1"><Stop o="0" c="#6b4326" /><Stop o="1" c="#3a2314" /></linearGradient>
    <radialGradient id="aa-warm" cx="320" cy="250" r="280" gradientUnits="userSpaceOnUse"><Stop o="0" c="#ffb060" a=".16" /><Stop o="1" c="#ffb060" a="0" /></radialGradient>
    <radialGradient id="aa-vig" cx=".5" cy=".5" r=".75"><Stop o=".5" c="#08040c" a="0" /><Stop o="1" c="#08040c" a=".7" /></radialGradient>
    <clipPath id="aa-win"><rect x="166" y="40" width="308" height="96" /></clipPath>
  </defs>
);

// What you see through the window: a sunset over Mt. Fuji, a pagoda, pines, and cherry blossoms with falling petals.
const Outside = () => (
  <g clipPath="url(#aa-win)">
    <rect x="166" y="40" width="308" height="96" fill="url(#aa-sky)" />
    <circle cx="420" cy="118" r="72" fill="url(#aa-sun)" opacity=".85" /><circle cx="420" cy="120" r="13" fill="#fff0b0" />
    {[[200, 70, 44, '#ff8a70'], [410, 58, 52, '#e8648a'], [330, 92, 38, '#c8507a'], [250, 52, 30, '#ff9a80']].map(([x, y, r, c], i) => (
      <g key={i}><ellipse cx={x} cy={y} rx={r} ry="5" fill={c} opacity=".75" /><ellipse cx={x + 4} cy={y + 3} rx={r * 0.85} ry="2" fill="#ffc080" opacity=".6" /></g>
    ))}
    <path d="M166,130 C200,112 232,120 262,126 S330,118 360,124 S440,112 474,124 L474,136 L166,136Z" fill="#6a3a6e" opacity=".85" />
    <path d="M150,136 C205,118 240,86 258,64 Q268,58 278,64 C296,86 330,118 400,136 Z" fill="#4a3a72" />
    <path d="M278,64 C296,86 330,118 400,136 L300,136 C292,110 284,84 278,64Z" fill="#8a4a7e" opacity=".55" />
    <path d="M258,64 Q268,58 278,64 C283,70 288,77 293,84 L285,80 L279,88 L272,79 L266,87 L259,80 L252,85 C255,77 257,70 258,64Z" fill="#f6c9b8" />
    <path d="M278,64 C283,70 288,77 293,84 L285,80 L279,88 L276,70Z" fill="#ffdcb4" />
    <g fill="#2d2447"><rect x="216" y="104" width="8" height="16" /><polygon points="212,106 228,106 220,98" /><polygon points="213,112 227,112 220,105" /><polygon points="214,118 226,118 220,111" /><rect x="219" y="92" width="2" height="8" /></g>
    <path d="M166,136 L166,124 C200,118 226,128 260,126 S330,120 372,128 S440,122 474,126 L474,136 Z" fill="#241a3a" />
    <g fill="#1a1230">{PINES.map((x) => <polygon key={x} points={`${x},112 ${x - 6},130 ${x + 6},130`} />)}</g>
    <path d="M474,46 C448,54 428,50 404,66 S364,80 340,72 M430,56 C426,70 418,76 410,84 M390,70 C386,80 380,86 372,90" stroke="#1d120d" strokeWidth="4" strokeLinecap="round" fill="none" />
    {[[452, 52, 11], [432, 58, 12], [412, 66, 11], [392, 72, 10], [372, 76, 9], [352, 72, 8], [424, 84, 8], [404, 88, 7]].map(([x, y, r], i) => (
      <g key={i}><circle cx={x} cy={y} r={r} fill="#e88aa8" /><circle cx={x - 2} cy={y - 2} r={r * 0.7} fill="#f6a9c2" /><circle cx={x - 3} cy={y - 3} r={r * 0.35} fill="#ffd0c0" /></g>
    ))}
    {PETALS.map((p, i) => <ellipse key={i} cx={p.x} cy="42" rx="2.6" ry="1.6" fill="#f9b6cc" className={anim.fall} style={{ '--d': `${p.d}s`, '--t': `${p.t}s`, '--sway': `${p.sway}px` }} />)}
    <rect className="dusk" x="166" y="40" width="308" height="96" fill="#070a26" />
    <g className="fireworks">{[[210, 66, '#ffd23f'], [300, 58, '#ff6b9e'], [380, 74, '#7fe0ff']].map(([x, y, c], i) => <circle key={x} cx={x} cy={y} r="16" fill="none" stroke={c} strokeWidth="6" strokeDasharray="2 6" style={{ animationDelay: `${i * 0.4}s` }} />)}</g>
  </g>
);

const Window = () => (
  <g fill="#1d120b">
    <Outside />
    <rect x="156" y="30" width="328" height="10" /><rect x="156" y="30" width="10" height="118" /><rect x="474" y="30" width="10" height="118" /><rect x="156" y="136" width="328" height="12" />
    {BARS.map((x) => <rect key={x} x={x - 2} y="40" width="4" height="96" />)}<rect x="166" y="86" width="308" height="4" />
    <rect x="166" y="40" width="308" height="96" fill="none" stroke="#e08a40" strokeOpacity=".45" />
    <rect x="148" y="146" width="344" height="8" fill="#4a2f1c" /><rect x="148" y="146" width="344" height="2" fill="#f0a258" opacity=".7" />
  </g>
);

const Shelves = () => (
  <g>
    {[66, 108, 150].map((y) => <g key={y}><rect x="14" y={y} width="124" height="6" fill="#5a3a22" /><rect x="14" y={y + 6} width="124" height="3" fill="#120a05" opacity=".6" /><rect x="22" y={y + 6} width="4" height="12" fill="#3b2414" /><rect x="126" y={y + 6} width="4" height="12" fill="#3b2414" /></g>)}
    {[0, 1, 2, 3].map((c) => <MiniBottle key={c} hue={hueFor(c + 2)} x={20 + c * 28} y={38} scale={2} />)}
    {[0, 1].map((c) => <MiniBottle key={c} hue={hueFor(c + 8)} x={20 + c * 28} y={80} scale={2} />)}
    <rect x="80" y="88" width="20" height="20" rx="3" fill="#7a5a3a" /><rect x="82" y="84" width="16" height="6" fill="#3b2414" />
    <rect x="108" y="82" width="22" height="9" rx="4" fill="#c9b78a" /><rect x="108" y="92" width="22" height="9" rx="4" fill="#d8c79a" /><rect x="108" y="100" width="22" height="8" rx="4" fill="#b8a478" />
    {[['#6b3a3a', 22], ['#3a5a6b', 32], ['#6b5a3a', 42]].map(([c, x], i) => <rect key={i} x={x} y="126" width="9" height="24" fill={c} />)}
    <rect x="56" y="128" width="26" height="22" rx="3" fill="#5a6b3a" /><rect x="56" y="124" width="26" height="6" fill="#2d1a10" />
    <rect x="92" y="134" width="30" height="16" rx="6" fill="#8a6a4a" /><ellipse cx="107" cy="134" rx="15" ry="3" fill="#3a2414" />
  </g>
);

const Noren = () => (
  <g>
    <rect x="540" y="46" width="92" height="116" fill="#0b0705" /><rect x="536" y="48" width="100" height="5" fill="#4a2f1c" />
    {[546, 576, 606].map((x, i) => <path key={x} d={`M${x},53 L${x + 26},53 L${x + 26},150 L${x + 20},146 L${x + 13},152 L${x + 6},146 L${x},150 Z`} fill={i === 1 ? '#24356b' : '#1d2a58'} />)}
    <text x="602" y="98" textAnchor="middle" fontSize="26" fontWeight="700" fill="#e8dcc0" opacity=".85" fontFamily={JP}>薬</text>
  </g>
);

const Scroll = () => (
  <g>
    <rect x="498" y="78" width="30" height="3" fill="#4a2f1c" /><rect x="500" y="81" width="26" height="62" fill="#8a7a58" /><rect x="498" y="143" width="30" height="4" fill="#4a2f1c" />
    <circle cx="513" cy="106" r="8" fill="none" stroke="#1d120d" strokeWidth="3" strokeDasharray="42 8" /><rect x="510" y="124" width="6" height="8" fill="#a8302a" />
  </g>
);

const Rafters = () => (
  <g>
    <rect width="640" height="26" fill="url(#aa-beam)" /><rect y="26" width="640" height="3" fill="#0c0603" opacity=".6" />
    {[40, 84, 108].map((x, i) => <g key={x}><line x1={x} y1="26" x2={x} y2={36 + i * 4} stroke="#6a4a2a" /><path d={`M${x - 5},${36 + i * 4} h10 l-2,20 h-6 z`} fill={['#6a7a3a', '#8a6a3a', '#5a7a4a'][i]} /></g>)}
    <rect x="0" y="0" width="12" height="236" fill="#150c07" /><rect x="628" y="0" width="12" height="236" fill="#150c07" />
  </g>
);

const Floor = () => (
  <g>
    <rect y="236" width="640" height="124" fill="url(#aa-floor)" />
    {Array.from({ length: 17 }, (_, i) => <line key={i} x1={i * 40} y1="236" x2={320 + (i * 40 - 320) * 1.7} y2="360" stroke="#150a05" strokeWidth=".9" opacity=".6" />)}
    {[250, 266, 285, 308, 336].map((y) => <line key={y} x1="0" y1={y} x2="640" y2={y} stroke="#150a05" strokeWidth=".9" opacity=".5" />)}
    <polygon points="196,236 444,236 600,360 40,360" fill="url(#aa-lit)" />
    {[[258, 180], [320, 320], [382, 460]].map(([b, f]) => <polygon key={b} points={`${b - 3},236 ${b + 3},236 ${f + 8},360 ${f - 8},360`} fill="#1a0c06" opacity=".3" />)}
    <polygon points="133,286 507,286 550,298 90,298" fill="#1a0c06" opacity=".22" />
    <polygon points="126,276 514,276 540,296 100,296" fill="#000" opacity=".3" />
  </g>
);

const Barrel = () => (
  <g>
    <ellipse cx="72" cy="284" rx="40" ry="6" fill="#000" opacity=".35" />
    <path d="M40,230 C32,246 32,268 40,282 L104,282 C112,268 112,246 104,230 Z" fill="#4a2f1c" />
    <ellipse cx="72" cy="230" rx="32" ry="8" fill="#2a180d" /><ellipse cx="72" cy="230" rx="28" ry="6" fill="#1a0f08" />
    {[[240, 5], [262, 6]].map(([y, w], i) => <path key={i} d={`M${37 - 0},${y} C${70},${y + 8} ${74},${y + 8} ${107},${y}`} stroke="#2a2a30" strokeWidth={w} fill="none" />)}
    <path d="M110,262 C108,250 130,248 134,262 L136,282 L108,282 Z" fill="#6e5a3a" /><path d="M118,252 l4,-6 l4,6" fill="#5a4a2e" />
  </g>
);

const Counter = () => (
  <g>
    <polygon points="126,226 514,226 522,238 118,238" fill="url(#aa-top)" /><polygon points="126,226 514,226 516,229 124,229" fill="#f6c27a" opacity=".6" />
    <rect x="118" y="238" width="404" height="40" fill="url(#aa-front)" /><rect x="118" y="238" width="404" height="3" fill="#e8b04a" /><rect x="118" y="274" width="404" height="4" fill="#1a0e07" />
    {[0, 1, 2, 3].map((i) => <g key={i}><rect x={130 + i * 98} y="246" width="86" height="24" fill="#2a180d" opacity=".7" /><circle cx={173 + i * 98} cy="258" r="7" fill="#c98a2a" /><circle cx={173 + i * 98} cy="258" r="3" fill="#2a180d" /></g>)}
  </g>
);

const Soroban = () => (
  <g>
    <rect x="134" y="208" width="66" height="24" rx="2" fill="#4a2f1c" /><rect x="137" y="211" width="60" height="18" fill="#2a180d" /><rect x="137" y="217" width="60" height="2" fill="#b8903a" />
    {Array.from({ length: 9 }, (_, r) => <g key={r}><line x1={143 + r * 6.5} y1="211" x2={143 + r * 6.5} y2="229" stroke="#b8903a" strokeWidth=".6" /><ellipse cx={143 + r * 6.5} cy="214" rx="2.6" ry="1.8" fill="#e0b050" />{[0, 1, 2].map((k) => <ellipse key={k} cx={143 + r * 6.5} cy={222 + k * 2.2} rx="2.6" ry="1.8" fill="#c9983a" />)}</g>)}
  </g>
);

const Hearth = () => (
  <g>
    <ellipse cx="584" cy="298" rx="52" ry="7" fill="#000" opacity=".35" />
    <rect x="536" y="278" width="96" height="20" fill="#4a4650" /><polygon points="536,278 632,278 626,268 542,268" fill="#78737e" />
    {[560, 584, 608].map((x) => <line key={x} x1={x} y1="278" x2={x} y2="298" stroke="#2a2830" strokeWidth="1.5" />)}<line x1="536" y1="288" x2="632" y2="288" stroke="#2a2830" strokeWidth="1.5" />
    <ellipse cx="584" cy="268" rx="52" ry="16" fill="#ff8a30" className={anim.glow} opacity=".2" />
    <PixelArt rows={KAMA} palette={{ k: '#1f1410', d: '#2d2a3a', i: '#4a4660', l: '#6e6a88', r: '#3a3650', g: '#78e05c', h: '#c8ff9a' }} x={546} y={210} scale={2} title="Bubbling cauldron" />
    <g className="fires">{[560, 574, 590].map((x, i) => <Fire key={x} x={x} y={i === 1 ? 244 : 250} scale={2} />)}</g>
    {[564, 580, 596].map((x, i) => <rect key={x} x={x} y="206" width="3" height="3" fill="#c8ff9a" className={anim.bubble} style={delay(i, 0.8)} />)}
  </g>
);

// Memoised so the game's timer ticks don't redraw the whole room.
const Backdrop = memo(function Backdrop() {
  return (
    <>
      <Defs />
      <rect width="640" height="236" fill="url(#aa-wall)" />
      <rect y="198" width="640" height="38" fill="#241509" />
      {Array.from({ length: 46 }, (_, i) => <rect key={i} x={i * 14} y="204" width="1" height="32" fill="#120a05" opacity=".7" />)}
      <rect y="196" width="640" height="6" fill="#3b2616" />
      <rect width="640" height="236" fill="url(#aa-glow)" />
      <Window /><Rafters /><Poke><Shelves /></Poke><Poke fx="a-swing"><Noren /></Poke><Poke fx="a-swing"><Scroll /></Poke>
      <Poke fx="a-swing"><Lantern x={122} y={24} scale={2} /></Poke><Poke fx="a-swing"><Lantern x={494} y={24} scale={2} /></Poke>
      <g pointerEvents="none">
      <text x="138" y="56" textAnchor="middle" fontSize="15" fontWeight="700" fill="#f7e8c8" opacity=".8" fontFamily={JP}>薬</text>
      <text x="510" y="56" textAnchor="middle" fontSize="15" fontWeight="700" fill="#f7e8c8" opacity=".8" fontFamily={JP}>薬</text>
      </g>
      <Floor /><Poke fx="a-squash"><Barrel /></Poke><Poke fx="a-squash"><Hearth /></Poke>
      <Poke fx="a-hop"><g className={anim.idle}><Alchemist x={396} y={126} scale={2} /></g></Poke>
      <Counter /><Poke><Soroban /></Poke>
      <Poke fx="a-hop"><g className="neko"><g className={anim.idle} style={delay(1, 0.5)}><ManekiNeko x={472} y={192} scale={2} /></g></g></Poke>
    </>
  );
});

// The potioneer's workshop at sunset. Window light is the only light: it pours across the front of the room.
export function WorkshopMap({ children, className, slice = false }) {
  return (
    <svg viewBox="0 0 640 360" preserveAspectRatio={slice ? 'xMidYMid slice' : 'xMidYMid meet'} className={className} role="img" aria-label="The alchemist's workshop at sunset">
      <Backdrop />
      {children}
      <g pointerEvents="none"><rect width="640" height="360" fill="url(#aa-warm)" /><rect width="640" height="360" fill="url(#aa-vig)" /></g>
    </svg>
  );
}
