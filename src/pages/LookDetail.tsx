import { useMemo, useState } from 'react';
import { GridBackdrop } from '../components/GridBackdrop';
import { PageHeader, type Route } from '../components/PageHeader';
import { Mannequin3DStage } from '../components/Mannequin3D';
import { StylistCredit } from '../components/StylistCredit';
import { FitDNA } from '../components/FitDNA';
import { SwapDrawer } from '../components/SwapDrawer';
import { LOOKS, lookById, lookTotal, type Item, type SwapAlt } from '../data/looks';
import { stylistById } from '../data/stylists';
import { ARCHETYPES } from '../data/archetypes';
import { toggleSavedLook, useProfile } from '../state/profile';

type Props = { setRoute: (r: Route) => void };

/**
 * The look hero. Three columns:
 *   left  — items list (each row swappable)
 *   centre — 3D mannequin tinted with the look's primary swatch
 *   right  — why this works + shop the fit + save / remix
 */
export function LookDetail({ setRoute }: Props) {
  const profile = useProfile();
  const lookId = ((window as any).__selectedLook as string | undefined) ?? LOOKS[0].id;
  const baseLook = lookById(lookId) ?? LOOKS[0];
  const stylist = stylistById(baseLook.stylistId)!;
  const arch = ARCHETYPES.find((a) => a.id === baseLook.archetypeId)!;

  const [swapped, setSwapped] = useState<Record<string, Item>>({});
  const [drawerSlot, setDrawerSlot] = useState<Item | null>(null);
  const [whyOpen, setWhyOpen] = useState(true);

  const items = useMemo(
    () => baseLook.items.map((it) => swapped[it.slot] ?? it),
    [baseLook.items, swapped],
  );
  const total = items.reduce((s, it) => s + it.price, 0);
  const baseTotal = lookTotal(baseLook);

  const saved = profile.savedLookIds.includes(baseLook.id);

  const onPickAlt = (alt: SwapAlt) => {
    setSwapped((s) => ({ ...s, [alt.forSlot]: alt.item }));
    setDrawerSlot(null);
  };

  return (
    <div className="page page-active lookdetail-page">
      <GridBackdrop />
      <PageHeader route="look" setRoute={setRoute} showSub={false} />

      <div className="lookdetail-frame">
        <button className="lookdetail-back" onClick={() => setRoute('looks')}>← back to fits</button>

        <aside className="lookdetail-items">
          <div className="lookdetail-eyebrow">the fit · {items.length} pieces</div>
          <ul className="item-list">
            {items.map((it) => {
              const hasSwap = baseLook.swaps.some((s) => s.forSlot === it.slot);
              const wasSwapped = !!swapped[it.slot];
              return (
                <li key={it.slot} className="item-row" data-swapped={wasSwapped}>
                  <span className="item-swatch" style={{ background: it.swatch }} />
                  <div className="item-info">
                    <div className="item-name">{it.name}</div>
                    <div className="item-brand">{it.brand}</div>
                  </div>
                  <div className="item-price">€{it.price.toLocaleString()}</div>
                  {hasSwap && (
                    <button
                      className="item-swap"
                      onClick={() => setDrawerSlot(it)}
                      title="swap this piece"
                    >
                      swap
                    </button>
                  )}
                </li>
              );
            })}
          </ul>
        </aside>

        <div className="lookdetail-stage">
          <div className="lookdetail-stage-inner">
            <Mannequin3DStage
              color={baseLook.palette[0]}
              accent
              speed={0.5}
              figureHeight={3.4}
            />
          </div>
          <div className="lookdetail-stage-meta">
            <button
              className="archetype-badge is-clickable"
              style={{ borderColor: arch.color }}
              onClick={() => {
                (window as any).__selectedArchetypeFilter = arch.id;
                setRoute('looks');
              }}
              title="see all looks in this archetype"
            >
              <span className="affinity-dot" style={{ background: arch.color }} />
              {arch.name.replace('The ', '').toLowerCase()}
            </button>
            <span>·</span>
            <span>{(baseLook.saves + (saved ? 1 : 0)).toLocaleString()} saved</span>
          </div>
        </div>

        <aside className="lookdetail-side">
          <div className="lookdetail-stylist">
            <StylistCredit stylist={stylist} onClick={() => {
              (window as any).__selectedStylist = stylist.id;
              setRoute('stylist');
            }} />
          </div>

          <h1 className="lookdetail-title">{baseLook.title}</h1>

          <FitDNA palette={baseLook.palette} silhouette={baseLook.silhouette} texture={baseLook.texture} />

          <div className={'why-block' + (whyOpen ? ' is-open' : '')}>
            <button className="why-toggle" onClick={() => setWhyOpen(!whyOpen)}>
              <span>why this works</span>
              <span className="why-toggle-icon">{whyOpen ? '−' : '+'}</span>
            </button>
            {whyOpen && <p className="why-body">{baseLook.why}</p>}
          </div>

          <div className="lookdetail-secondary">
            <button
              className={'lookdetail-save' + (saved ? ' is-saved' : '')}
              onClick={() => toggleSavedLook(baseLook.id)}
            >
              {saved ? '★ saved to wardrobe' : '☆ save to wardrobe'}
            </button>
            <button
              className="lookdetail-remix"
              onClick={() => {
                (window as any).__remixBase = baseLook.id;
                setRoute('remix');
              }}
            >
              fork &amp; remix →
            </button>
          </div>

          <div className="checkout-block">
            <div className="checkout-row">
              <span className="checkout-label">fit total</span>
              <span className="checkout-total">€{total.toLocaleString()}</span>
            </div>
            {total !== baseTotal && (
              <div className="checkout-delta">
                {total < baseTotal ? '−' : '+'}€{Math.abs(total - baseTotal).toLocaleString()} after swap
              </div>
            )}
            <button className="cta-pill is-block">shop the fit →</button>
            <div className="checkout-fine">
              one cart, {new Set(items.map((i) => i.brand)).size} brands, one return window.
            </div>
          </div>
        </aside>
      </div>

      <SwapDrawer
        open={!!drawerSlot}
        forItem={drawerSlot}
        swaps={baseLook.swaps}
        onClose={() => setDrawerSlot(null)}
        onPick={onPickAlt}
      />
    </div>
  );
}
