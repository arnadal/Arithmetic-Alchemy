import { useEffect, useReducer } from 'react';
import { pickTarget, randInt, waysToMake } from '@/lib/game';

const wayKey = (a, b) => (a < b ? `${a}x${b}` : `${b}x${a}`);
const say = (s, kind, text) => ({ ...s, fb: { kind, text, ttl: s.cfg.game.feedbackSeconds, id: (s.fb?.id ?? 0) + 1 } });

// hold: seconds before the timer drains (set when the customer reaches the front). age: seconds spent at the front.
const spawn = (s) => {
  const { patience } = s.rules;
  const [ghost, ...rest] = s.yokai ?? [];
  const target = ghost ?? pickTarget(s.rules);
  const customer = { id: s.nextId, target, look: randInt(s.cfg.game.looks), left: patience, max: patience, hold: null, age: 0, found: [], total: waysToMake(target, s.rules).length };
  return { ...s, yokai: rest, nextId: s.nextId + 1, queue: [...s.queue, { ...customer, yokai: ghost != null }] };
};

export const initGame = ({ cls, cfg }) => {
  const rules = cfg.classes[cls - 1];
  let s = { cfg, rules, pace: cfg.game.graceSeconds * 2, hearts: rules.lives, gold: cfg.game.startingGold, sold: 0, streak: 0, best: 0, lucky: 0, queue: [], picks: [], fb: null, over: false, nextId: 1 };
  for (let i = 0; i < cfg.game.queueSize; i++) s = spawn(s);
  return s;
};

const lose = (s) => (s.hearts - 1 <= 0 ? { ...s, hearts: 0, over: true } : { ...s, hearts: s.hearts - 1 });

const haunt = (s, c) => (s.cfg.twists.yokai ? [...new Set([...(s.yokai ?? []), c.target])] : []);

// The front customer leaves; a new one joins the back of the line.
const dismiss = (s, unhappy) => {
  if (unhappy && s.queue[0].yokai) s = { ...s, yokai: haunt(s, s.queue[0]) };
  let n = spawn({ ...s, queue: s.queue.slice(1), picks: [] });
  if (!unhappy) return n;
  n = lose({ ...n, streak: 0 });
  return say(n, 'bad', 'CUSTOMER LEFT!');
};

const resolve = (s, a, b) => {
  const c = s.queue[0];
  const product = a * b;
  const base = { ...s, picks: [] };
  if (product !== c.target) return say(lose({ ...base, streak: 0, yokai: c.yokai ? s.yokai : haunt(s, c) }), 'bad', `${a}x${b}=${product}  NO!`);
  base.dusk = Math.min(1, (s.time ?? 0) / s.cfg.twists.nightSeconds);
  const key = wayKey(a, b);
  if (c.found.includes(key)) return say(base, 'dup', 'SAME WAY! TRY ANOTHER');
  const first = c.found.length === 0;
  const streak = s.streak + 1;
  const G = s.cfg.game;
  const T = s.cfg.twists;
  const lucky = T.lucky && streak % T.luckyAfter === 0 ? T.luckySeconds : s.lucky;
  const boost = lucky > 0 ? T.luckyMultiplier : 1;
  const base_gain = first ? s.rules.gold : Math.round(G.bonusPerExtraWay * (1 + G.streakStep * s.streak));
  const gain = (base_gain + (T.combo ? T.comboGold * (streak - 1) : 0)) * boost;
  const perfect = G.perfectBonus * boost;
  const found = [...c.found, key];
  const pace = first ? s.pace * 0.6 + c.age * 0.4 : s.pace; // rolling average of solve time
  let n = { ...base, pace, streak, lucky, best: Math.max(s.best, streak), gold: s.gold + gain, sold: s.sold + (first ? 1 : 0), queue: [{ ...c, found }, ...s.queue.slice(1)] };
  if (found.length < c.total) return say(n, first ? 'ok' : 'bonus', first ? `${c.yokai ? 'CAUGHT!' : 'SOLD!'} +${gain}` : `NEW WAY! +${gain}`);
  n = dismiss({ ...n, gold: n.gold + perfect }, false);
  return say(n, 'bonus', `ALL WAYS! +${gain + perfect}`);
};

export function reducer(s, action) {
  if (s.over) return s;
  switch (action.type) {
    case 'pick': {
      const picks = [...s.picks, action.n];
      return picks.length < 2 ? { ...s, picks } : resolve(s, picks[0], picks[1]);
    }
    case 'end': return { ...s, picks: [], over: true };
    case 'clear': return { ...s, picks: [] };
    case 'next': return s.queue[0].found.length ? say(dismiss(s, false), 'ok', 'THANK YOU!') : s;
    case 'tick': {
      if (s.lucky > 0) s = { ...s, lucky: Math.max(0, s.lucky - action.dt) };
      s = { ...s, time: (s.time ?? 0) + action.dt };
      const c = s.queue[0];
      const fb = s.fb && s.fb.ttl - action.dt > 0 ? { ...s.fb, ttl: s.fb.ttl - action.dt } : null;
      const wait = c.hold ?? Math.min(s.cfg.game.graceSeconds, s.pace / 2);
      const hold = Math.max(0, wait - action.dt);
      const left = c.left - Math.max(0, action.dt - wait);
      if (left > 0) return { ...s, fb, queue: [{ ...c, left, hold, age: c.age + action.dt }, ...s.queue.slice(1)] };
      return c.found.length ? say(dismiss({ ...s, fb }, false), 'ok', 'THANK YOU!') : dismiss({ ...s, fb }, true);
    }
    default: return s;
  }
}

export function useGame(cls, cfg) {
  const [state, dispatch] = useReducer(reducer, { cls, cfg }, initGame);
  const { tickMs } = state.cfg.game;
  useEffect(() => {
    if (state.over) return;
    let last = performance.now();
    // Real elapsed time keeps the clock honest; the cap stops a hidden tab from draining everything at once.
    const id = setInterval(() => {
      const now = performance.now();
      dispatch({ type: 'tick', dt: Math.min(1, (now - last) / 1000) });
      last = now;
    }, tickMs);
    return () => clearInterval(id);
  }, [state.over, tickMs]);
  return [state, dispatch];
}
