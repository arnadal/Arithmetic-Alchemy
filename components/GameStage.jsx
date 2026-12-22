'use client';
import { useEffect, useRef, useState } from 'react';
import { useRouter } from 'next/navigation';
import { hueFor, numbersFor } from '@/lib/game';
import { postScore } from '@/lib/player';
import { useGame } from '@/lib/engine';
import { anim } from '@/lib/animations';
import { WorkshopMap } from './svg/Scenery';
import { Bottle, Coin, Heart, Sparkle } from './svg/Items';
import { Customer, LOOKS } from './svg/Characters';

const FONT = "'Press Start 2P', monospace";
const FB_COLOR = { ok: '#9be36a', bonus: '#ffd23f', bad: '#ff6b5e', dup: '#cfc3a8' };
const timerColor = (r) => (r > 0.5 ? '#7fd44a' : r > 0.25 ? '#f2c14a' : '#e8503c');

// The big sign above the counter: shows the multiplication the player has to complete.
function Plaque({ customer, picks, fb }) {
  const text = `${picks[0] ?? '?'} x ${picks[1] ?? '?'} = ${customer.target}`;
  return (
    <g key={fb?.kind === 'bad' ? fb.id : 'p'} className={fb?.kind === 'bad' ? anim.jolt : ''}>
      <rect x="150" y="148" width="222" height="56" fill="#24150b" opacity=".86" /><rect x="152" y="150" width="218" height="52" fill="none" stroke="#e3a936" strokeWidth="2" />
      <text x="162" y="163" fontSize="7" fill="#cfb48a" fontFamily={FONT}>WAYS {customer.found.length}/{customer.total}</text>
      <text x="261" y="184" textAnchor="middle" fontSize={Math.min(18, 200 / text.length)} fill="#f6e7c8" fontFamily={FONT}>{text}</text>
      <text x="261" y="197" textAnchor="middle" fontSize="7.5" fill={FB_COLOR[fb?.kind] ?? '#cfb48a'} fontFamily={FONT}>{fb?.text ?? 'PICK TWO BOTTLES'}</text>
    </g>
  );
}

function Waiting({ customer, index }) {
  const ratio = Math.max(0, customer.left / customer.max);
  return (
    <g style={{ transform: `translate(${224 + index * 54}px, 0px)`, transition: 'transform .35s steps(5)' }}>
      <g className={anim.popIn}>
        <ellipse cx="26" cy="302" rx="22" ry="4" fill="#000" opacity=".3" />
        <g className={index === 0 ? anim.idle : ''} opacity={index === 0 ? 1 : 0.9}><Customer look={LOOKS[customer.look]} y={216} scale={2} /></g>
        <rect x="5" y="204" width="42" height="7" fill="#24150b" /><rect x="6" y="205" width={40 * ratio} height="5" fill={customer.hold > 0 ? '#6fc3ff' : timerColor(ratio)} />
        {customer.found.length > 0 && <Sparkle x={38} y={186} scale={2} className={anim.twinkle} />}
      </g>
    </g>
  );
}

const GOLDS = ['#f3c75e', '#e3a936', '#a86f1e', '#7e5026', '#f6e7c8'];
const BITS = Array.from({ length: 110 }, (_, i) => ({ left: `${(i * 37) % 100}%`, background: GOLDS[i % GOLDS.length], animationDelay: `${(i % 22) * 0.09}s`, animationDuration: `${2.2 + (i % 7) * 0.25}s`, '--sway': `${((i * 29) % 160) - 80}px` }));

const Celebration = () => (
  <div className="party" role="status">
    {BITS.map((style, i) => <i key={i} style={style} />)}
    <h2 className={`party-title ${anim.popIn}`}>SCHOOL TOPPER!!</h2>
  </div>
);

export default function GameStage({ name, cls, cfg, onRestart }) {
  const router = useRouter();
  const [s, dispatch] = useGame(cls, cfg);
  const m = s.rules;
  const numbers = numbersFor(m);
  const [saved, setSaved] = useState('');
  const [record, setRecord] = useState(false);
  const front = s.queue[0];

  const latest = useRef(s);
  useEffect(() => { latest.current = s; });

  // Saves unfinished games left through the browser (Back, refresh or closing the tab).
  useEffect(() => {
    const leave = () => {
      const { over, sold } = latest.current;
      if (!over && sold) postScore({ name, cls, potions: sold }).catch(() => {});
    };
    window.addEventListener('pagehide', leave);
    return () => { window.removeEventListener('pagehide', leave); leave(); };
  }, [name, cls]);

  useEffect(() => {
    if (!record) return;
    new Audio('/confetti.mp3').play().catch(() => {});
    const id = setTimeout(() => setRecord(false), 5000);
    return () => clearTimeout(id);
  }, [record]);

  useEffect(() => {
    if (!s.over || s.sold === 0) return;
    postScore({ name, cls, potions: s.sold })
      .then(async (r) => {
        if (!r.ok) return setSaved('Could not save your score.');
        setSaved('Score saved to the leaderboard!');
        if ((await r.json()).record) setRecord(true);
      })
      .catch(() => setSaved('Could not save your score.'));
  }, [s.over, s.sold, name, cls]);

  return (
    <div className="game">
      <WorkshopMap slice>
        {s.queue.map((c, i) => <Waiting key={c.id} customer={c} index={i} />)}
        <Plaque customer={front} picks={s.picks} fb={s.fb} />
      </WorkshopMap>

      <div className="hud">
        <button className="chip btn-chip" onClick={() => dispatch({ type: 'end' })}>RETURN</button>
        <span className="chip">{name}<span className="badge">Class {cls}</span></span>
        <span className="chip right"><Coin scale={2} /><b>{s.gold}</b></span>
        <span className="chip"><Bottle hue={130} scale={1} /><b>{s.sold}</b></span>
        <span key={s.hearts} className={`chip ${s.hearts < m.lives ? anim.shake : ''}`}>{Array.from({ length: m.lives }, (_, i) => <span key={i} className={i < s.hearts ? '' : 'lost'}><Heart scale={2} /></span>)}</span>
        {s.streak > 1 && <span className="chip">STREAK <b>x{s.streak}</b></span>}
      </div>

      {s.picks.length > 0 && <button className="chip btn-chip side left" onClick={() => dispatch({ type: 'clear' })}>CLEAR</button>}
      {front.found.length > 0 && <button className="chip btn-chip side right" onClick={() => dispatch({ type: 'next' })}>NEXT CUSTOMER</button>}

      <div className="tray" style={{ '--n': numbers.length }}>
        {numbers.map((n) => (
          <button key={n} className={`bottle ${s.picks.includes(n) ? 'sel' : ''}`} disabled={s.over} onClick={() => dispatch({ type: 'pick', n })} aria-label={`Bottle ${n}`}>
            <Bottle hue={hueFor(n)} /><span>{n}</span>
          </button>
        ))}
      </div>

      {record && <Celebration />}

      {s.over && (
        <div className="over">
          <div className="panel">
            <h2 className="panel-title">SHOP CLOSED</h2>
            <p>Potions sold: <b>{s.sold}</b></p><p>Gold earned: <b>{s.gold}</b></p><p>Best streak: <b>{s.best}</b></p>
            <p className="hint">{saved}</p>
            <div className="btns"><button className="btn" onClick={onRestart}>PLAY AGAIN</button><button className="btn alt" onClick={() => router.push('/')}>RETURN</button></div>
          </div>
        </div>
      )}
    </div>
  );
}
