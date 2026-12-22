import { getConfig } from '@/lib/settings';

// Lives in server memory (kept on globalThis so dev hot reloads don't wipe it).
const store = globalThis.__aaBoard ?? (globalThis.__aaBoard = []);
const compare = (a, b) => b.potions - a.potions || a.at - b.at;
const same = (a, b) => a.toLowerCase() === b.toLowerCase();

export const getTop = () => [...store];

// One row per name (ignoring case), holding that player's best score and the class it was set in.
export function addScore({ name, cls, potions, at }) {
  const { maxNameLength, leaderboard } = getConfig();
  const clean = String(name ?? '').replace(/[^\p{L}\p{N} _-]/gu, '').trim().slice(0, maxNameLength);
  const count = Math.floor(Number(potions));
  if (!clean || !Number.isInteger(cls) || cls < 1 || cls > 12) return null;
  if (!Number.isFinite(count) || count < 0 || count > leaderboard.maxPotions) return null;
  const i = store.findIndex((e) => same(e.name, clean));
  if (i >= 0 && store[i].potions >= count) return store[i];
  if (i >= 0) store.splice(i, 1);
  const entry = { name: clean, cls, potions: count, at: Number.isFinite(at) ? at : Date.now() };
  store.push(entry);
  store.sort(compare);
  return entry;
}

// Merges a backup into the board (best score per name wins). Returns how many rows were valid.
export const importScores = (list) => list.filter((e) => e && addScore(e)).length;
