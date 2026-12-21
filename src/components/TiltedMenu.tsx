import { useEffect, useRef, useState } from 'react';
import type { PortfolioContent } from '../data/portfolio';
import type { Locale, RouteKey } from '../lib/router';
import { routeToPath } from '../lib/router';

interface TiltedMenuProps {
  open: boolean;
  route: RouteKey;
  locale: Locale;
  content: PortfolioContent;
  brtClock: string;
  onClose: () => void;
  onNavigate: (route: RouteKey) => void;
}

export function TiltedMenu({
  open,
  route,
  locale,
  content,
  brtClock,
  onClose,
  onNavigate,
}: TiltedMenuProps) {
  const { site, routes, ui } = content;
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
      // Clipboard API may be restricted in headless contexts
    }
    setCopied(true);
    window.setTimeout(() => setCopied(false), 1800);
  }

  return (
    <aside
      id="menu-workbench"
      className="menu-workbench"
      aria-label={ui.tiltedMenu.menuAriaLabel}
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
            <span>{ui.tiltedMenu.close}</span>
            <span className="menu-sq" aria-hidden="true" />
          </button>
        </div>

        <nav className="menu-nav-list" aria-label={ui.tiltedMenu.routesAriaLabel}>
          {routes.map((item) => (
            <a
              key={item.key}
              href={routeToPath(item.key, locale)}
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
            <div className="menu-meta-k">{ui.tiltedMenu.sayHello}</div>
            <button
              type="button"
              className="menu-copy-btn"
              tabIndex={open ? 0 : -1}
              onClick={handleCopy}
            >
              {copied ? ui.tiltedMenu.copied : site.email}
            </button>
          </div>
          <div>
            <div className="menu-meta-k">{ui.tiltedMenu.availabilityLabel}</div>
            <div>{ui.tiltedMenu.availabilityValue}</div>
          </div>
          <div>
            <div className="menu-meta-k">{ui.tiltedMenu.locationLabel}</div>
            <div className="tabular">
              {ui.tiltedMenu.clockPrefix} {brtClock} BRT
            </div>
          </div>
          <div>
            <div className="menu-meta-k">{ui.tiltedMenu.elsewhereLabel}</div>
            <div className="menu-elsewhere">
              <a href={site.githubUrl} target="_blank" rel="noreferrer" tabIndex={open ? 0 : -1}>
                GitHub ↗
              </a>
              <a href={site.linkedinUrl} target="_blank" rel="noreferrer" tabIndex={open ? 0 : -1}>
                LinkedIn ↗
              </a>
              <a href={site.resumeUrl} download tabIndex={open ? 0 : -1}>
                {ui.tiltedMenu.cvLabel}
              </a>
            </div>
          </div>
        </div>
      </div>
    </aside>
  );
}
