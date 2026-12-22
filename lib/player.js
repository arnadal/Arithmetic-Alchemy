import { useEffect, useState } from 'react';
import defaults from '@/config/main.json';

const KEY = 'aa-profile';

// Live server settings; null until loaded. Cleared when the page is hidden so it reloads fresh.
export function useConfig(run = 0) {
  const [cfg, setCfg] = useState(null);
  useEffect(() => {
    let live = true;
    fetch('/api/config', { cache: 'no-store' }).then((r) => r.json()).then((d) => live && setCfg(d.config)).catch(() => live && setCfg(defaults));
    return () => { live = false; setCfg(null); };
  }, [run]);
  return cfg;
}

// Loops a track while mounted. Browsers may block autoplay, so the first click or key press retries.
export function useMusic(src, on) {
  useEffect(() => {
    if (!on) return;
    const audio = new Audio(src);
    audio.loop = true;
    audio.volume = 0.4;
    const start = () => audio.play().catch(() => {});
    const events = ['pointerdown', 'keydown'];
    start();
    events.forEach((e) => window.addEventListener(e, start));
    return () => {
      events.forEach((e) => window.removeEventListener(e, start));
      audio.pause();
    };
  }, [src, on]);
}

// keepalive lets the request finish even if the page is closing.
export const postScore = (score) => fetch('/api/leaderboard', { method: 'POST', keepalive: true, headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(score) });

export const loadProfile = () => {
  if (typeof window === 'undefined') return {};
  try { return JSON.parse(localStorage.getItem(KEY)) ?? {}; } catch { return {}; }
};

export const saveProfile = (profile) => {
  try { localStorage.setItem(KEY, JSON.stringify(profile)); } catch {}
};
