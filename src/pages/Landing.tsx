import { useState } from 'react';
import { ArrowButton } from '../components/ArrowButton';
import { GridBackdrop } from '../components/GridBackdrop';
import { PageHeader, type Route } from '../components/PageHeader';
import { Ticker } from '../components/Ticker';
import { Mannequin3DStage } from '../components/Mannequin3D';
import { ArchetypeBlendBar } from '../components/ArchetypeBlendBar';
import { ARCHETYPES, HERO_COLOR } from '../data/archetypes';
import { useProfile, topArchetypes } from '../state/profile';

type Props = { setRoute: (r: Route) => void };

const HERO_PALETTE = [HERO_COLOR, ...ARCHETYPES.map((a) => a.color)];

export function Landing({ setRoute }: Props) {
  const profile = useProfile();
  const [heroIdx, setHeroIdx] = useState(0);
  const total = HERO_PALETTE.length;
  const prev = () => setHeroIdx((i) => (i - 1 + total) % total);
  const next = () => setHeroIdx((i) => (i + 1) % total);

  // If onboarded, prefer the colour of their primary archetype on the hero
  const heroColor = profile.onboarded
    ? ARCHETYPES.find((a) => a.id === profile.primary)!.color
    : HERO_PALETTE[heroIdx];

  return (
    <div className="page page-active">
      <GridBackdrop />
      <PageHeader route="landing" setRoute={setRoute} showSub />

      <div className="landing-hero-stage">
        <Mannequin3DStage
          color={heroColor}
          accent
          speed={0.55}
          figureHeight={2.9}
        />
      </div>

      <div className="landing-tagline">
        a stylist between you and the sea of brands —<br />
        not a shelf, a <em>character.</em>
      </div>

      <div className="landing-copy">
        anthropocene replaces the catalogue with a stylist. you choose an
        archetype — the character you already dress as — and they curate the
        whole fit. one cart. many brands. no scrolling.
      </div>

      {profile.onboarded ? (
        <div className="landing-blend">
          <div className="landing-blend-eyebrow">your blend</div>
          <ArchetypeBlendBar blend={profile.blend} size="md" showLabels />
          <div className="landing-blend-actions">
            <button className="cta-pill" onClick={() => setRoute('looks')}>
              today's fits →
            </button>
            <button className="cta-pill is-ghost" onClick={() => setRoute('discover')}>
              re-tune
            </button>
          </div>
          <div className="landing-blend-meta">
            top — {topArchetypes(profile, 1)[0].arch.name.toLowerCase()}
          </div>
        </div>
      ) : (
        <div className="landing-cta">
          <button className="cta-pill is-large" onClick={() => setRoute('discover')}>
            find your archetype →
          </button>
          <div className="landing-cta-sub">90 seconds. no email. no algorithm.</div>
        </div>
      )}

      <div className="landing-meta">
        <span>MMXXVI</span>
        <span>·</span>
        <span>STYLIST-FIRST COMMERCE</span>
        <span>·</span>
        <span>PROTOTYPE 02</span>
      </div>

      {!profile.onboarded && (
        <div className="landing-arrows">
          <ArrowButton dir="left" onClick={prev} ariaLabel="previous look" />
          <ArrowButton dir="right" onClick={next} ariaLabel="next look" />
        </div>
      )}

      <Ticker />
    </div>
  );
}
