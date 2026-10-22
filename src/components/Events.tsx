import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { speakingPhoto } from '../data/events.ts';
import { facts, paths } from '../data/site.ts';

gsap.registerPlugin(ScrollTrigger);

export const Events = () => {
  const containerRef = useRef<HTMLElement>(null);
  const headingLinesRef = useRef<HTMLSpanElement[]>([]);
  const eyebrowRef = useRef<HTMLDivElement>(null);
  const introRef = useRef<HTMLParagraphElement>(null);
  const topicsRef = useRef<HTMLDivElement>(null);
  const ctaRef = useRef<HTMLDivElement>(null);
  const desktopImageWrapRef = useRef<HTMLDivElement>(null);
  const desktopImageRef = useRef<HTMLImageElement>(null);
  const mobileImageWrapRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    const ctx = gsap.context(() => {
      const headingLines = headingLinesRef.current.filter(Boolean);
      const textElements = [eyebrowRef.current, introRef.current, topicsRef.current, ctaRef.current].filter(Boolean);

      if (reduce) {
        gsap.set(headingLines, { y: '0%' });
        gsap.set(textElements, { opacity: 1, y: 0 });
        if (desktopImageWrapRef.current) gsap.set(desktopImageWrapRef.current, { opacity: 1, y: 0 });
        if (mobileImageWrapRef.current) gsap.set(mobileImageWrapRef.current, { opacity: 1, y: 0 });
        return;
      }

      // Initial state
      gsap.set(headingLines, { y: '110%' });
      gsap.set(textElements, { opacity: 0, y: 25 });
      if (desktopImageWrapRef.current) gsap.set(desktopImageWrapRef.current, { opacity: 0, y: 35 });
      if (mobileImageWrapRef.current) gsap.set(mobileImageWrapRef.current, { opacity: 0, y: 30 });

      // Trigger animation when the section enters 75% of viewport
      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: container,
          start: 'top 75%',
          once: true,
        },
      });

      // 1. Eyebrow fades in
      if (eyebrowRef.current) {
        tl.to(eyebrowRef.current, { opacity: 1, y: 0, duration: 0.5, ease: 'power2.out' }, 0);
      }

      // 2. Masked editorial heading reveals from bottom
      if (headingLines.length > 0) {
        tl.to(
          headingLines,
          {
            y: '0%',
            duration: 0.85,
            stagger: 0.12,
            ease: 'power3.out',
          },
          0.1
        );
      }

      // 3. Desktop & Mobile Image subtle fade-up entrance
      if (desktopImageWrapRef.current) {
        tl.to(desktopImageWrapRef.current, { opacity: 1, y: 0, duration: 0.85, ease: 'power2.out' }, 0.2);
      }
      if (mobileImageWrapRef.current) {
        tl.to(mobileImageWrapRef.current, { opacity: 1, y: 0, duration: 0.75, ease: 'power2.out' }, 0.2);
      }

      // 4. Intro text, topics and CTA button fade up smoothly
      const remainingText = [introRef.current, topicsRef.current, ctaRef.current].filter(Boolean);
      if (remainingText.length > 0) {
        tl.to(
          remainingText,
          {
            opacity: 1,
            y: 0,
            duration: 0.65,
            stagger: 0.1,
            ease: 'power2.out',
          },
          0.35
        );
      }

      // Subtle desktop-only light parallax (max 5%)
      const mm = gsap.matchMedia();
      mm.add('(min-width: 1024px)', () => {
        if (desktopImageRef.current) {
          gsap.to(desktopImageRef.current, {
            yPercent: 5,
            ease: 'none',
            scrollTrigger: {
              trigger: container,
              start: 'top bottom',
              end: 'bottom top',
              scrub: 0.6,
            },
          });
        }
      });
    }, container);

    return () => ctx.revert();
  }, []);

  return (
    <section
      ref={containerRef}
      id="events"
      aria-labelledby="speaking-editorial-heading"
      className="relative bg-black-deep px-4 sm:px-6 md:px-16 pt-6 sm:pt-8 md:pt-10 lg:pt-12 pb-16 sm:pb-20 md:pb-24 overflow-hidden"
    >
      <div className="max-w-[1920px] mx-auto w-full">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 sm:gap-12 lg:gap-16 items-center">
          
          {/* Left Column (55%): Large editorial heading, introduction, speaking themes, CTA */}
          <div className="lg:col-span-7 flex flex-col">
            
            {/* Eyebrow */}
            <div ref={eyebrowRef} className="mb-4 sm:mb-5">
              <span className="font-sans text-xs uppercase tracking-[0.3em] text-gold-primary font-medium block">
                Keynote Speaker &amp; Guest Lecturer
              </span>
            </div>

            {/* Large Masked Editorial Heading (Unchanged sizing & bold treatment) */}
            <h2
              id="speaking-editorial-heading"
              className="font-display text-4xl sm:text-5xl md:text-6xl xl:text-[76px] uppercase leading-[0.96] tracking-wide text-white-primary mb-6 sm:mb-8"
            >
              <span className="block overflow-hidden">
                <span
                  ref={(el) => {
                    if (el) headingLinesRef.current[0] = el;
                  }}
                  className="block will-change-transform"
                >
                  Beyond Business.
                </span>
              </span>
              <span className="block overflow-hidden">
                <span
                  ref={(el) => {
                    if (el) headingLinesRef.current[1] = el;
                  }}
                  className="block text-gold-primary will-change-transform"
                >
                  Beyond The Stage.
                </span>
              </span>
            </h2>

            {/* Concise Introduction (3-4 lines with verified institutions highlighted) */}
            <p
              ref={introRef}
              className="font-sans text-base sm:text-lg md:text-[19px] font-light leading-relaxed text-grey-secondary mb-6 sm:mb-8 max-w-2xl"
            >
              Kaushal has delivered keynotes and guest lectures at {facts.institutionsSpoken}+ institutions — including{' '}
              <strong className="text-white-primary font-medium">Amity University</strong>,{' '}
              <strong className="text-white-primary font-medium">Symbiosis International</strong>, and{' '}
              <strong className="text-white-primary font-medium">Raisoni Group</strong>. His sessions translate real agency execution and AI marketing strategies into actionable playbooks for student founders.
            </p>

            {/* Mobile-Only Photograph (Heading & Intro first, then Photo, then Themes & CTA) */}
            <div
              ref={mobileImageWrapRef}
              className="block lg:hidden my-4 sm:my-6 overflow-hidden rounded-lg border border-white-primary/15 bg-black-secondary shadow-[0_20px_50px_rgba(0,0,0,0.6)]"
            >
              <div className="relative aspect-[4/5] min-h-[360px] sm:min-h-[420px] w-full overflow-hidden">
                <img
                  src={speakingPhoto.src}
                  alt={speakingPhoto.alt}
                  width={speakingPhoto.width}
                  height={speakingPhoto.height}
                  loading="lazy"
                  decoding="async"
                  className="w-full h-full object-cover object-[center_20%] brightness-[1.06] contrast-[1.05]"
                />
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-x-0 bottom-0 h-32 bg-gradient-to-t from-black-deep/85 via-black-deep/30 to-transparent"
                />
                <div className="absolute bottom-4 left-4 right-4 z-10 flex items-center justify-between border-t border-white-primary/15 pt-2.5">
                  <span className="font-sans text-[11px] uppercase tracking-wider text-white-primary font-medium">
                    Keynote Speaker
                  </span>
                  <span className="font-sans text-[10px] uppercase tracking-widest text-gold-primary">
                    {facts.institutionsSpoken}+ Institutions
                  </span>
                </div>
              </div>
            </div>

            {/* Core Speaking Themes with High-Contrast Light Grey Descriptions */}
            <div ref={topicsRef} className="mb-8 sm:mb-10 pt-4 border-t border-white-primary/15">
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 sm:gap-6">
                <div>
                  <span className="block font-sans text-[11px] uppercase tracking-widest text-gold-primary font-semibold mb-1.5">
                    Theme 01
                  </span>
                  <h3 className="font-sans text-base sm:text-lg font-semibold text-white-primary mb-1">
                    Agency Scaling
                  </h3>
                  <p className="font-sans text-sm text-grey-secondary leading-relaxed font-normal">
                    From solo founder to building a {facts.teamSize}+ member digital team
                  </p>
                </div>
                <div>
                  <span className="block font-sans text-[11px] uppercase tracking-widest text-gold-primary font-semibold mb-1.5">
                    Theme 02
                  </span>
                  <h3 className="font-sans text-base sm:text-lg font-semibold text-white-primary mb-1">
                    AI in Marketing
                  </h3>
                  <p className="font-sans text-sm text-grey-secondary leading-relaxed font-normal">
                    Real-world AI toolsets and workflows for modern growth teams
                  </p>
                </div>
                <div>
                  <span className="block font-sans text-[11px] uppercase tracking-widest text-gold-primary font-semibold mb-1.5">
                    Theme 03
                  </span>
                  <h3 className="font-sans text-base sm:text-lg font-semibold text-white-primary mb-1">
                    Youth Leadership
                  </h3>
                  <p className="font-sans text-sm text-grey-secondary leading-relaxed font-normal">
                    Execution over theory: building scalable ventures from campus
                  </p>
                </div>
              </div>
            </div>

            {/* CTA Button */}
            <div ref={ctaRef}>
              <a
                href={paths.speaking}
                data-cursor="interactable"
                className="w-full max-w-[280px] sm:w-auto inline-flex items-center justify-center rounded-sm border border-gold-primary bg-transparent px-10 py-4 font-sans text-xs font-semibold uppercase tracking-[0.25em] text-gold-primary outline-none transition-colors duration-300 ease-out hover:bg-gold-primary hover:text-black-deep focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold-primary focus-visible:ring-offset-2 focus-visible:ring-offset-black-deep active:bg-gold-primary active:text-black-deep motion-reduce:transition-none"
              >
                Explore Speaking
              </a>
            </div>

          </div>

          {/* Right Column (45%): Desktop Photography with upper-body crop focus, brightness boost and light parallax */}
          <div className="hidden lg:block lg:col-span-5">
            <div
              ref={desktopImageWrapRef}
              className="group relative w-full aspect-[4/5] max-h-[620px] overflow-hidden rounded-lg border border-white-primary/15 bg-black-secondary shadow-[0_30px_70px_rgba(0,0,0,0.65)]"
            >
              <img
                ref={desktopImageRef}
                src={speakingPhoto.src}
                alt={speakingPhoto.alt}
                width={speakingPhoto.width}
                height={speakingPhoto.height}
                loading="lazy"
                decoding="async"
                className="w-full h-[112%] -mt-[6%] object-cover object-[center_20%] brightness-[1.06] contrast-[1.05] transition-transform duration-700 ease-out group-hover:scale-105 will-change-transform"
              />
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-x-0 bottom-0 h-36 bg-gradient-to-t from-black-deep/85 via-black-deep/30 to-transparent"
              />
              <div className="absolute bottom-5 left-6 right-6 z-10 flex items-center justify-between border-t border-white-primary/15 pt-3">
                <span className="font-sans text-[11px] uppercase tracking-wider text-white-primary font-medium">
                  Keynote Speaker
                </span>
                <span className="font-sans text-[10px] uppercase tracking-widest text-gold-primary">
                  {facts.institutionsSpoken}+ Institutions
                </span>
              </div>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
};
