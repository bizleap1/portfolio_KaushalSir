import { email, paths, person, social } from '../data/site.ts';
import { normalizePath } from '../seo/routes.ts';
import { scrollToSection, scrollToTop } from '../hooks/useSmoothScroll.ts';

export const Footer = () => {
  // Navigation aligned with the shared navbar configuration
  const navLinks = [
    { name: 'About', href: paths.about },
    { name: 'Work', href: paths.caseStudies },
    { name: 'Speaking', href: paths.speaking },
    { name: 'Ventures', href: paths.ventures },
    { name: 'Contact', href: '/#contact' },
  ];

  const handleLinkClick = (e: React.MouseEvent<HTMLAnchorElement>, href: string) => {
    if (e.metaKey || e.ctrlKey || e.shiftKey || e.altKey || e.button !== 0) {
      return;
    }

    if (href.startsWith('/#') || href.startsWith('#')) {
      const hash = href.startsWith('/#') ? href.slice(1) : href;
      const isHomePage = typeof window !== 'undefined' && normalizePath(window.location.pathname) === '/';

      const targetOnThisPage = typeof document !== 'undefined' && Boolean(document.querySelector(hash));

      if (isHomePage || targetOnThisPage) {
        e.preventDefault();
        if (window.location.hash !== hash) {
          window.history.pushState(null, '', hash);
        }
        scrollToSection(hash);
      }
    }
  };

  const handleWordmarkClick = (e: React.MouseEvent<HTMLAnchorElement>) => {
    if (e.metaKey || e.ctrlKey || e.shiftKey || e.altKey || e.button !== 0) {
      return;
    }
    const isHomePage = typeof window !== 'undefined' && normalizePath(window.location.pathname) === '/';
    if (isHomePage) {
      e.preventDefault();
      if (window.location.hash) {
        window.history.pushState(null, '', '/');
      }
      scrollToTop();
    }
  };

  return (
    <footer className="bg-black-deep relative overflow-hidden">
      <div className="absolute top-0 left-0 right-0 h-[1px] bg-gradient-to-r from-transparent via-gold-primary/30 to-transparent" />

      <div className="max-w-[1920px] mx-auto px-6 md:px-12 py-10 flex flex-col items-center">
        {/* Wordmark */}
        <a
          href="/"
          onClick={handleWordmarkClick}
          className="font-display text-[7vw] sm:text-4xl md:text-[6vw] lg:text-[80px] leading-none text-white-primary tracking-widest mb-10 text-center transition-colors duration-500 hover:text-gold-primary uppercase block focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold-primary rounded-sm"
          data-cursor="interactable"
          aria-label="Kaushal Banginwar – Home"
        >
          {person.name}
        </a>

        {/* Primary Navigation Aligned with Navbar */}
        <nav aria-label="Footer" className="flex flex-wrap justify-center gap-6 sm:gap-10 md:gap-16 mb-8">
          {navLinks.map((item) => (
            <a
              key={item.name}
              href={item.href}
              onClick={(e) => handleLinkClick(e, item.href)}
              className="font-sans text-xs font-semibold uppercase tracking-widest text-grey-secondary hover:text-gold-primary transition-colors duration-300 focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-gold-primary rounded-sm py-1"
              data-cursor="interactable"
            >
              {item.name}
            </a>
          ))}
          <a
            href={social.bizleap}
            target="_blank"
            rel="me noopener noreferrer"
            className="font-sans text-xs font-semibold uppercase tracking-widest text-grey-secondary hover:text-gold-primary transition-colors duration-300 focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-gold-primary rounded-sm py-1"
            data-cursor="interactable"
          >
            Bizleap ↗
          </a>
        </nav>

        {/* Social Icons */}
        <div className="flex items-center gap-6 mb-16">
          {[
            {
              label: 'Instagram',
              link: social.instagram,
              icon: (
                <svg className="w-5 h-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
                  <rect x="2" y="2" width="20" height="20" rx="5" ry="5"></rect>
                  <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"></path>
                  <line x1="17.5" y1="6.5" x2="17.51" y2="6.5"></line>
                </svg>
              ),
            },
            {
              label: 'LinkedIn',
              link: social.linkedin,
              icon: (
                <svg className="w-5 h-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z"></path>
                  <rect x="2" y="9" width="4" height="12"></rect>
                  <circle cx="4" cy="4" r="2"></circle>
                </svg>
              ),
            },
            {
              label: 'Email',
              link: `mailto:${email}`,
              icon: (
                <svg className="w-5 h-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z"></path>
                  <polyline points="22,6 12,13 2,6"></polyline>
                </svg>
              ),
            },
          ].map((item) => (
            <a
              key={item.label}
              href={item.link}
              {...(item.link.startsWith('http') ? { rel: 'me noopener' } : {})}
              className="text-grey-muted hover:text-gold-primary transition-all duration-300 hover:scale-110 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold-primary rounded-full p-1"
              data-cursor="interactable"
              aria-label={item.label}
            >
              {item.icon}
            </a>
          ))}
        </div>

        {/* Back to Top */}
        <div className="w-full flex justify-end items-center pt-8 border-t border-white-primary/5">
          <button
            onClick={() => scrollToTop()}
            className="font-sans text-[10px] text-grey-muted tracking-widest uppercase hover:text-gold-primary transition-colors duration-300 focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-gold-primary rounded-sm py-1"
            data-cursor="interactable"
          >
            Back to Top
          </button>
        </div>
      </div>
    </footer>
  );
};