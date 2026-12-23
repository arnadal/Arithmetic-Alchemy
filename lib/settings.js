import defaults from '@/config/main.json';

// [min, max, whole number?, label]. Shared by the server (validation) and the admin UI (steppers).
export const LIMITS = {
  game: {
    startingGold: [0, 1000, true, 'Starting gold'], bonusPerExtraWay: [0, 100, true, 'Extra-way bonus'], perfectBonus: [0, 500, true, 'All-ways bonus'],
    streakStep: [0, 3, false, 'Streak step'], queueSize: [1, 5, true, 'Customers in line'], looks: [1, 4, true, 'Customer looks'],
    tickMs: [50, 250, true, 'Timer tick (ms)'], feedbackSeconds: [0.5, 5, false, 'Message time (s)'], graceSeconds: [0, 10, false, 'Max timer delay (s)']
  },
  twists: {
    combo: [0, 1, true, 'Combo Fire'], comboGold: [0, 50, true, 'Extra gold per combo step'], lucky: [0, 1, true, 'Lucky Cat Time'],
    luckyAfter: [2, 20, true, 'Right answers to wake the cat'], luckySeconds: [3, 60, true, 'Lucky time (s)'], luckyMultiplier: [2, 5, true, 'Lucky gold multiplier']
    , yokai: [0, 1, true, 'Yokai Hunt'], night: [0, 1, true, 'Nightfall and fireworks'], nightSeconds: [20, 300, true, 'Seconds until fireworks']
  },
  leaderboard: {
    maxPotions: [10, 100000, true, 'Highest valid score'], refreshMs: [2000, 60000, true, 'Refresh (ms)']
  },
  cls: { min: [1, 20, true, 'Smallest multiplication table'], max: [1, 20, true, 'Largest multiplication table'], patience: [5, 120, true, 'Patience (s)'], lives: [1, 6, true, 'Hearts'], gold: [1, 500, true, 'Gold per potion'] },
  top: { maxNameLength: [3, 20, true, 'Longest name'], defaultClass: [1, 12, true, 'Default class'] }
};
export const TOGGLES = { lobbyMusic: 'Homepage music', gameMusic: 'In-game music' };
export const STEP = { startingGold: 10, tickMs: 10, maxPotions: 100, refreshMs: 1000, storeLimit: 10, streakStep: 0.1, feedbackSeconds: 0.1, graceSeconds: 0.5 };

const isText = (v, n) => typeof v === 'string' && v.trim().length > 0 && v.length <= n;

// Builds a clean config from known keys only, or lists what is wrong.
export function validate(input) {
  const errors = [];
  const pick = (src, spec, where) => Object.fromEntries(Object.entries(spec).map(([k, [lo, hi, int, label]]) => {
    const v = src?.[k];
    if (typeof v !== 'number' || !(v >= lo && v <= hi) || (int && !Number.isInteger(v))) errors.push(`${where}${label}: ${lo} to ${hi}`);
    return [k, v];
  }));
  const title = input?.title, rules = input?.rules;
  if (!isText(title, 30)) errors.push('Title: 1 to 30 characters');
  if (!Array.isArray(rules) || rules.length < 1 || rules.length > 8 || !rules.every((r) => isText(r, 110))) errors.push('Rules: 1 to 8 lines, 1 to 110 characters each');
  const classes = Array.from({ length: 12 }, (_, i) => {
    const c = pick(input?.classes?.[i], LIMITS.cls, `Class ${i + 1} - `);
    if (c.max < c.min) errors.push(`Class ${i + 1}: largest multiplication table is below the smallest`);
    if (c.max - c.min > 18) errors.push(`Class ${i + 1}: at most 19 bottles`);
    return c;
  });
  const toggles = Object.fromEntries(Object.entries(TOGGLES).map(([k, label]) => {
    if (typeof input?.[k] !== 'boolean') errors.push(`${label}: on or off`);
    return [k, input?.[k]];
  }));
  const config = { title, rules, classes, ...toggles, ...pick(input, LIMITS.top, ''), game: pick(input?.game, LIMITS.game, ''), leaderboard: pick(input?.leaderboard, LIMITS.leaderboard, '') };
  config.twists = pick(input?.twists, LIMITS.twists, '');
  config.playlist = Array.isArray(input?.playlist) ? input.playlist.filter((t) => isText(t, 100)).slice(0, 100) : [];
  const track = String(input?.jump?.track ?? '').slice(0, 100);
  config.jump = { track, at: Number(input?.jump?.at) || (track ? Date.now() : 0) }; // the server stamps a new jump
  return errors.length ? { errors } : { config };
}

// Server memory only: resets when the server restarts.
export const getConfig = () => globalThis.__aaConfig ?? defaults;
export const setConfig = (input) => {
  const result = validate(input);
  if (result.config) globalThis.__aaConfig = result.config;
  return result;
};
export const resetConfig = () => { delete globalThis.__aaConfig; return defaults; };
