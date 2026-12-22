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

export const loadProfile = () => {
  if (typeof window === 'undefined') return {};
  try { return JSON.parse(localStorage.getItem(KEY)) ?? {}; } catch { return {}; }
};

export const saveProfile = (profile) => {
  try { localStorage.setItem(KEY, JSON.stringify(profile)); } catch {}
};
