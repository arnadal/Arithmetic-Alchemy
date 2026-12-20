const KEY = 'aa-profile';

export const loadProfile = () => {
  if (typeof window === 'undefined') return {};
  try { return JSON.parse(localStorage.getItem(KEY)) ?? {}; } catch { return {}; }
};

export const saveProfile = (profile) => {
  try { localStorage.setItem(KEY, JSON.stringify(profile)); } catch {}
};
