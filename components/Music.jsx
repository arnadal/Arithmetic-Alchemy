'use client';
import { useEffect, useRef } from 'react';
import { usePathname } from 'next/navigation';

const TRACKS = JSON.parse(process.env.TRACKS);
const url = (t) => `/ambient/${encodeURIComponent(t)}.mp3`;
const lengths = {};
const measure = (t) => (lengths[t] ??= new Promise((done) => {
  const a = new Audio();
  a.preload = 'metadata';
  a.onloadedmetadata = () => done(a.duration);
  a.onerror = () => done(0);
  a.src = url(t);
}));

// Lives in the root layout, so page changes never restart it. The server clock picks the song and position.
export default function Music() {
  const path = usePathname();
  const page = useRef(path);
  useEffect(() => { page.current = path; }, [path]);

  useEffect(() => {
    const audio = new Audio();
    let cfg, list = [], secs = [], offset = 0, live = true, current;
    const sync = () => {
      const total = secs.reduce((a, b) => a + b, 0);
      if (!total) return audio.pause();
      // A jump from /admin restarts the shared clock at the chosen song.
      const j = list.indexOf(cfg.jump?.track);
      const since = (Date.now() + offset - (j < 0 ? 0 : cfg.jump.at)) / 1000 + secs.slice(0, Math.max(j, 0)).reduce((a, b) => a + b, 0);
      let t = ((since % total) + total) % total, i = 0;
      while (t >= secs[i]) t -= secs[i++];
      window.dispatchEvent(new CustomEvent('aa-track', { detail: list[i] }));
      const on = page.current === '/game' ? cfg.gameMusic : page.current === '/' && cfg.lobbyMusic;
      if (!on) return audio.pause();
      if (current !== list[i]) {
        current = list[i];
        audio.src = url(current);
        audio.currentTime = t;
      } else if (!audio.seeking && Math.abs(audio.currentTime - t) > 1.5) audio.currentTime = t;
      if (audio.paused) audio.play().catch(() => {});
    };
    const load = async () => {
      try {
        const sent = Date.now();
        const d = await (await fetch('/api/config', { cache: 'no-store' })).json();
        offset = d.now - (sent + Date.now()) / 2;
        const chosen = d.config.playlist?.filter((t) => TRACKS.includes(t));
        const next = chosen?.length ? chosen : TRACKS;
        const found = await Promise.all(next.map(measure));
        if (!live) return;
        cfg = d.config; list = next; secs = found;
        sync();
      } catch {}
    };
    load();
    const ids = [setInterval(load, 3000), setInterval(sync, 1000)];
    window.addEventListener('aa-reload', load);
    const events = ['pointerdown', 'keydown'];
    events.forEach((e) => window.addEventListener(e, sync));
    return () => {
      live = false;
      ids.forEach(clearInterval);
      events.forEach((e) => window.removeEventListener(e, sync));
      window.removeEventListener('aa-reload', load);
      audio.pause();
    };
  }, []);

  return null;
}
