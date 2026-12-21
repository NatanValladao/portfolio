import type { PortfolioContent } from '../data/portfolio';

interface ExperienceViewProps {
  rows: PortfolioContent['experienceRows'];
  ui: PortfolioContent['ui']['experience'];
}

export function ExperienceView({ rows, ui }: ExperienceViewProps) {
  return (
    <section className="dossier-wrap" aria-label={ui.sectionAriaLabel}>
      <h1 className="case-giant-h1">
        {ui.heading}
        <span className="title-dot">.</span>
      </h1>
      <div className="exp-table">
        {rows.map((row) => (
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
