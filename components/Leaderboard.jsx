'use client';
import { useEffect, useState } from 'react';
import { config as defaults } from '@/config';
import { anim, delay } from '@/lib/animations';
import Panel from './Panel';
import { Coin } from './svg/Items';

export default function Leaderboard({ config = defaults }) {
  const [entries, setEntries] = useState(null);
  const [byClass, setByClass] = useState(false);

  useEffect(() => {
    const load = async () => {
      try {
        const res = await fetch('/api/leaderboard', { cache: 'no-store' });
        setEntries((await res.json()).entries);
      } catch {}
    };
    load();
    const id = setInterval(load, config.leaderboard.refreshMs);
    return () => clearInterval(id);
  }, [config.leaderboard.refreshMs]);

  const totals = {};
  entries?.forEach((e) => {
    const t = (totals[e.cls] ??= { name: `Class ${e.cls}`, gold: 0, players: 0 });
    t.gold += e.gold;
    t.players++;
  });
  const rows = byClass ? Object.values(totals).sort((a, b) => b.gold - a.gold) : entries;
  const tab = (label, v) => <button type="button" className={byClass === v ? 'btn' : 'btn alt'} style={{ margin: 0, padding: 8, fontSize: 11 }} onClick={() => setByClass(v)}>{label}</button>;

  return (
    <Panel title="GOLD EARNED">
      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 12, padding: '4px 4px 16px' }}>{tab('INDIVIDUAL', false)}{tab('CLASS', true)}</div>
      {entries === null && <p className="hint">Loading...</p>}
      {entries?.length === 0 && <p className="hint">No gold earned yet. Be the first alchemist on the board!</p>}
      <ol className="board">
        {rows?.map((e, i) => (
          <li key={e.name} className={`row rank-${i + 1} ${anim.popIn}`} style={delay(Math.min(i, 10), 0.05)}>
            <span className="head rank">{i + 1}</span>
            <span className="who">{e.name}<small>{byClass ? `Players: ${e.players}` : `Class ${e.cls}`}</small></span>
            <span className="score"><Coin scale={1} />{e.gold}</span>
          </li>
        ))}
      </ol>
    </Panel>
  );
}
