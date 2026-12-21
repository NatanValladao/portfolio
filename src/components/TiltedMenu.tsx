import { useEffect, useRef, useState } from 'react';
import { ROUTE_LIST, SITE } from '../data/portfolio';
import type { RouteKey } from '../lib/router';
import { routeToPath } from '../lib/router';

interface TiltedMenuProps {
  open: boolean;
  route: RouteKey;
  brtClock: string;
  onClose: () => void;
  onNavigate: (route: RouteKey) => void;
}

export function TiltedMenu({ open, route, brtClock, onClose, onNavigate }: TiltedMenuProps) {
  const closeBtnRef = useRef<HTMLButtonElement | null>(null);
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    if (open) {
      closeBtnRef.current?.focus();
    }
  }, [open]);

  async function handleCopy() {
    try {
      await navigator.clipboard.writeText(SITE.email);
    } catch {
      // Clipboard API may be restricted in headless contexts
    }
    setCopied(true);
    window.setTimeout(() => setCopied(false), 1800);
  }

  return (
    <aside
      id="menu-workbench"
      className="menu-workbench"
      aria-label="Navigation Menu"
      aria-hidden={!open}
    >
      <div className="menu-panel">
        <div className="menu-top-row">
          <button
            ref={closeBtnRef}
            type="button"
            className="menu-close-btn"
            onClick={onClose}
            tabIndex={open ? 0 : -1}
          >
            <span>Close</span>
            <span className="menu-sq" aria-hidden="true" />
          </button>
        </div>

        <nav className="menu-nav-list" aria-label="Routes">
          {ROUTE_LIST.map((item) => (
            <a
              key={item.key}
              href={routeToPath(item.key)}
              className="menu-nav-item"
              aria-current={item.key === route ? 'page' : undefined}
              tabIndex={open ? 0 : -1}
              onClick={(e) => {
                e.preventDefault();
                onNavigate(item.key);
              }}
            >
              {item.label}
            </a>
          ))}
        </nav>

        <div className="menu-meta-grid">
          <div>
            <div className="menu-meta-k">Say hello</div>
            <button
              type="button"
              className="menu-copy-btn"
              tabIndex={open ? 0 : -1}
              onClick={handleCopy}
            >
              {copied ? 'Copied ✓' : SITE.email}
            </button>
          </div>
          <div>
            <div className="menu-meta-k">Availability</div>
            <div>Open for agency contracts</div>
          </div>
          <div>
            <div className="menu-meta-k">Location</div>
            <div className="tabular">Brazil {brtClock} BRT</div>
          </div>
          <div>
            <div className="menu-meta-k">Elsewhere</div>
            <div className="menu-elsewhere">
              <a href={SITE.githubUrl} target="_blank" rel="noreferrer" tabIndex={open ? 0 : -1}>
                GitHub ↗
              </a>
              <a href={SITE.linkedinUrl} target="_blank" rel="noreferrer" tabIndex={open ? 0 : -1}>
                LinkedIn ↗
              </a>
              <a href={SITE.resumeUrl} download tabIndex={open ? 0 : -1}>
                CV ↓
              </a>
            </div>
          </div>
        </div>
      </div>
    </aside>
  );
}
