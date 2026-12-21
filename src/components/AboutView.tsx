import type { LocalizedSite, PortfolioContent } from '../data/portfolio';

interface AboutViewProps {
  site: LocalizedSite;
  ui: PortfolioContent['ui']['about'];
  brtClock: string;
  onOpenContact: () => void;
}

export function AboutView({ site, ui, brtClock, onOpenContact }: AboutViewProps) {
  return (
    <section className="dossier-wrap" aria-label={ui.sectionAriaLabel}>
      <div className="about-grid">
        <div className="about-print-card">
          <img src={site.portraitUrl} alt={ui.portraitAlt} />
          <div className="print-meta">
            <span>{site.name}</span>
            <span className="tabular">{brtClock} BRT</span>
          </div>
        </div>

        <div>
          <h1 className="case-giant-h1">
            {ui.heading}
            <span className="title-dot">.</span>
          </h1>
          <p className="narrative-p" style={{ marginTop: '18px', maxWidth: '56ch' }}>
            {ui.bio}
          </p>
          <div style={{ display: 'flex', gap: '18px', flexWrap: 'wrap', marginTop: '18px' }}>
            <button type="button" className="rule-link" onClick={onOpenContact}>
              {ui.workWithMe}
            </button>
            <a className="rule-link" href={site.resumeUrl} download>
              {ui.resumePdf}
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
