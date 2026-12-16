import type { RefObject } from 'react';
import { ROUTE_LIST, SITE } from '../data/portfolio';
import type { RouteKey } from '../lib/router';
import { routeToPath } from '../lib/router';
import { BrandMark } from './BrandMark';

interface TopBarProps {
  route: RouteKey;
  brtClock: string;
  menuOpen: boolean;
  onNavigate: (route: RouteKey) => void;
  onOpenDrawer: () => void;
  onOpenMenu: () => void;
  menuBtnRef: RefObject<HTMLButtonElement | null>;
  drawerBtnRef: RefObject<HTMLButtonElement | null>;
}

export function TopBar({
  route,
  brtClock,
  menuOpen,
  onNavigate,
  onOpenDrawer,
  onOpenMenu,
  menuBtnRef,
  drawerBtnRef,
}: TopBarProps) {
  return (
    <header className="topbar" data-route={route}>
      <div className="topbar-inner">
        <a
          href={routeToPath('home')}
          className="brand-btn"
          aria-label="Natan Valladão Home"
          onClick={(e) => {
            e.preventDefault();
            onNavigate('home');
          }}
        >
          <BrandMark size={26} />
          <span>{SITE.name}</span>
        </a>

        <div className="topbar-context">
          <span>{SITE.role}</span>
          <span className="tabular">Brazil {brtClock} BRT</span>
        </div>

        <nav className="center-nav" aria-label="Sections">
          {ROUTE_LIST.map((item) => {
            const active = item.key === route;
            return (
              <a
                key={item.key}
                href={routeToPath(item.key)}
                className="nav-item"
                aria-current={active ? 'page' : undefined}
                onClick={(e) => {
                  e.preventDefault();
                  onNavigate(item.key);
                }}
              >
                {item.label}
                <span className="nav-dots" aria-hidden="true">
                  <span className="nav-dot-a" />
                  <span className="nav-dot-b" />
                </span>
              </a>
            );
          })}
        </nav>

        <div className="topbar-right">
          {route === 'home' ? (
            <button
              ref={drawerBtnRef}
              type="button"
              className="collab-btn"
              aria-haspopup="dialog"
              aria-controls="contact-drawer"
              onClick={onOpenDrawer}
            >
              <span>Let&apos;s Talk</span>
              <span className="collab-circle" aria-hidden="true">
                <svg width="13" height="13" viewBox="0 0 14 14" fill="none">
                  <path
                    d="M3 11L11 3M11 3H5M11 3V9"
                    stroke="currentColor"
                    strokeWidth="1.7"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                </svg>
              </span>
            </button>
          ) : (
            <button
              ref={menuBtnRef}
              type="button"
              className="menu-trigger"
              aria-expanded={menuOpen}
              aria-controls="menu-workbench"
              onClick={(e) => {
                e.stopPropagation();
                onOpenMenu();
              }}
            >
              <span>Menu</span>
              <span className="menu-trigger-sq" aria-hidden="true" />
            </button>
          )}
        </div>
      </div>
    </header>
  );
}
