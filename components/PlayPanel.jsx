'use client';
import { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import { config } from '@/config';
import { loadProfile, saveProfile } from '@/lib/player';
import { anim } from '@/lib/animations';
import Panel from './Panel';
import Dropdown from './Dropdown';

const OPTIONS = Object.entries(config.modes).map(([value, m]) => ({ value, label: m.label, hint: m.grades }));

export default function PlayPanel() {
  const router = useRouter();
  const [name, setName] = useState('');
  const [mode, setMode] = useState(config.defaultMode);
  const [shake, setShake] = useState(false);
  const m = config.modes[mode];

  useEffect(() => {
    const saved = loadProfile();
    if (saved.name) setName(saved.name);
    if (config.modes[saved.mode]) setMode(saved.mode);
  }, []);

  const play = (e) => {
    e.preventDefault();
    const clean = name.trim();
    if (!clean) return setShake(true);
    saveProfile({ name: clean, mode });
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
          <label htmlFor="mode" className="lbl">MODE</label>
          <Dropdown id="mode" value={mode} options={OPTIONS} onChange={setMode} />
          <p className="hint">{m.blurb}</p>
          <p className="hint">Tables {m.min}-{m.max} · {m.patience}s per customer · {m.lives} hearts</p>
        </div>
        <button type="submit" className="btn">PLAY</button>
      </form>
    </Panel>
  );
}
