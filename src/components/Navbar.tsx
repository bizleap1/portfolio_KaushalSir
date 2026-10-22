import { useState, useEffect, useRef, useCallback } from 'react';
import { motion, useScroll, useMotionValueEvent, AnimatePresence } from 'framer-motion';
import { sharedNav, wordmarkItem, type NavItem } from '../data/nav.ts';
import { paths, person } from '../data/site.ts';
import { normalizePath } from '../seo/routes.ts';
import { scrollToSection, scrollToTop } from '../hooks/useSmoothScroll.ts';

interface NavbarProps {
  /** Optional override for active route detection (e.g. from PageShell or SSR) */
  currentPath?: string;
  /** Optional nav items override (defaults to sharedNav) */
  items?: NavItem[];
  /** Transition delay in seconds (default 0 for immediate availability) */
  introDelay?: number;
}

const MOBILE_NAV_ITEMS = [
  { name: 'K.B', href: '/' },
  { name: 'ABOUT', href: '#about' },
  { name: 'MY WORK', href: '#work' },
  { name: 'CASE STUDY', href: paths.caseStudies },
  { name: 'EVENTS', href: '#events' },
  { name: 'VENTURES', href: '/#ventures' },
] as const;

export const Navbar = ({
  currentPath,
  items = sharedNav,
  introDelay = 0,
}: NavbarProps) => {
  const { scrollY } = useScroll();
  const [isScrolled, setIsScrolled] = useState<boolean>(() => {
    if (typeof window !== 'undefined') {
      return window.scrollY > 60;
    }
    return false;
  });
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [prefersReducedMotion, setPrefersReducedMotion] = useState(false);

  const [currentPathname, setCurrentPathname] = useState<string>(() => {
    if (typeof window === 'undefined') {
      return currentPath ? normalizePath(currentPath) : '/';
    }
    return normalizePath(window.location.pathname);
  });

  // Active link href indicator (highlights actual page route e.g. '/about/', not sections on scroll)
  const [activeHref, setActiveHref] = useState<string>(() => {
    if (typeof window === 'undefined') {
      return currentPath ? normalizePath(currentPath) : '/';
    }
    return currentPath ? normalizePath(currentPath) : normalizePath(window.location.pathname);
  });

  const menuButtonRef = useRef<HTMLButtonElement>(null);
  const firstMenuLinkRef = useRef<HTMLAnchorElement>(null);
  const originalOverflowRef = useRef<string>('');

  // Track scroll position for header compaction (~60px threshold)
  useMotionValueEvent(scrollY, 'change', (latest) => {
    setIsScrolled(latest > 60);
  });

  const isHomePage = currentPathname === '/';
  const isHeroTransparent = isHomePage && !isScrolled && !isMobileMenuOpen;

  // Check reduced motion preference
  useEffect(() => {
    if (typeof window === 'undefined') return;
    const mql = window.matchMedia('(prefers-reduced-motion: reduce)');
    setPrefersReducedMotion(mql.matches);
    const handler = (e: MediaQueryListEvent) => setPrefersReducedMotion(e.matches);
    mql.addEventListener('change', handler);
    return () => mql.removeEventListener('change', handler);
  }, []);

  // Update active route across page navigation
  useEffect(() => {
    if (typeof window === 'undefined') return;

    const updateActiveState = () => {
      const path = normalizePath(window.location.pathname);
      setCurrentPathname(path);
      setActiveHref(path);
    };

    updateActiveState();

    window.addEventListener('popstate', updateActiveState);

    return () => {
      window.removeEventListener('popstate', updateActiveState);
    };
  }, [currentPath]);

  // Handle body scroll locking and focus management for mobile menu
  useEffect(() => {
    if (typeof document === 'undefined') return;

    if (isMobileMenuOpen) {
      const originalOverflow = document.body.style.overflow;
      originalOverflowRef.current = originalOverflow;
      document.body.style.overflow = 'hidden';

      const menuButton = menuButtonRef.current;
      const firstLink = firstMenuLinkRef.current;

      const focusTimer = setTimeout(() => {
        firstLink?.focus();
      }, 50);

      const handleKeyDown = (e: KeyboardEvent) => {
        if (e.key === 'Escape') {
          setIsMobileMenuOpen(false);
        }
      };

      window.addEventListener('keydown', handleKeyDown);

      return () => {
        clearTimeout(focusTimer);
        window.removeEventListener('keydown', handleKeyDown);
        document.body.style.overflow = originalOverflow;
        menuButton?.focus();
      };
    } else {
      document.body.style.overflow = originalOverflowRef.current;
    }
  }, [isMobileMenuOpen]);

  // Navigation click handler
  const handleNavClick = useCallback(
    (e: React.MouseEvent<HTMLAnchorElement>, href: string) => {
      if (e.metaKey || e.ctrlKey || e.shiftKey || e.altKey || e.button !== 0) {
        return;
      }

      if (href.startsWith('/#') || href.startsWith('#')) {
        const hash = href.startsWith('/#') ? href.slice(1) : href;
        const isHome = typeof window !== 'undefined' && normalizePath(window.location.pathname) === '/';

        if (isHome) {
          e.preventDefault();
          if (window.location.hash !== hash) {
            window.history.pushState(null, '', hash);
          }
          scrollToSection(hash);
        }
      }
    },
    []
  );

  // Wordmark click handler
  const handleWordmarkClick = useCallback((e: React.MouseEvent<HTMLAnchorElement>) => {
    if (e.metaKey || e.ctrlKey || e.shiftKey || e.altKey || e.button !== 0) {
      return;
    }
    const isHome = typeof window !== 'undefined' && normalizePath(window.location.pathname) === '/';
    if (isHome) {
      e.preventDefault();
      if (window.location.hash) {
        window.history.pushState(null, '', '/');
      }
      scrollToTop();
      setActiveHref('/');
    }
  }, []);

  const isMobileItemActive = (itemHref: string, itemName: string) => {
    if (itemName === 'K.B') {
      return activeHref === '/';
    }
    if (itemName === 'ABOUT') {
      return activeHref === paths.about;
    }
    if (itemName === 'MY WORK' || itemName === 'CASE STUDY') {
      return activeHref === paths.caseStudies;
    }
    if (itemName === 'EVENTS') {
      return activeHref === paths.speaking;
    }
    if (itemName === 'VENTURES') {
      return false;
    }
    return activeHref === itemHref;
  };

  return (
    <>
      <motion.header
        className={`fixed top-0 left-0 right-0 z-50 flex items-center justify-center ${
          prefersReducedMotion ? 'transition-none' : 'transition-all duration-200 ease-out motion-reduce:transition-none'
        } ${
          isScrolled && !isMobileMenuOpen
            ? 'h-14 md:h-[60px] py-2 md:py-2.5'
            : 'h-16 md:h-[72px] py-3.5 md:py-4'
        } ${
          isHeroTransparent
            ? 'bg-transparent border-b border-transparent shadow-none'
            : isScrolled || isMobileMenuOpen
            ? 'bg-black-deep/95 backdrop-blur-md border-b border-white-primary/10 shadow-sm'
            : 'bg-black-deep/90 backdrop-blur-sm border-b border-white-primary/10'
        }`}
        initial={prefersReducedMotion ? { y: 0, opacity: 1 } : { y: -15, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: prefersReducedMotion ? 0 : 0.2, ease: 'easeOut', delay: introDelay }}
      >
        <div className="w-full max-w-[1920px] mx-auto px-6 md:px-16 flex items-center justify-between">
          {/* Left: Responsive Brand Wordmark ("Kaushal Banginwar" on desktop, "K.B" on mobile) */}
          <a
            href={wordmarkItem.href}
            onClick={handleWordmarkClick}
            className="font-sans font-medium text-[18px] md:text-[20px] lg:text-[22px] text-white-primary hover:text-gold-primary transition-colors duration-200 select-none tracking-normal focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-gold-primary rounded-sm"
            data-cursor="interactable"
            aria-label="Kaushal Banginwar — Home"
          >
            <span className="hidden sm:inline">{person.name}</span>
            <span className="sm:hidden">{wordmarkItem.name}</span>
          </a>

          {/* Right: Regular Text Navigation Links with Restrained Gold Underline */}
          <nav
            aria-label="Primary"
            className="hidden lg:flex items-center gap-7 lg:gap-8 xl:gap-10"
          >
            {items.map((item) => {
              const isActive = activeHref === item.href;
              return (
                <a
                  key={item.name}
                  href={item.href}
                  onClick={(e) => handleNavClick(e, item.href)}
                  aria-current={isActive ? 'page' : undefined}
                  className={`group relative font-sans text-[13px] md:text-[14px] font-medium uppercase tracking-[0.16em] transition-colors duration-200 py-1 ${
                    isActive ? 'text-gold-primary' : 'text-white-primary/80 hover:text-gold-primary'
                  } focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-gold-primary rounded-sm`}
                  data-cursor="interactable"
                >
                  {item.name}
                  {/* Restrained Gold Hover & Active Underline */}
                  <span
                    className={`absolute -bottom-1 left-0 h-[1.5px] bg-gold-primary transition-all duration-200 ${
                      isActive ? 'w-full' : 'w-0 group-hover:w-full'
                    }`}
                  />
                </a>
              );
            })}
          </nav>

          {/* Mobile 2-Line Hamburger Button (Matching 2nd Screenshot) */}
          <button
            ref={menuButtonRef}
            className="lg:hidden w-10 h-10 flex flex-col justify-center items-end gap-1.5 z-[60] text-white-primary hover:text-gold-primary focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-gold-primary rounded-md transition-colors duration-200"
            data-cursor="interactable"
            aria-label={isMobileMenuOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={isMobileMenuOpen}
            aria-controls="mobile-navigation"
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
          >
            <span
              className={`h-[1.5px] bg-current transition-all duration-300 ease-in-out ${
                isMobileMenuOpen ? 'w-5 rotate-45 translate-y-[3.5px]' : 'w-5'
              }`}
            />
            <span
              className={`h-[1.5px] bg-current transition-all duration-300 ease-in-out ${
                isMobileMenuOpen ? 'w-5 -rotate-45 -translate-y-[4px]' : 'w-3.5'
              }`}
            />
          </button>
        </div>
      </motion.header>

      {/* Mobile Menu Overlay matching original Anton design with K.B on top */}
      <AnimatePresence>
        {isMobileMenuOpen && (
          <motion.div
            id="mobile-navigation"
            role="dialog"
            aria-modal="true"
            aria-label="Mobile Navigation"
            initial={prefersReducedMotion ? { opacity: 1 } : { opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={prefersReducedMotion ? { opacity: 0 } : { opacity: 0 }}
            transition={{ duration: prefersReducedMotion ? 0 : 0.2 }}
            className="fixed inset-0 z-50 bg-black-deep/98 backdrop-blur-xl flex flex-col items-center justify-center px-6 lg:hidden"
          >
            {/* Top-Right Close Button (✕) */}
            <div className="absolute top-3.5 right-6 sm:top-4 sm:right-8">
              <button
                type="button"
                onClick={() => setIsMobileMenuOpen(false)}
                className="w-10 h-10 flex items-center justify-center text-white-primary hover:text-gold-primary focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-gold-primary rounded-sm transition-colors duration-200"
                aria-label="Close navigation menu"
                data-cursor="interactable"
              >
                <svg
                  className="w-5 h-5"
                  fill="none"
                  viewBox="0 0 24 24"
                  stroke="currentColor"
                  strokeWidth={1.5}
                  aria-hidden="true"
                >
                  <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
                </svg>
              </button>
            </div>

            {/* Centered Navigation Links with bold Anton font */}
            <nav
              aria-label="Mobile Primary"
              className="flex flex-col items-center gap-7 sm:gap-8"
            >
              {MOBILE_NAV_ITEMS.map((item, i) => {
                const isActive = isMobileItemActive(item.href, item.name);
                return (
                  <motion.a
                    key={item.name}
                    href={item.href}
                    ref={i === 0 ? firstMenuLinkRef : undefined}
                    aria-current={isActive ? 'page' : undefined}
                    className={`font-display text-3xl sm:text-4xl uppercase tracking-widest transition-colors duration-200 ${
                      isActive
                        ? 'text-gold-primary'
                        : 'text-white-primary hover:text-gold-primary'
                    } focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-gold-primary rounded-sm`}
                    onClick={(e) => {
                      setIsMobileMenuOpen(false);
                      if (item.name === 'K.B') {
                        handleWordmarkClick(e);
                      } else {
                        handleNavClick(e, item.href);
                      }
                    }}
                    initial={prefersReducedMotion ? { opacity: 1, y: 0 } : { opacity: 0, y: 16 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{
                      duration: prefersReducedMotion ? 0 : 0.25,
                      delay: prefersReducedMotion ? 0 : 0.04 * i,
                    }}
                    data-cursor="interactable"
                  >
                    {item.name}
                  </motion.a>
                );
              })}
            </nav>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
};
