/**
 * Lightweight client-side profile store.
 * Persists the user's archetype blend (the v2 onboarding output) to
 * localStorage and notifies subscribers on change. No React context — keeps
 * the change footprint small and components can opt in via `useProfile`.
 */
import { useEffect, useState } from 'react';
import { ARCHETYPES } from '../data/archetypes';

export type ArchetypeBlend = Record<string, number>; // archetype id -> weight 0..1
export type Profile = {
  blend: ArchetypeBlend;
  primary: string; // archetype id
  onboarded: boolean;
  drift: { ts: number; primary: string }[]; // recent primary changes
};

const KEY = 'anthropocene.profile.v2';

function defaultProfile(): Profile {
  const blend = Object.fromEntries(ARCHETYPES.map((a) => [a.id, 1 / ARCHETYPES.length]));
  return { blend, primary: ARCHETYPES[0].id, onboarded: false, drift: [] };
}

let current: Profile = (() => {
  try {
    const raw = localStorage.getItem(KEY);
    if (raw) return { ...defaultProfile(), ...JSON.parse(raw) };
  } catch {}
  return defaultProfile();
})();

const listeners = new Set<(p: Profile) => void>();

export function getProfile(): Profile {
  return current;
}

export function setProfile(next: Profile) {
  current = next;
  try { localStorage.setItem(KEY, JSON.stringify(next)); } catch {}
  listeners.forEach((l) => l(current));
}

export function setBlend(blend: ArchetypeBlend) {
  // normalise so total = 1
  const total = Object.values(blend).reduce((a, b) => a + b, 0) || 1;
  const norm: ArchetypeBlend = {};
  Object.keys(blend).forEach((k) => (norm[k] = blend[k] / total));
  const primary = Object.entries(norm).sort((a, b) => b[1] - a[1])[0][0];
  const drift =
    primary !== current.primary
      ? [...current.drift, { ts: Date.now(), primary }].slice(-12)
      : current.drift;
  setProfile({ ...current, blend: norm, primary, onboarded: true, drift });
}

export function resetProfile() {
  setProfile(defaultProfile());
}

export function useProfile(): Profile {
  const [p, setP] = useState(current);
  useEffect(() => {
    const l = (np: Profile) => setP(np);
    listeners.add(l);
    return () => { listeners.delete(l); };
  }, []);
  return p;
}

/** Convenience: return the top N archetypes by weight. */
export function topArchetypes(p: Profile, n = 3) {
  return Object.entries(p.blend)
    .sort((a, b) => b[1] - a[1])
    .slice(0, n)
    .map(([id, w]) => ({ id, w, arch: ARCHETYPES.find((a) => a.id === id)! }));
}
