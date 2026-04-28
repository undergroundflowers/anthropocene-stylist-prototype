import { Mannequin3DStage } from './Mannequin3D';
import { FitDNA } from './FitDNA';
import { StylistCredit } from './StylistCredit';
import { ARCHETYPES } from '../data/archetypes';
import { stylistById } from '../data/stylists';
import { lookTotal, type Look } from '../data/looks';

type Variant = 'feed' | 'mini';

type Props = {
  look: Look;
  variant?: Variant;
  onOpen?: () => void;
};

/**
 * Atomic shopping unit. The same card renders in feeds and grids.
 * Hero image is the 3D mannequin tinted with the look's primary palette swatch
 * — a stand-in for the editorial photo every look would eventually have.
 */
export function LookCard({ look, variant = 'feed', onOpen }: Props) {
  const arch = ARCHETYPES.find((a) => a.id === look.archetypeId)!;
  const stylist = stylistById(look.stylistId)!;
  const total = lookTotal(look);

  return (
    <article
      className={'lookcard' + (variant === 'mini' ? ' is-mini' : '')}
      onClick={onOpen}
    >
      <div className="lookcard-stage" style={{ background: look.palette[2] + '11' }}>
        <Mannequin3DStage
          color={look.palette[0]}
          accent
          speed={0.18}
          figureHeight={variant === 'mini' ? 2.6 : 3.0}
        />
        <span className="lookcard-archetype" style={{ borderColor: arch.color }}>
          <span className="lookcard-archetype-dot" style={{ background: arch.color }} />
          {arch.name.replace('The ', '').toLowerCase()}
        </span>
      </div>
      <div className="lookcard-body">
        <header className="lookcard-head">
          <h3 className="lookcard-title">{look.title}</h3>
          <span className="lookcard-price">€{total.toLocaleString()}</span>
        </header>
        <FitDNA palette={look.palette} silhouette={look.silhouette} texture={look.texture} />
        {variant === 'feed' && (
          <div className="lookcard-foot">
            <StylistCredit stylist={stylist} size="sm" />
            <span className="lookcard-saves">{look.saves.toLocaleString()} saved</span>
          </div>
        )}
      </div>
    </article>
  );
}
