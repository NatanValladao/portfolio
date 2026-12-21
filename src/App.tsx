import { useEffect, useRef, useState } from 'react';
import { getPortfolioContent } from './data/portfolio';
import { computeSpreadTargets } from './lib/physics';
import { parseLocation, routeToPath, type Locale, type RouteKey } from './lib/router';
import { prefersReducedMotion, usePageLenis } from './lib/useLenis';
import { AboutView } from './components/AboutView';
import { ContactDrawer } from './components/ContactDrawer';
import { CraftView } from './components/CraftView';
import { CurtainTransition, type TransitionRequest } from './components/CurtainTransition';
import { ExperienceView } from './components/ExperienceView';
import { FloatingPill } from './components/FloatingPill';
import { LightboxModal } from './components/LightboxModal';
import { PixelTrailCanvas } from './components/PixelTrailCanvas';
import { Preloader } from './components/Preloader';
import { PrinterCaseStudy } from './components/PrinterCaseStudy';
import { StackedPhysicsDeck } from './components/StackedPhysicsDeck';
import { TiltedMenu } from './components/TiltedMenu';
import { TopBar } from './components/TopBar';

// Re-export pure physics helper so Vite tree-shaking preserves shared expectations
export { computeSpreadTargets };

interface AppProps {
  initialRoute?: RouteKey;
  initialLocale?: Locale;
}

function getBrtClock(): string {
  try {
    return new Intl.DateTimeFormat('en-GB', {
      timeZone: 'America/Sao_Paulo',
      hour: '2-digit',
      minute: '2-digit',
      hour12: false,
    }).format(new Date());
  } catch {
    return '--:--';
  }
}

