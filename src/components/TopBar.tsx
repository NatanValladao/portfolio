import type { RefObject } from 'react';
import type { PortfolioContent } from '../data/portfolio';
import type { Locale, RouteKey } from '../lib/router';
import { routeToPath } from '../lib/router';
import { BrandMark } from './BrandMark';

interface TopBarProps {
  route: RouteKey;
  locale: Locale;
  content: PortfolioContent;
  brtClock: string;
  menuOpen: boolean;
  onNavigate: (route: RouteKey) => void;
  onChangeLocale: (locale: Locale) => void;
  onOpenDrawer: () => void;
  onOpenMenu: () => void;
  menuBtnRef: RefObject<HTMLButtonElement | null>;
  drawerBtnRef: RefObject<HTMLButtonElement | null>;
}

export function TopBar({
  route,
  locale,
  content,
  brtClock,
  menuOpen,
  onNavigate,
  onChangeLocale,
  onOpenDrawer,
  onOpenMenu,
  menuBtnRef,
  drawerBtnRef,
}: TopBarProps) {
  const { site, routes, ui } = content;

  return (
    <header className="topbar" data-route={route}>
      <div className="topbar-inner">
        <a
          href={routeToPath('home', locale)}
          className="brand-btn"
          aria-label={ui.topBar.brandAriaLabel}
          onClick={(e) => {
            e.preventDefault();
            onNavigate('home');
          }}
        >
          <BrandMark size={26} />
          <span>{site.name}</span>
        </a>

        <div className="topbar-context">
          <span>{site.role}</span>
          <span className="tabular">
            {ui.topBar.clockPrefix} {brtClock} BRT
          </span>
        </div>

        <nav className="center-nav" aria-label={ui.topBar.navAriaLabel}>
          {routes.map((item) => {
            const active = item.key === route;
            return (
              <a
                key={item.key}
                href={routeToPath(item.key, locale)}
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
          <div className="lang-toggle" role="group" aria-label={ui.topBar.langToggleAriaLabel}>
            <button
              type="button"
              className="lang-btn"
              aria-pressed={locale === 'en'}
              onClick={() => onChangeLocale('en')}
            >
              EN
            </button>
            <span className="lang-sep" aria-hidden="true" />
            <button
              type="button"
              className="lang-btn"
              aria-pressed={locale === 'pt'}
              onClick={() => onChangeLocale('pt')}
            >
              PT
            </button>
          </div>

          {route === 'home' ? (
            <button
              ref={drawerBtnRef}
              type="button"
              className="collab-btn"
              aria-haspopup="dialog"
              aria-controls="contact-drawer"
              onClick={onOpenDrawer}
            >
              <span>{ui.topBar.workWithMe}</span>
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
              <span>{ui.topBar.menu}</span>
              <span className="menu-trigger-sq" aria-hidden="true" />
            </button>
          )}
        </div>
      </div>
    </header>
  );
}
