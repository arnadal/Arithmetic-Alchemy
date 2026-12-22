'use client';
import { useEffect, useState } from 'react';
import Link from 'next/link';
import { LIMITS, STEP, validate } from '@/lib/settings';
import './admin.css';

const TABS = ['Game', 'Classes', 'Leaderboard', 'Rules'];

function Row({ label, value, range: [lo, hi], step = 1, onChange }) {
  const move = (d) => onChange(Math.min(hi, Math.max(lo, Math.round((value + d * step) * 10) / 10)));
  return (
    <div className="a-row">
      <span>{label}</span>
      <button onClick={() => move(-1)} disabled={value <= lo} aria-label={`Lower ${label}`}>◀</button>
      <b>{value}</b>
      <button onClick={() => move(1)} disabled={value >= hi} aria-label={`Raise ${label}`}>▶</button>
    </div>
  );
}

export default function Admin() {
  const [cfg, setCfg] = useState(null);
  const [tab, setTab] = useState(TABS[0]);
  const [cls, setCls] = useState(1);
  const [msg, setMsg] = useState('');

  const request = async (method, body) => {
    try {
      const res = await fetch('/api/config', { method, cache: 'no-store', body: body && JSON.stringify(body) });
      const data = await res.json();
      if (data.config) setCfg(data.config);
      setMsg(data.errors?.join(' · ') ?? { POST: 'Saved for new games.', DELETE: 'Defaults restored.' }[method] ?? '');
    } catch { setMsg('Could not reach the server.'); }
  };
  useEffect(() => { request('GET'); }, []);
  if (!cfg) return <main className="admin">{msg || 'Loading...'}</main>;

  const rows = (values, spec, save) => Object.entries(spec).map(([k, r]) => (
    <Row key={k} label={r[3]} value={values[k]} range={r} step={STEP[k]} onChange={(v) => save({ ...values, [k]: v })} />
  ));
  const set = (patch) => { setCfg({ ...cfg, ...patch }); setMsg(''); };
  const errors = validate(cfg).errors;

  return (
    <main className="admin">
      <div className="a-box">
        <header><h1>SHOP SETTINGS</h1><Link href="/">EXIT</Link></header>
        <nav>{TABS.map((t) => <button key={t} className={t === tab ? 'on' : ''} onClick={() => setTab(t)}>{t}</button>)}</nav>
        <section>
          {tab === 'Game' && <>
            <label className="a-text">Title<input value={cfg.title} maxLength={30} onChange={(e) => set({ title: e.target.value })} /></label>
            {rows(cfg, LIMITS.top, set)}
            {rows(cfg.game, LIMITS.game, (game) => set({ game }))}
          </>}
          {tab === 'Classes' && <>
            <Row label="Editing class" value={cls} range={[1, 12]} onChange={setCls} />
            <hr />
            {rows(cfg.classes[cls - 1], LIMITS.cls, (c) => set({ classes: cfg.classes.map((old, i) => (i === cls - 1 ? c : old)) }))}
          </>}
          {tab === 'Leaderboard' && rows(cfg.leaderboard, LIMITS.leaderboard, (leaderboard) => set({ leaderboard }))}
          {tab === 'Rules' && <>
            {cfg.rules.map((rule, i) => (
              <div className="a-text" key={i}>
                <input value={rule} maxLength={110} onChange={(e) => set({ rules: cfg.rules.map((r, j) => (j === i ? e.target.value : r)) })} />
                <button onClick={() => set({ rules: cfg.rules.filter((_, j) => j !== i) })} disabled={cfg.rules.length < 2} aria-label="Remove rule">✕</button>
              </div>
            ))}
            {cfg.rules.length < 8 && <button onClick={() => set({ rules: [...cfg.rules, ''] })}>ADD RULE</button>}
          </>}
        </section>
        <p role="status">{errors?.join(' · ') ?? msg}</p>
        <footer><button onClick={() => request('DELETE')}>DEFAULTS</button><button className="on" disabled={!!errors} onClick={() => request('POST', cfg)}>SAVE</button></footer>
      </div>
    </main>
  );
}
