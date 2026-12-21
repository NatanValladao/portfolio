import { useEffect, useRef, useState } from 'react';
import type { LocalizedSite, PortfolioContent } from '../data/portfolio';

interface ContactDrawerProps {
  open: boolean;
  site: LocalizedSite;
  ui: PortfolioContent['ui']['contactDrawer'];
  onClose: () => void;
}

export function ContactDrawer({ open, site, ui, onClose }: ContactDrawerProps) {
  const closeBtnRef = useRef<HTMLButtonElement | null>(null);
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    if (open) {
      closeBtnRef.current?.focus();
    }
  }, [open]);

  async function handleCopy() {
    try {
      await navigator.clipboard.writeText(site.email);
    } catch {
      // Clipboard API may be unavailable
    }
    setCopied(true);
    window.setTimeout(() => setCopied(false), 1800);
  }

  return (
    <>
      <div
        className="drawer-backdrop"
        data-open={String(open)}
        aria-hidden={!open}
        onClick={onClose}
      />
      <aside
        id="contact-drawer"
        className="contact-drawer"
        role="dialog"
        aria-modal="true"
        aria-labelledby="drawer-heading"
        data-open={String(open)}
        hidden={!open}
      >
        <div>
          <div className="drawer-top">
            <h2 className="drawer-h2" id="drawer-heading">
              {ui.heading}
            </h2>
            <button
              ref={closeBtnRef}
              type="button"
              className="drawer-close"
              aria-label={ui.closeAria}
              onClick={onClose}
            >
              ✕
            </button>
          </div>

          <div className="drawer-email-card">
            <span className="muted-label">{ui.emailLabel}</span>
            <button type="button" className="drawer-email-btn" onClick={handleCopy}>
              <span>{site.email}</span>
              <span style={{ color: 'var(--accent)' }}>{copied ? ui.copied : ui.copy}</span>
            </button>
          </div>

          <div className="drawer-links">
            <a href={site.githubUrl} target="_blank" rel="noreferrer" className="drawer-link">
              <span>GitHub</span>
              <span className="muted-label">{site.githubHandle} ↗</span>
            </a>
            <a href={site.linkedinUrl} target="_blank" rel="noreferrer" className="drawer-link">
              <span>LinkedIn</span>
              <span className="muted-label">{ui.linkedinAction}</span>
            </a>
            <a href={site.resumeUrl} download className="drawer-link">
              <span>{ui.resumeLabel}</span>
              <span className="muted-label">PDF ↓</span>
            </a>
          </div>
        </div>

        <div
          style={{
            fontSize: '0.84rem',
            color: 'var(--ink-muted)',
            borderTop: '1px solid var(--hairline)',
            paddingTop: '14px',
          }}
        >
          {ui.footerNote}
        </div>
      </aside>
    </>
  );
}
