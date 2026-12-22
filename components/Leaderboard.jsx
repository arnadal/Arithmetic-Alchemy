'use client';
import { useEffect, useState } from 'react';
import { config as defaults } from '@/config';
import { anim, delay } from '@/lib/animations';
import Panel from './Panel';
import { Bottle } from './svg/Items';

export default function Leaderboard({ config = defaults }) {
  const [entries, setEntries] = useState(null);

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

  return (
    <Panel title="POTIONS SOLD">
      {entries === null && <p className="hint">Loading...</p>}
      {entries?.length === 0 && <p className="hint">No potions sold yet. Be the first alchemist on the board!</p>}
      <ol className="board">
        {entries?.map((e, i) => (
          <li key={`${e.name}-${e.at}`} className={`row rank-${i + 1} ${anim.popIn}`} style={delay(Math.min(i, 10), 0.05)}>
            <span className="head rank">{i + 1}</span>
            <span className="who">{e.name}<small>Class {e.cls}</small></span>
            <span className="score"><Bottle hue={130} scale={1} />{e.potions}</span>
          </li>
        ))}
      </ol>
    </Panel>
  );
}
