import { Mannequin3DStage } from './Mannequin3D';
import { FitDNA } from './FitDNA';
import { StylistCredit } from './StylistCredit';
import { ARCHETYPES } from '../data/archetypes';
import { stylistById } from '../data/stylists';
import { lookTotal, type Look } from '../data/looks';
import { toggleSavedLook, useProfile } from '../state/profile';

type Variant = 'feed' | 'mini';

type Props = {
  look: Look;
  variant?: Variant;
  onOpen?: () => void;
  onArchetypeClick?: (archetypeId: string) => void;
  onStylistClick?: (stylistId: string) => void;
};

/**
 * Atomic shopping unit. The same card renders in feeds, grids, and the
 * landing's "today's three fits" widget.
 *
 * Hero "image" is the 3D mannequin tinted with the look's primary palette
 * swatch — a stand-in for the editorial photo every look would eventually
 * have. The card has three click targets:
 *   - the stage opens the look detail
 *   - the archetype chip filters the feed (optional)
 *   - the stylist credit jumps to that stylist's profile (optional)
 *   - the bookmark toggles save
 */
export function LookCard({ look, variant = 'feed', onOpen, onArchetypeClick, onStylistClick }: Props) {
  const profile = useProfile();
  const arch = ARCHETYPES.find((a) => a.id === look.archetypeId)!;
  const stylist = stylistById(look.stylistId)!;
  const total = lookTotal(look);
  const saved = profile.savedLookIds.includes(look.id);

  const stop = (e: React.MouseEvent) => e.stopPropagation();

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
        <button
          type="button"
          className="lookcard-archetype"
          style={{ borderColor: arch.color }}
          onClick={(e) => { stop(e); onArchetypeClick?.(arch.id); }}
          title="see all looks in this archetype"
        >
          <span className="lookcard-archetype-dot" style={{ background: arch.color }} />
          {arch.name.replace('The ', '').toLowerCase()}
        </button>
        <button
          type="button"
          className={'lookcard-save' + (saved ? ' is-saved' : '')}
          onClick={(e) => { stop(e); toggleSavedLook(look.id); }}
          title={saved ? 'remove from wardrobe' : 'save to wardrobe'}
          aria-label={saved ? 'remove from wardrobe' : 'save to wardrobe'}
        >
          {saved ? '★' : '☆'}
        </button>
      </div>
      <div className="lookcard-body">
        <header className="lookcard-head">
          <h3 className="lookcard-title">{look.title}</h3>
          <span className="lookcard-price">€{total.toLocaleString()}</span>
        </header>
        <FitDNA palette={look.palette} silhouette={look.silhouette} texture={look.texture} />
        {variant === 'feed' && (
          <div className="lookcard-foot">
            <div onClick={(e) => { stop(e); onStylistClick?.(stylist.id); }}>
              <StylistCredit stylist={stylist} size="sm" />
            </div>
            <span className="lookcard-saves">
              {(look.saves + (saved ? 1 : 0)).toLocaleString()} saved
            </span>
          </div>
        )}
      </div>
    </article>
  );
}
