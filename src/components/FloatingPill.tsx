import { useEffect, useState } from 'react';
import type { LocalizedSite, PortfolioContent } from '../data/portfolio';

interface FloatingPillProps {
  site: LocalizedSite;
  ui: PortfolioContent['ui']['floatingPill'];
  externalStatus: string | null;
  onCopyEmail: () => void;
}

export function FloatingPill({ site, ui, externalStatus, onCopyEmail }: FloatingPillProps) {
  const [mode, setMode] = useState<'resume' | 'email'>('resume');
  const [paused, setPaused] = useState(false);

  useEffect(() => {
    const id = window.setInterval(() => {
      if (!paused) {
        setMode((prev) => (prev === 'resume' ? 'email' : 'resume'));
      }
    }, 5000);
    return () => window.clearInterval(id);
  }, [paused]);

  const label = externalStatus
    ? externalStatus
    : mode === 'resume'
      ? ui.resumePrompt
      : ui.emailPrompt;

  function handleMessageClick() {
    if (mode === 'email') {
      onCopyEmail();
    } else {
      const a = document.createElement('a');
      a.href = site.resumeUrl;
      a.download = site.resumeDownloadName;
      a.click();
    }
  }

  return (
    <aside
      className="floating-pill"
      aria-label={ui.ariaLabel}
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
    >
      <img src={site.portraitUrl} alt="" className="pill-avatar" />
      <button type="button" className="pill-msg-btn" data-mode={mode} onClick={handleMessageClick}>
        {label}
      </button>
      <div className="pill-tools">
        <button
          type="button"
          className="pill-tool"
          title={ui.copyEmailTitle}
          aria-label={ui.copyEmailAria}
          onClick={onCopyEmail}
        >
          <svg
            width="14"
            height="14"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
          >
            <rect x="9" y="9" width="13" height="13" rx="2" />
            <path d="M5 15H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v1" />
          </svg>
        </button>
        <a
          className="pill-tool"
          href={site.resumeUrl}
          download
          title={ui.downloadResumeTitle}
          aria-label={ui.downloadResumeAria}
        >
          <svg
            width="14"
            height="14"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
          >
            <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4" />
            <path d="m7 10 5 5 5-5" />
            <path d="M12 15V3" />
          </svg>
        </a>
      </div>
    </aside>
  );
}
