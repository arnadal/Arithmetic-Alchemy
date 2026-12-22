'use client';
import { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import { config as defaults } from '@/config';
import { loadProfile, saveProfile } from '@/lib/player';
import { anim } from '@/lib/animations';
import Panel from './Panel';
import Dropdown from './Dropdown';

export default function PlayPanel({ config = defaults }) {
  const router = useRouter();
  const [name, setName] = useState('');
  const [chosen, setCls] = useState(null);
  const [shake, setShake] = useState(false);
  const cls = chosen ?? config.defaultClass;
  const m = config.classes[cls - 1];
  const options = config.classes.map((c, i) => ({ value: i + 1, label: `Class ${i + 1}`, hint: `${c.min}-${c.max}` }));

  useEffect(() => {
    const saved = loadProfile();
    if (saved.name) setName(saved.name);
    if (saved.cls >= 1 && saved.cls <= 12) setCls(saved.cls);
  }, []);

  const play = (e) => {
    e.preventDefault();
    const clean = name.trim();
    if (!clean) return setShake(true);
    saveProfile({ name: clean.slice(0, config.maxNameLength), cls });
    router.push('/game');
  };

  return (
    <Panel title="START A SHIFT">
      <form onSubmit={play} className="form">
        <div className="field">
          <label htmlFor="name" className="lbl">YOUR NAME</label>
          <input
            id="name" className={`field-box ${shake ? anim.shake : ''}`} value={name} maxLength={config.maxNameLength}
            autoComplete="off" placeholder="Type here..." onAnimationEnd={() => setShake(false)} onChange={(e) => setName(e.target.value)}
          />
        </div>
        <div className="field">
          <label htmlFor="cls" className="lbl">CLASS</label>
          <Dropdown id="cls" value={cls} options={options} onChange={setCls} />
        </div>
        <ul className="hint facts">
          <li>Multiplication tables {m.min} to {m.max}</li>
          <li>{m.patience} seconds per customer</li>
          <li>{m.lives} hearts, {m.gold} gold per potion</li>
        </ul>
        <button type="submit" className="btn">PLAY</button>
      </form>
    </Panel>
  );
}