export function App({ initialRoute, initialLocale }: AppProps) {
  const [route, setRoute] = useState<RouteKey>(() => {
    if (initialRoute) return initialRoute;
    if (typeof window !== 'undefined') return parseLocation(window.location.pathname).route;
    return 'home';
  });

  const [locale, setLocale] = useState<Locale>(() => {
    if (initialLocale) return initialLocale;
    if (typeof window !== 'undefined') return parseLocation(window.location.pathname).locale;
    return 'en';
  });

  const localeRef = useRef<Locale>(locale);
  localeRef.current = locale;

  const content = getPortfolioContent(locale);

  const [isDesktop, setIsDesktop] = useState(false);
  const [reducedMotion, setReducedMotion] = useState(false);
  const [brtClock, setBrtClock] = useState('--:--');
  const [menuOpen, setMenuOpen] = useState(false);
  const [drawerOpen, setDrawerOpen] = useState(false);
  const [lightbox, setLightbox] = useState<{ src: string; caption: string } | null>(null);
  const [pillStatus, setPillStatus] = useState<string | null>(null);

  const [transitionRequest, setTransitionRequest] = useState<TransitionRequest | null>(null);

  const menuBtnRef = useRef<HTMLButtonElement | null>(null);
  const drawerBtnRef = useRef<HTMLButtonElement | null>(null);
  const transitionIdRef = useRef(0);
  const transitionLockRef = useRef(false);

  // Compute responsive + reduced motion capability on client mount
  useEffect(() => {
    if (typeof window === 'undefined' || !window.matchMedia) return;
    const mqDesktop = window.matchMedia('(min-width: 1024px)');
    const mqReduced = window.matchMedia('(prefers-reduced-motion: reduce)');

    const sync = () => {
      setIsDesktop(mqDesktop.matches);
      setReducedMotion(mqReduced.matches);
    };
    sync();

    mqDesktop.addEventListener('change', sync);
    mqReduced.addEventListener('change', sync);
    return () => {
      mqDesktop.removeEventListener('change', sync);
      mqReduced.removeEventListener('change', sync);
    };
  }, []);

  // Live Brazil clock
  useEffect(() => {
    setBrtClock(getBrtClock());
    const id = window.setInterval(() => setBrtClock(getBrtClock()), 30000);
    return () => window.clearInterval(id);
  }, []);

  // Browser back/forward
  useEffect(() => {
    if (typeof window === 'undefined') return;
    const onPopState = () => {
      const next = parseLocation(window.location.pathname);
      setMenuOpen(false);
      setDrawerOpen(false);
      setLightbox(null);
      setRoute(next.route);
      setLocale(next.locale);
    };
    window.addEventListener('popstate', onPopState);
    return () => window.removeEventListener('popstate', onPopState);
  }, []);

  // Sync document lang & metadata on route or locale change
  useEffect(() => {
    if (typeof document === 'undefined') return;
    const meta = content.routeMap[route];
    document.documentElement.lang = content.site.htmlLang;
    document.title = meta.pageTitle;
    const desc = document.querySelector('meta[name="description"]');
    if (desc) desc.setAttribute('content', meta.description);
  }, [route, locale, content]);

  // Body state attributes for tilted sheet menu & desktop printer scrolljack lock
  const isPrinterRoute = route === 'dito' || route === 'vip';
  const printerMode: 'scrolljack' | 'sticky-runway' | 'static' = reducedMotion
    ? 'static'
    : isDesktop
      ? 'scrolljack'
      : 'sticky-runway';
  const desktopPrinterScrolljack = isDesktop && !reducedMotion && isPrinterRoute;

  useEffect(() => {
    if (typeof document === 'undefined') return;
    document.body.setAttribute('data-menu', menuOpen ? 'open' : 'closed');
  }, [menuOpen]);

  useEffect(() => {
    if (typeof document === 'undefined') return;
    document.body.setAttribute('data-scrolljack', desktopPrinterScrolljack ? 'true' : 'false');
    return () => {
      document.body.setAttribute('data-scrolljack', 'false');
    };
  }, [desktopPrinterScrolljack]);

  // Single native Lenis instance only on natively scrollable views (never when virtual printer owns scroll)
  const useNativeLenis = !desktopPrinterScrolljack && (route === 'experience' || route === 'about' || !isDesktop);
  usePageLenis(useNativeLenis, menuOpen || drawerOpen || Boolean(lightbox));

  // Escape key closes active modal overlays
  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key !== 'Escape') return;
      if (lightbox) {
        setLightbox(null);
      } else if (drawerOpen) {
        setDrawerOpen(false);
        drawerBtnRef.current?.focus();
      } else if (menuOpen) {
        setMenuOpen(false);
        menuBtnRef.current?.focus();
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [lightbox, drawerOpen, menuOpen]);

  async function handleCopyEmail(customMessage?: string) {
    try {
      await navigator.clipboard.writeText(content.site.email);
    } catch {
      // Clipboard may be blocked in headless test environments
    }
    setPillStatus(customMessage ?? content.ui.home.copiedEmailFull);
    window.setTimeout(() => setPillStatus(null), 1900);
  }

  function handleToggleLocale(nextLocale: Locale) {
    if (nextLocale === locale) return;
    setLocale(nextLocale);
    setPillStatus(null);
    if (typeof window !== 'undefined') {
      const nextPath = routeToPath(route, nextLocale);
      if (window.location.pathname !== nextPath) {
        window.history.pushState(null, '', nextPath);
      }
    }
  }

  function commitRoute(next: RouteKey) {
    setRoute(next);
    setDrawerOpen(false);
    setLightbox(null);
    if (typeof window !== 'undefined') {
      const nextPath = routeToPath(next, localeRef.current);
      if (window.location.pathname !== nextPath) {
        window.history.pushState(null, '', nextPath);
      }
      window.scrollTo(0, 0);
    }
  }

  function navigateTo(next: RouteKey, originRect?: DOMRect) {
    setMenuOpen(false);
    if (next === route || transitionLockRef.current) return;

    if (prefersReducedMotion()) {
      commitRoute(next);
      return;
    }

    transitionLockRef.current = true;
    transitionIdRef.current += 1;
    setTransitionRequest({
      id: transitionIdRef.current,
      target: content.routeMap[next],
      originRect: originRect
        ? {
            left: originRect.left,
            top: originRect.top,
            width: originRect.width,
            height: originRect.height,
          }
        : null,
    });
  }

  return (
    <>
      <Preloader />

      <TiltedMenu
        open={menuOpen}
        route={route}
        locale={locale}
        content={content}
        brtClock={brtClock}
        onClose={() => {
          setMenuOpen(false);
          menuBtnRef.current?.focus();
        }}
        onNavigate={navigateTo}
      />

      <div
        className="page-shell"
        onClick={() => {
          if (menuOpen) {
            setMenuOpen(false);
            menuBtnRef.current?.focus();
          }
        }}
      >
        <TopBar
          route={route}
          locale={locale}
          content={content}
          brtClock={brtClock}
          menuOpen={menuOpen}
          onNavigate={navigateTo}
          onChangeLocale={handleToggleLocale}
          onOpenDrawer={() => setDrawerOpen(true)}
          onOpenMenu={() => setMenuOpen(true)}
          menuBtnRef={menuBtnRef}
          drawerBtnRef={drawerBtnRef}
        />

        {route === 'home' && (
          <main className="home-stage">
              <PixelTrailCanvas active={route === 'home'} />
              <div className="home-arc" aria-hidden="true" />

              <div className="home-upper">
                <p className="intro-blurb">{content.ui.home.introBlurb}</p>

                <div className="social-strip" aria-label={content.ui.home.linksAriaLabel}>
                  <a
                    className="social-link"
                    href={content.site.githubUrl}
                    target="_blank"
                    rel="noreferrer"
                    title="GitHub"
                    aria-label="GitHub"
                  >
                    <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor">
                      <path d="M12 2C6.477 2 2 6.484 2 12.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.53 1.032 1.53 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0 1 12 6.844a9.59 9.59 0 0 1 2.504.337c1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.202 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.943.359.309.678.92.678 1.855 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.019 10.019 0 0 0 22 12.017C22 6.484 17.522 2 12 2Z" />
                    </svg>
                  </a>
                  <a
                    className="social-link"
                    href={content.site.linkedinUrl}
                    target="_blank"
                    rel="noreferrer"
                    title="LinkedIn"
                    aria-label="LinkedIn"
                  >
                    <svg width="15" height="15" viewBox="0 0 24 24" fill="currentColor">
                      <path d="M19 3a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h14m-.5 15.5v-5.3a3.26 3.26 0 0 0-3.26-3.26c-.85 0-1.84.52-2.28 1.3v-1.11h-2.79v8.37h2.79v-4.93c0-.77.62-1.4 1.39-1.4a1.4 1.4 0 0 1 1.4 1.4v4.93h2.75M6.88 8.56a1.68 1.68 0 0 0 1.68-1.68c0-.93-.75-1.69-1.68-1.69a1.69 1.69 0 0 0-1.69 1.69c0 .93.76 1.68 1.69 1.68m1.39 9.94v-8.37H5.5v8.37h2.77Z" />
                    </svg>
                  </a>
                  <button
                    type="button"
                    className="social-link"
                    title={content.ui.home.copyEmailTitle}
                    aria-label={content.ui.home.copyEmailAria}
                    onClick={() => handleCopyEmail(content.ui.home.copiedEmailShort)}
                  >
                    <svg
                      width="16"
                      height="16"
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="1.8"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    >
                      <rect x="3" y="5" width="18" height="14" rx="2" />
                      <path d="m3 7 9 6 9-6" />
                    </svg>
                  </button>
                  <a
                    className="social-link"
                    href={content.site.ditoUrl}
                    target="_blank"
                    rel="noreferrer"
                    title={content.ui.home.ditoLiveTitle}
                    aria-label={content.ui.home.ditoLiveAria}
                  >
                    <svg
                      width="15"
                      height="15"
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="1.8"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    >
                      <circle cx="12" cy="12" r="9" />
                      <path d="M3.6 9h16.8M3.6 15h16.8M12 3a14.5 14.5 0 0 0 0 18M12 3a14.5 14.5 0 0 1 0 18" />
                    </svg>
                  </a>
                  <a
                    className="social-link"
                    href={content.site.resumeUrl}
                    download
                    title={content.ui.home.resumeTitle}
                    aria-label={content.ui.home.resumeAria}
                  >
                    <svg
                      width="15"
                      height="15"
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="1.8"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    >
                      <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z" />
                      <path d="M14 2v6h6M12 18v-6M9 15l3 3 3-3" />
                    </svg>
                  </a>
                </div>
              </div>

              <div className="home-headline-wrap">
                <h1 className="home-h1">
                  <span className="title-setup">{content.ui.home.h1Setup}</span>
                  <br />
                  {content.ui.home.h1Main}<span className="title-dot">.</span>
                </h1>
              </div>

              <StackedPhysicsDeck
                active={route === 'home'}
                cards={content.deckCards}
                ui={content.ui.deck}
                onNavigate={navigateTo}
              />
            </main>
        )}

        {route === 'dito' && (
          <PrinterCaseStudy
            study={content.caseStudies.dito}
            ui={content.ui.printer}
            active={route === 'dito'}
            mode={printerMode}
            modalOpen={menuOpen || drawerOpen || Boolean(lightbox)}
            onNavigate={navigateTo}
            onOpenLightbox={(src, caption) => setLightbox({ src, caption })}
          />
        )}

        {route === 'vip' && (
          <PrinterCaseStudy
            study={content.caseStudies.vip}
            ui={content.ui.printer}
            active={route === 'vip'}
            mode={printerMode}
            modalOpen={menuOpen || drawerOpen || Boolean(lightbox)}
            onNavigate={navigateTo}
            onOpenLightbox={(src, caption) => setLightbox({ src, caption })}
          />
        )}

        {route === 'craft' && <CraftView pillars={content.craftPillars} ui={content.ui.craft} />}

        {route === 'experience' && (
          <ExperienceView rows={content.experienceRows} ui={content.ui.experience} />
        )}

        {route === 'about' && (
          <AboutView
            site={content.site}
            ui={content.ui.about}
            brtClock={brtClock}
            onOpenContact={() => setDrawerOpen(true)}
          />
        )}
      </div>

      <ContactDrawer
        open={drawerOpen}
        site={content.site}
        ui={content.ui.contactDrawer}
        onClose={() => {
          setDrawerOpen(false);
          drawerBtnRef.current?.focus();
        }}
      />

      <FloatingPill
        site={content.site}
        ui={content.ui.floatingPill}
        externalStatus={pillStatus}
        onCopyEmail={() => handleCopyEmail()}
      />

      <LightboxModal
        src={lightbox?.src ?? null}
        caption={lightbox?.caption ?? ''}
        ui={content.ui.lightbox}
        onClose={() => setLightbox(null)}
      />

      <CurtainTransition
        request={transitionRequest}
        onCommitRoute={commitRoute}
        onComplete={() => {
          setTransitionRequest(null);
          transitionLockRef.current = false;
        }}
      />
    </>
  );
}
export default App;
