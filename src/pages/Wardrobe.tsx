import { useMemo } from 'react';
import { GridBackdrop } from '../components/GridBackdrop';
import { PageHeader, type Route } from '../components/PageHeader';
import { ArchetypeBlendBar } from '../components/ArchetypeBlendBar';
import { ARCHETYPES } from '../data/archetypes';
import { LOOKS } from '../data/looks';
import { useProfile } from '../state/profile';

type Props = { setRoute: (r: Route) => void };

/**
 * Wardrobe stub. In v2 the wardrobe is the retention surface — the stylist
 * composes new looks using items you already own, plus 1-2 new pieces.
 *
 * For the prototype we treat the user's three lowest-priced items across the
 * top scoring looks as their "owned" set. It demonstrates the loop without
 * needing a real upload/scan flow.
 */
export function Wardrobe({ setRoute }: Props) {
  const profile = useProfile();

  const owned = useMemo(() => {
    // pretend the user owns the three cheapest items from the top look in
    // each of their top-2 archetypes — gives a small but believable wardrobe
    const top = Object.entries(profile.blend).sort((a, b) => b[1] - a[1]).slice(0, 2);
    const items = top.flatMap(([archId]) => {
      const look = LOOKS.find((l) => l.archetypeId === archId);
      if (!look) return [];
      return [...look.items].sort((a, b) => a.price - b.price).slice(0, 2);
    });
    return items;
  }, [profile.blend]);

  const driftPath = profile.drift.length;

  return (
    <div className="page page-active wardrobe-page">
      <GridBackdrop />
      <PageHeader route="wardrobe" setRoute={setRoute} showSub={false} />

      <div className="wardrobe-wrap">
        <header className="wardrobe-head">
          <div>
            <div className="wardrobe-eyebrow">04 · your closet</div>
            <h1 className="wardrobe-title">
              everything you already own —<br />
              and the {owned.length ? '2 pieces' : 'pieces'} that finish it.
            </h1>
          </div>
          {profile.onboarded && (
            <div className="wardrobe-blend">
              <ArchetypeBlendBar blend={profile.blend} size="sm" />
            </div>
          )}
        </header>

        <section className="wardrobe-section">
          <div className="wardrobe-section-head">
            <span>owned · {owned.length} pieces</span>
            <button className="wardrobe-add">+ scan a piece</button>
          </div>
          <ul className="wardrobe-shelf">
            {owned.map((it, idx) => (
              <li key={idx} className="shelf-item">
                <span className="shelf-swatch" style={{ background: it.swatch }} />
                <div>
                  <div className="shelf-name">{it.name}</div>
                  <div className="shelf-brand">{it.brand}</div>
                </div>
                <span className="shelf-slot">{it.slot}</span>
              </li>
            ))}
            {owned.length === 0 && (
              <li className="shelf-empty">finish the discover quiz to seed your wardrobe.</li>
            )}
          </ul>
        </section>

        <section className="wardrobe-section">
          <div className="wardrobe-section-head">
            <span>drift · last {driftPath || 0} blend changes</span>
          </div>
          {driftPath === 0 ? (
            <div className="drift-empty">your archetype hasn't moved yet. check back after a few sessions.</div>
          ) : (
            <ol className="drift-list">
              {profile.drift.slice().reverse().map((d, i) => {
                const arch = ARCHETYPES.find((a) => a.id === d.primary)!;
                const date = new Date(d.ts);
                return (
                  <li key={i} className="drift-row">
                    <span className="drift-dot" style={{ background: arch.color }} />
                    <span className="drift-name">{arch.name.replace('The ', '').toLowerCase()}</span>
                    <span className="drift-date">{date.toLocaleDateString()}</span>
                  </li>
                );
              })}
            </ol>
          )}
        </section>

        <section className="wardrobe-section">
          <div className="wardrobe-section-head">
            <span>capsule generator</span>
          </div>
          <p className="wardrobe-cap-copy">
            “build me 10 outfits from the {owned.length} pieces above plus 4 new pieces, leaning&nbsp;
            <em>{ARCHETYPES.find((a) => a.id === profile.primary)!.name.replace('The ', '').toLowerCase()}</em>.”
          </p>
          <button className="cta-pill" onClick={() => setRoute('looks')}>
            generate capsule →
          </button>
        </section>
      </div>
    </div>
  );
}
