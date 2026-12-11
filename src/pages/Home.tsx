import { useState, useEffect } from 'react';
import { useSmoothScroll, scrollToSection } from '../hooks/useSmoothScroll';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { Loader } from '../components/Loader';
import { Navbar } from '../components/Navbar';
import { Hero } from '../components/Hero';
import { About } from '../components/About';
import { WorkAndCaseStudies } from '../components/WorkAndCaseStudies';
import { Events } from '../components/Events';
import { Ventures } from '../components/Ventures';
import { Contact } from '../components/Contact';
import { Footer } from '../components/Footer';

export const Home = () => {
  // If user arrived with a hash target or prefers reduced motion, skip intro loader
  const [loading, setLoading] = useState(() => {
    if (typeof window !== 'undefined') {
      if (window.location.hash) return false;
      if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return false;
    }
    return true;
  });

  // The hero starts building itself while the opening overlay is still melting away.
  const [revealed, setRevealed] = useState(!loading);

  // Initialize Lenis smooth scrolling
  useSmoothScroll();

  useEffect(() => {
    // Prevent scrolling only while loader is visibly active
    if (loading) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = '';
      requestAnimationFrame(() => {
        window.dispatchEvent(new Event('resize'));
        ScrollTrigger.refresh();
      });
    }
  }, [loading]);

  // Support direct hash URLs, refresh, and browser back/forward
  useEffect(() => {
    if (loading) return;

    const handleHashNavigation = () => {
      if (typeof window !== 'undefined' && window.location.hash) {
        requestAnimationFrame(() => {
          scrollToSection(window.location.hash, false);
        });
      }
    };

    // Run on initial completion
    handleHashNavigation();

    // Trigger when layout and fonts settle
    if (typeof document !== 'undefined' && 'fonts' in document) {
      document.fonts.ready.then(() => {
        handleHashNavigation();
      });
    }

    window.addEventListener('hashchange', handleHashNavigation);
    window.addEventListener('popstate', handleHashNavigation);

    return () => {
      window.removeEventListener('hashchange', handleHashNavigation);
      window.removeEventListener('popstate', handleHashNavigation);
    };
  }, [loading]);

  return (
    <>
      {loading && (
        <Loader
          onReveal={() => setRevealed(true)}
          onComplete={() => {
            setRevealed(true);
            setLoading(false);
          }}
        />
      )}

      {/* Navbar is immediately available at the top for interaction */}
      <Navbar currentPath="/" />

      <div data-home-content className={`relative transition-opacity duration-700 bg-black-deep ${revealed ? 'opacity-100' : 'opacity-0'}`}>
        <main className="relative bg-black-deep">
          <Hero isReady={revealed} />
          <div className="relative z-10 w-full bg-black-deep">
            <About />
            <WorkAndCaseStudies />
            <Events />
            <Ventures />
            <Contact />
          </div>
        </main>

        <Footer />
      </div>
    </>
  );
};