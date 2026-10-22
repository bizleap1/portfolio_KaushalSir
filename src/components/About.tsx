import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { facts, paths, person } from '../data/site.ts';

gsap.registerPlugin(ScrollTrigger);

export const About = () => {
  const containerRef = useRef<HTMLElement>(null);
  const topSectionRef = useRef<HTMLDivElement>(null);
  const eyebrowRef = useRef<HTMLDivElement>(null);
  const headingRef = useRef<HTMLHeadingElement>(null);
  const bioRef = useRef<HTMLDivElement>(null);
  const statsRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!containerRef.current || !topSectionRef.current) return;

    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReducedMotion) return;

    const ctx = gsap.context(() => {
      const mm = gsap.matchMedia();

      // Desktop: Scroll-linked progressive color illumination from muted grey to off-white & gold
      mm.add('(min-width: 768px)', () => {
        const words = headingRef.current?.querySelectorAll<HTMLElement>('.about-reveal-word');
        if (!words || !words.length) return;

        // Initially, all heading words appear in readable muted grey
        words.forEach((word) => {
          gsap.set(word, { color: '#707070' });
        });

        const tl = gsap.timeline({
          scrollTrigger: {
            trigger: headingRef.current,
            start: 'top 82%',
            end: 'bottom 45%',
            scrub: 0.6,
          },
        });

        words.forEach((word, index) => {
          const isGold = word.dataset.gold === 'true';
          const targetColor = isGold ? '#D6A11F' : '#F5F3EE';
          tl.to(
            word,
            {
              color: targetColor,
              duration: 1,
              ease: 'power1.out',
            },
            index * 0.45
          );
        });
      });

      // Mobile: Simple one-time reveal on entry (no scroll pin or lock)
      mm.add('(max-width: 767px)', () => {
        const words = headingRef.current?.querySelectorAll<HTMLElement>('.about-reveal-word');
        if (!words || !words.length) return;

        words.forEach((word) => {
          gsap.set(word, { color: '#707070' });
        });

        words.forEach((word, index) => {
          const isGold = word.dataset.gold === 'true';
          const targetColor = isGold ? '#D6A11F' : '#F5F3EE';
          gsap.to(word, {
            color: targetColor,
            duration: 0.5,
            delay: index * 0.08,
            ease: 'power2.out',
            scrollTrigger: {
              trigger: headingRef.current,
              start: 'top 85%',
              once: true,
            },
          });
        });
      });

      // Subtle entrance animation for supporting elements
      if (eyebrowRef.current) {
        gsap.fromTo(
          eyebrowRef.current,
          { opacity: 0, y: 16 },
          {
            opacity: 1,
            y: 0,
            duration: 0.6,
            ease: 'power2.out',
            scrollTrigger: {
              trigger: topSectionRef.current,
              start: 'top 80%',
              once: true,
            },
          }
        );
      }

      if (bioRef.current) {
        gsap.fromTo(
          bioRef.current,
          { opacity: 0, y: 20 },
          {
            opacity: 1,
            y: 0,
            duration: 0.7,
            ease: 'power2.out',
            scrollTrigger: {
              trigger: bioRef.current,
              start: 'top 88%',
              once: true,
            },
          }
        );
      }

      if (statsRef.current) {
        gsap.fromTo(
          statsRef.current,
          { opacity: 0, y: 24 },
          {
            opacity: 1,
            y: 0,
            duration: 0.8,
            ease: 'power2.out',
            scrollTrigger: {
              trigger: statsRef.current,
              start: 'top 92%',
              once: true,
            },
          }
        );
      }
    }, containerRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      ref={containerRef}
      id="about"
      className="bg-black-deep text-white-primary relative z-10 overflow-hidden border-t border-white-primary/10 scroll-mt-16 md:scroll-mt-[72px]"
      aria-label="About"
    >
      {/* Top About Section — Natural Editorial Layout */}
      <div
        ref={topSectionRef}
        className="w-full min-h-0 flex flex-col justify-center pt-16 sm:pt-20 lg:pt-24 pb-8 sm:pb-10 lg:pb-12 relative"
      >
        <div className="w-full max-w-[1920px] mx-auto px-6 md:px-16 flex flex-col">
          
          {/* Upper Hero Block: Eyebrow, Statement Heading, Bio & CTA */}
          <div className="flex flex-col items-start">
            {/* Eyebrow Label */}
            <div ref={eyebrowRef} className="mb-3 sm:mb-5">
              <span className="font-sans text-gold-primary text-xs sm:text-sm uppercase tracking-[0.28em] font-medium block">
                <span className="text-white-primary/80">About</span> {person.name}
              </span>
            </div>

            {/* Main Statement Heading: Large, 2-3 Lines with generous natural word spacing */}
            <h2
              ref={headingRef}
              className="font-sans font-bold normal-case text-[clamp(30px,4.5vw,68px)] tracking-tight leading-[1.14] mb-5 sm:mb-6 max-w-6xl"
            >
              {/* Line 1: Quote mark & "I didn’t just build businesses." */}
              <span className="block mb-1 sm:mb-2 text-white-primary normal-case lg:whitespace-nowrap">
                <span className="about-reveal-word text-gold-primary mr-1.5 inline-block select-none font-serif" data-gold="true" aria-hidden="true">
                  “
                </span>
                <span className="about-reveal-word inline-block" data-gold="false">I</span>{' '}
                <span className="about-reveal-word inline-block" data-gold="false">didn’t</span>{' '}
                <span className="about-reveal-word inline-block" data-gold="false">just</span>{' '}
                <span className="about-reveal-word inline-block" data-gold="false">build</span>{' '}
                <span className="about-reveal-word inline-block" data-gold="false">businesses.</span>
              </span>

              {/* Line 2: "I built a philosophy." in Gold Italic with Balanced Closing Quote */}
              <span className="block text-gold-primary italic font-normal sm:font-medium normal-case lg:whitespace-nowrap">
                <span className="about-reveal-word inline-block" data-gold="true">I</span>{' '}
                <span className="about-reveal-word inline-block" data-gold="true">built</span>{' '}
                <span className="about-reveal-word inline-block" data-gold="true">a</span>{' '}
                <span className="about-reveal-word inline-block" data-gold="true">philosophy.</span>
                <span
                  className="about-reveal-word text-gold-primary ml-0.5 sm:ml-1 inline-block select-none font-serif not-italic relative top-[0.14em]"
                  data-gold="true"
                  aria-hidden="true"
                >
                  ”
                </span>
              </span>
            </h2>

            {/* Concise Bio & Read Full Profile CTA */}
            <div ref={bioRef} className="flex flex-col items-start max-w-2xl">
              <p className="font-sans text-white-primary/90 text-sm sm:text-base md:text-[17px] font-light leading-relaxed mb-4 sm:mb-5">
                <strong className="font-semibold text-white-primary">{person.name}</strong> is the {person.jobTitle} of {person.company}, a digital marketing and technology agency in {person.city}, {person.region}. Founded in {facts.foundedYear}, {person.company} works with brands across India.
              </p>

              {/* Read Full Profile Link with Minimal Gold Underline on Hover Only */}
              <div>
                <a
                  href={paths.about}
                  className="group inline-block text-gold-primary font-sans text-sm sm:text-base font-medium transition-colors duration-[190ms] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold-primary focus-visible:ring-offset-2 focus-visible:ring-offset-black-deep rounded-sm py-1"
                  data-cursor="interactable"
                >
                  <span className="relative inline-block">
                    Read Full Profile
                    <span className="absolute left-0 -bottom-1 w-0 h-[1.5px] bg-gold-primary transition-all duration-[200ms] ease-out group-hover:w-full group-focus-visible:w-full" />
                  </span>
                </a>
              </div>
            </div>
          </div>

          {/* Lower Statistics Block: Divided by Subtle Gold Lines */}
          <div ref={statsRef} className="w-full mt-8 sm:mt-10 lg:mt-12">
            {/* 3 Equal Columns */}
            <div className="grid grid-cols-1 sm:grid-cols-3 divide-y sm:divide-y-0 sm:divide-x divide-gold-primary/20 w-full">
              {/* Team Members */}
              <div className="flex flex-col items-start pb-5 sm:pb-0 sm:pr-8 lg:pr-12">
                <div className="font-display text-4xl sm:text-5xl lg:text-[58px] text-white-primary leading-none mb-2.5 sm:mb-3 flex items-baseline">
                  <span>{facts.teamSize}</span>
                  <span className="text-gold-primary ml-1">+</span>
                </div>
                <span className="font-sans text-[11px] sm:text-xs text-grey-secondary uppercase tracking-[0.24em] font-medium">
                  Team Members
                </span>
              </div>

              {/* Brands Served (Resolved from single source of truth: 350+) */}
              <div className="flex flex-col items-start py-5 sm:py-0 sm:px-8 lg:px-12">
                <div className="font-display text-4xl sm:text-5xl lg:text-[58px] text-white-primary leading-none mb-2.5 sm:mb-3 flex items-baseline">
                  <span>{facts.brands}</span>
                  <span className="text-gold-primary ml-1">+</span>
                </div>
                <span className="font-sans text-[11px] sm:text-xs text-grey-secondary uppercase tracking-[0.24em] font-medium">
                  Brands
                </span>
              </div>

              {/* Students Mentored */}
              <div className="flex flex-col items-start pt-5 sm:pt-0 sm:pl-8 lg:pl-12">
                <div className="font-display text-4xl sm:text-5xl lg:text-[58px] text-white-primary leading-none mb-2.5 sm:mb-3 flex items-baseline">
                  <span>10K</span>
                  <span className="text-gold-primary ml-1">+</span>
                </div>
                <span className="font-sans text-[11px] sm:text-xs text-grey-secondary uppercase tracking-[0.24em] font-medium">
                  Students Mentored
                </span>
              </div>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
};

