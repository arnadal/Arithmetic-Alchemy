'use client';
import { useEffect, useState } from 'react';
import Link from 'next/link';
import { LIMITS, STEP, TOGGLES, validate } from '@/lib/settings';
import Panel, { LobbyBackground } from '@/components/Panel';
import './admin.css';

const TABS = ['Game', 'Classes', 'Twists', 'Music', 'Leaderboard', 'Rules'];
const TRACKS = JSON.parse(process.env.TRACKS);

function Row({ label, value, range: [lo, hi], step = 1, onChange }) {
  const move = (d) => onChange(Math.min(hi, Math.max(lo, Math.round((value + d * step) * 10) / 10)));
  return (
    <div className="a-row">
      <span>{label}</span>
      <button className="btn" onClick={() => move(-1)} disabled={value <= lo} aria-label={`Lower ${label}`}>◀</button>
      <b>{value}</b>
      <button className="btn" onClick={() => move(1)} disabled={value >= hi} aria-label={`Raise ${label}`}>▶</button>
    </div>
  );
}

export default function Admin() {
  const [cfg, setCfg] = useState(null);
  const [tab, setTab] = useState(TABS[0]);
  const [cls, setCls] = useState(1);
  const [msg, setMsg] = useState('');
  const [playing, setPlaying] = useState('');
  useEffect(() => {
    const show = (e) => setPlaying(e.detail);
    window.addEventListener('aa-track', show);
    return () => window.removeEventListener('aa-track', show);
  }, []);

  const request = async (method, body) => {
    try {
      const res = await fetch('/api/config', { method, cache: 'no-store', body: body && JSON.stringify(body) });
      const data = await res.json();
      if (data.config) setCfg(data.config);
      setMsg(data.errors?.join(' · ') ?? { POST: 'Saved for new games.', DELETE: 'Defaults restored.' }[method] ?? '');
    } catch { setMsg('Could not reach the server.'); }
  };
  useEffect(() => { request('GET'); }, []);
  const exportBoard = async () => {
    try {
      const { entries } = await (await fetch('/api/leaderboard', { cache: 'no-store' })).json();
      const url = URL.createObjectURL(new Blob([JSON.stringify({ entries }, null, 2)], { type: 'application/json' }));
      Object.assign(document.createElement('a'), { href: url, download: `leaderboard-${new Date().toISOString().slice(0, 10)}.json` }).click();
      URL.revokeObjectURL(url);
      setMsg(`Exported ${entries.length} scores.`);
    } catch { setMsg('Export failed.'); }
  };
  const importBoard = async ({ target }) => {
    const file = target.files[0];
    target.value = ''; // lets the same file be picked again
    if (!file) return;
    try {
      const res = await fetch('/api/leaderboard', { method: 'PUT', body: await file.text() });
      const data = await res.json();
      setMsg(data.error ?? `Imported ${data.imported} of ${data.total} scores.`);
    } catch { setMsg('Import failed.'); }
  };

  if (!cfg) return <main className="admin">{msg || 'Loading...'}</main>;

  const rows = (values, spec, save) => Object.entries(spec).map(([k, r]) => (
    <Row key={k} label={r[3]} value={values[k]} range={r} step={STEP[k]} onChange={(v) => save({ ...values, [k]: v })} />
  ));
  const set = (patch) => { setCfg({ ...cfg, ...patch }); setMsg(''); };
  const errors = validate(cfg).errors;

  return (
    <>
      <LobbyBackground />
      <main className="admin">
        <Panel title="SHOP SETTINGS" className="a-box">
        <nav>{TABS.map((t) => <button key={t} className={t === tab ? 'btn' : 'btn alt'} onClick={() => setTab(t)}>{t}</button>)}</nav>
        <section>
          {tab === 'Game' && <>
            <label className="a-text">Title<input className="field-box" value={cfg.title} maxLength={30} onChange={(e) => set({ title: e.target.value })} /></label>
            {Object.entries(TOGGLES).map(([k, label]) => (
              <div className="a-row" key={k}>
                <span>{label}</span>
                <button className={cfg[k] ? 'btn' : 'btn alt'} aria-pressed={cfg[k]} onClick={() => set({ [k]: !cfg[k] })}>{cfg[k] ? 'ON' : 'OFF'}</button>
              </div>
            ))}
            {rows(cfg, LIMITS.top, set)}
            {rows(cfg.game, LIMITS.game, (game) => set({ game }))}
          </>}
          {tab === 'Classes' && <>
            <Row label="Editing class" value={cls} range={[1, 12]} onChange={setCls} />
            <hr />
            {rows(cfg.classes[cls - 1], LIMITS.cls, (c) => set({ classes: cfg.classes.map((old, i) => (i === cls - 1 ? c : old)) }))}
          </>}
          {tab === 'Twists' && Object.entries(LIMITS.twists).map(([k, r]) => {
            const v = cfg.twists[k], save = (n) => set({ twists: { ...cfg.twists, [k]: n } });
            if (r[1] !== 1) return <Row key={k} label={r[3]} value={v} range={r} onChange={save} />;
            return <div className="a-row" key={k}><span>{r[3]}</span><button className={v ? 'btn' : 'btn alt'} aria-pressed={!!v} onClick={() => save(1 - v)}>{v ? 'ON' : 'OFF'}</button></div>;
          })}
          {tab === 'Music' && (() => {
            const list = cfg.playlist?.length ? cfg.playlist.filter((t) => TRACKS.includes(t)) : TRACKS;
            const save = (playlist) => set({ playlist });
            return [...list, ...TRACKS.filter((t) => !list.includes(t))].map((t) => {
              const i = list.indexOf(t), on = i >= 0;
              return (
                <div className="a-text" key={t}>
                  <span style={{ flex: 1 }}>{t}{t === playing && <b style={{ color: 'var(--gold2)' }}> ♪ NOW PLAYING</b>}</span>
                  <button className="btn alt" disabled={!on || !!errors} onClick={() => request('POST', { ...cfg, jump: { track: t, at: 0 } }).then(() => window.dispatchEvent(new Event('aa-reload')))} aria-label={`Play ${t} for everyone`}>▶</button>
                  <button className="btn alt" disabled={i < 1} onClick={() => save(list.map((x, j) => (j === i - 1 ? t : j === i ? list[i - 1] : x)))} aria-label={`Move ${t} up`}>▲</button>
                  <button className={on ? 'btn' : 'btn alt'} disabled={on && list.length < 2} onClick={() => save(on ? list.filter((x) => x !== t) : [...list, t])}>{on ? 'ON' : 'OFF'}</button>
                </div>
              );
            });
          })()}
          {tab === 'Leaderboard' && <>
            {rows(cfg.leaderboard, LIMITS.leaderboard, (leaderboard) => set({ leaderboard }))}
            <hr />
            <div className="a-text">
              <button className="btn" onClick={exportBoard}>EXPORT</button>
              <label className="btn">IMPORT<input type="file" accept=".json,application/json" onChange={importBoard} hidden /></label>
            </div>
          </>}
          {tab === 'Rules' && <>
            {cfg.rules.map((rule, i) => (
              <div className="a-text" key={i}>
                <input className="field-box" value={rule} maxLength={110} onChange={(e) => set({ rules: cfg.rules.map((r, j) => (j === i ? e.target.value : r)) })} />
                <button className="btn alt" onClick={() => set({ rules: cfg.rules.filter((_, j) => j !== i) })} disabled={cfg.rules.length < 2} aria-label="Remove rule">✕</button>
              </div>
            ))}
            {cfg.rules.length < 8 && <button className="btn" onClick={() => set({ rules: [...cfg.rules, ''] })}>ADD RULE</button>}
          </>}
        </section>
        <p role="status">{errors?.join(' · ') ?? msg}</p>
        <footer><Link href="/" className="btn alt">EXIT</Link><button className="btn alt" onClick={() => request('DELETE')}>DEFAULTS</button><button className="btn" disabled={!!errors} onClick={() => request('POST', cfg)}>SAVE</button></footer>
        </Panel>
      </main>
    </>
  );
}
