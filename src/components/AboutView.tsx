import { SITE } from '../data/portfolio';

interface AboutViewProps {
  brtClock: string;
  onOpenContact: () => void;
}

export function AboutView({ brtClock, onOpenContact }: AboutViewProps) {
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
            Hey, I&apos;m Natan<span className="title-dot">.</span>
          </h1>
          <p className="narrative-p" style={{ marginTop: '18px', maxWidth: '56ch' }}>
            I&apos;m a front-end developer and web designer in Brazil (UTC-3), overlapping US and
            European work hours. I&apos;m Cambridge FCE certified, spent three years on a remote
            English-first product team, and understand conversion tracking and technical SEO, so I
            plug straight into agency delivery without hand-holding.
          </p>
          <div style={{ display: 'flex', gap: '18px', flexWrap: 'wrap', marginTop: '18px' }}>
            <button type="button" className="rule-link" onClick={onOpenContact}>
              Work with me ↗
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
