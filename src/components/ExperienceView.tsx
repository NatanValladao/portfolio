import { EXPERIENCE_ROWS } from '../data/portfolio';

export function ExperienceView() {
  return (
    <section className="dossier-wrap" aria-label="Experience">
      <h1 className="case-giant-h1">
        Where I&apos;ve shipped<span className="title-dot">.</span>
      </h1>
      <div className="exp-table">
        {EXPERIENCE_ROWS.map((row) => (
          <div key={row.role} className="exp-row">
            <span className="muted-label tabular">{row.period}</span>
            <div>
              <strong>{row.role}</strong>
              <p className="narrative-p" style={{ marginBottom: 0 }}>
                {row.summary}
              </p>
            </div>
            <span className="muted-label">{row.meta}</span>
          </div>
        ))}
      </div>
    </section>
  );
}
