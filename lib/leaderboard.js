import { config } from '@/config';

// Lives in server memory (kept on globalThis so dev hot reloads don't wipe it).
const store = globalThis.__aaBoard ?? (globalThis.__aaBoard = []);
const compare = (a, b) => b.potions - a.potions || a.at - b.at;

export const getTop = (limit = config.leaderboard.maxEntries) => store.slice(0, limit);

export function addScore({ name, mode, potions }) {
  const clean = String(name ?? '').replace(/[^\p{L}\p{N} _-]/gu, '').trim().slice(0, config.maxNameLength);
  const count = Math.floor(Number(potions));
  if (!clean || !config.modes[mode]) return null;
  if (!Number.isFinite(count) || count < 0 || count > config.leaderboard.maxPotions) return null;
  const entry = { name: clean, mode, potions: count, at: Date.now() };
  store.push(entry);
  store.sort(compare);
  store.length = Math.min(store.length, config.leaderboard.storeLimit);
  return entry;
}
