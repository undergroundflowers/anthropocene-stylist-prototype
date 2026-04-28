import { useState } from 'react';
import { ArrowButton } from '../components/ArrowButton';
import { GridBackdrop } from '../components/GridBackdrop';
import { PageHeader, type Route } from '../components/PageHeader';
import { Ticker } from '../components/Ticker';
import { Mannequin3DStage } from '../components/Mannequin3D';
import { ARCHETYPES, HERO_COLOR } from '../data/archetypes';

type Props = { setRoute: (r: Route) => void };

const HERO_PALETTE = [HERO_COLOR, ...ARCHETYPES.map((a) => a.color)];

export function Landing({ setRoute }: Props) {
  const [heroIdx, setHeroIdx] = useState(0);
  const total = HERO_PALETTE.length;
  const prev = () => setHeroIdx((i) => (i - 1 + total) % total);
  const next = () => setHeroIdx((i) => (i + 1) % total);

  return (
    <div className="page page-active">
      <GridBackdrop />
      <PageHeader route="landing" setRoute={setRoute} showSub />

      <div className="landing-hero-stage">
        <Mannequin3DStage
          color={HERO_PALETTE[heroIdx]}
          accent
          speed={0.55}
          figureHeight={2.9}
        />
      </div>

      <div className="landing-tagline">
        a new layer between you and the brand —<br />
        a stylist for the shape you already are.
      </div>

      <div className="landing-copy">
        anthropocene is an experiment in how we buy. instead of scrolling
        an infinite shelf of bags, you meet a{' '}
        <em style={{ fontFamily: 'var(--font-serif)' }}>stylist</em>. they study the way
        you move, the characters you gravitate toward, the archetype you
        already dress as — then curate accordingly.
      </div>

      <div className="landing-meta">
        <span>MMXXVI</span>
        <span>·</span>
        <span>STYLIST-FIRST COMMERCE</span>
        <span>·</span>
        <span>PROTOTYPE 01</span>
      </div>

      <div className="landing-arrows">
        <ArrowButton dir="left" onClick={prev} ariaLabel="previous look" />
        <ArrowButton dir="right" onClick={next} ariaLabel="next look" />
      </div>

      <Ticker />
    </div>
  );
}
