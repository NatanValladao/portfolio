import { SITE } from '../data/portfolio';

interface AboutViewProps {
  brtClock: string;
  onOpenMenu: () => void;
}

export function AboutView({ brtClock, onOpenMenu }: AboutViewProps) {
  return (
    <section className="dossier-wrap" aria-label="About Natan Valladão">
      <div className="about-grid">
        <div className="about-print-card">
          <img src={SITE.portraitUrl} alt="Portrait of Natan Valladão" />
          <div className="print-meta">
            <span>{SITE.name}</span>
            <span className="tabular">{brtClock} BRT</span>
          </div>
        </div>

        <div>
          <h1 className="case-giant-h1">
            Hey, I&apos;m <span className="serif-em">Natan</span>.
          </h1>
          <p className="narrative-p" style={{ marginTop: '18px', maxWidth: '56ch' }}>
            I&apos;m a front-end developer and web designer based in Brazil (UTC-3). I pair strong
            typographic taste and physics-driven interactions with clean, tested TypeScript and
            React engineering ready for agency teams.
          </p>
          <div style={{ display: 'flex', gap: '18px', flexWrap: 'wrap', marginTop: '18px' }}>
            <button type="button" className="rule-link" onClick={onOpenMenu}>
              Open Menu ↗
            </button>
            <a className="rule-link" href={SITE.resumeUrl} download>
              Resume PDF ↓
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
