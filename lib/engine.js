import { useEffect, useReducer } from 'react';
import { config } from '@/config';
import { getMode, pickTarget, randInt, waysToMake } from '@/lib/game';

const G = config.game;
const wayKey = (a, b) => (a < b ? `${a}x${b}` : `${b}x${a}`);
const say = (s, kind, text) => ({ ...s, fb: { kind, text, ttl: G.feedbackSeconds, id: (s.fb?.id ?? 0) + 1 } });

const spawn = (s) => {
  const { patience } = getMode(s.mode);
  const target = pickTarget(s.mode);
  const customer = { id: s.nextId, target, look: randInt(G.looks), left: patience, max: patience, found: [], total: waysToMake(target, s.mode).length };
  return { ...s, nextId: s.nextId + 1, queue: [...s.queue, customer] };
};

export const initGame = (mode) => {
  let s = { mode, hearts: getMode(mode).lives, gold: G.startingGold, sold: 0, streak: 0, best: 0, queue: [], picks: [], fb: null, over: false, nextId: 1 };
  for (let i = 0; i < G.queueSize; i++) s = spawn(s);
  return s;
};

const lose = (s) => (s.hearts - 1 <= 0 ? { ...s, hearts: 0, over: true } : { ...s, hearts: s.hearts - 1 });

// The front customer leaves; a new one joins the back of the line.
const dismiss = (s, unhappy) => {
  let n = spawn({ ...s, queue: s.queue.slice(1), picks: [] });
  if (!unhappy) return n;
  n = lose({ ...n, streak: 0 });
  return say(n, 'bad', 'CUSTOMER LEFT!');
};

const resolve = (s, a, b) => {
  const c = s.queue[0];
  const product = a * b;
  const base = { ...s, picks: [] };
  if (product !== c.target) return say(lose({ ...base, streak: 0 }), 'bad', `${a}x${b}=${product}  NO!`);
  const key = wayKey(a, b);
  if (c.found.includes(key)) return say(base, 'dup', 'SAME WAY! TRY ANOTHER');
  const first = c.found.length === 0;
  const streak = s.streak + 1;
  const m = getMode(s.mode);
  const gain = first ? m.gold : Math.round(G.bonusPerExtraWay * (1 + G.streakStep * s.streak));
  const found = [...c.found, key];
  let n = { ...base, streak, best: Math.max(s.best, streak), gold: s.gold + gain, sold: s.sold + (first ? 1 : 0), queue: [{ ...c, found }, ...s.queue.slice(1)] };
  if (found.length < c.total) return say(n, first ? 'ok' : 'bonus', first ? `SOLD! +${gain}` : `NEW WAY! +${gain}`);
  n = dismiss({ ...n, gold: n.gold + G.perfectBonus }, false);
  return say(n, 'bonus', `ALL WAYS! +${gain + G.perfectBonus}`);
};

export function reducer(s, action) {
  if (s.over && action.type !== 'restart') return s;
  switch (action.type) {
    case 'pick': {
      const picks = [...s.picks, action.n];
      return picks.length < 2 ? { ...s, picks } : resolve(s, picks[0], picks[1]);
    }
    case 'clear': return { ...s, picks: [] };
    case 'next': return s.queue[0].found.length ? say(dismiss(s, false), 'ok', 'THANK YOU!') : s;
    case 'restart': return initGame(s.mode);
    case 'tick': {
      const c = s.queue[0];
      const fb = s.fb && s.fb.ttl - action.dt > 0 ? { ...s.fb, ttl: s.fb.ttl - action.dt } : null;
      const left = c.left - action.dt;
      if (left > 0) return { ...s, fb, queue: [{ ...c, left }, ...s.queue.slice(1)] };
      return c.found.length ? say(dismiss({ ...s, fb }, false), 'ok', 'THANK YOU!') : dismiss({ ...s, fb }, true);
    }
    default: return s;
  }
}

export function useGame(mode) {
  const [state, dispatch] = useReducer(reducer, mode, initGame);
  useEffect(() => {
    if (state.over) return;
    const id = setInterval(() => dispatch({ type: 'tick', dt: G.tickMs / 1000 }), G.tickMs);
    return () => clearInterval(id);
  }, [state.over]);
  return [state, dispatch];
}
