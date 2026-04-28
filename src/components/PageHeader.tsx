export type Route =
  | 'landing'
  | 'archetypes'
  | 'outfits'
  | 'playground'
  | 'fit'
  | 'manifesto';

type Props = {
  route: Route;
  setRoute: (r: Route) => void;
  showSub?: boolean;
};

export function PageHeader({ route, setRoute, showSub = true }: Props) {
  return (
    <header className="page-header">
      <div className="page-header-left">
        <div className="brand" onClick={() => setRoute('landing')}>
          anthropocene
        </div>
        {showSub && <div className="sub">prototype 01</div>}
      </div>

      <div className="page-header-center">
        <button className="manifesto-small" onClick={() => setRoute('manifesto')}>
          `manifesto
        </button>
      </div>

      <nav className="page-header-right">
        <button
          className={'nav-link' + (route === 'archetypes' ? ' active' : '')}
          onClick={() => setRoute('archetypes')}
        >
          archetypes
        </button>
        <button
          className={'nav-link' + (route === 'playground' ? ' active' : '')}
          onClick={() => setRoute('playground')}
        >
          playground
        </button>
        <button
          className={'nav-link' + (route === 'fit' ? ' active' : '')}
          onClick={() => setRoute('fit')}
        >
          the fit
        </button>
      </nav>
    </header>
  );
}
