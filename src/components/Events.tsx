import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { events, speakingPhoto } from '../data/events.ts';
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

            {/* Mobile-only photograph (heading and intro first, then photo, then themes and link) */}
            <figure ref={mobileImageWrapRef} className="block lg:hidden my-4 sm:my-6 m-0">
              <div className="relative aspect-[4/5] min-h-[360px] sm:min-h-[420px] w-full overflow-hidden bg-black-secondary">
                <img
                  src={speakingPhoto.src}
                  alt={speakingPhoto.alt}
                  width={speakingPhoto.width}
                  height={speakingPhoto.height}
                  loading="lazy"
                  decoding="async"
                  className="w-full h-full object-cover object-[center_20%] brightness-[1.06] contrast-[1.05]"
                />
              </div>
              <figcaption className="mt-3 font-sans text-[11px] uppercase tracking-wider text-grey-secondary">
                Keynote Speaker · {facts.institutionsSpoken}+ Institutions
              </figcaption>
            </figure>

            {/* Talks: where he has spoken, the topic and his role */}
            <div ref={topicsRef} className="mb-8 sm:mb-10 border-t border-white-primary/15">
              {events.map((event) => (
                <a
                  key={event.id}
                  href={paths.speaking}
                  data-cursor="interactable"
                  className="group relative flex items-center justify-between gap-6 py-5 sm:py-6 border-b border-white-primary/15 outline-none focus-visible:ring-2 focus-visible:ring-gold-primary"
                >
                  <div>
                    <h3 className="font-sans text-lg sm:text-2xl font-semibold tracking-tight text-white-primary mb-1 transition-colors duration-300 group-hover:text-gold-primary">
                      {event.title}
                    </h3>
                    <p className="font-sans text-sm sm:text-[15px] text-grey-secondary">{event.topic}</p>
                  </div>
                  <span className="shrink-0 text-right font-sans text-[10px] sm:text-[11px] uppercase tracking-[0.2em] text-grey-secondary transition-colors duration-300 group-hover:text-white-primary">
                    {event.role}
                  </span>
                  <span
                    aria-hidden="true"
                    className="absolute left-0 -bottom-px h-px w-0 bg-gold-primary transition-all duration-500 ease-out group-hover:w-full"
                  />
                </a>
              ))}
            </div>

            {/* Link to the full speaking page */}
            <div ref={ctaRef}>
              <a
                href={paths.speaking}
                data-cursor="interactable"
                className="group inline-block font-sans text-xs font-semibold uppercase tracking-[0.25em] text-gold-primary py-3 outline-none focus-visible:ring-2 focus-visible:ring-gold-primary focus-visible:ring-offset-2 focus-visible:ring-offset-black-deep"
              >
                <span className="relative inline-block pb-1">
                  Explore Speaking
                  <span className="absolute left-0 bottom-0 h-px w-0 bg-gold-primary transition-all duration-300 ease-out group-hover:w-full group-focus-visible:w-full" />
                </span>
              </a>
            </div>

          </div>

          {/* Right Column (45%): desktop photograph with light parallax */}
          <div className="hidden lg:block lg:col-span-5">
            <figure ref={desktopImageWrapRef} className="m-0">
              <div className="group relative w-full aspect-[4/5] max-h-[620px] overflow-hidden bg-black-secondary">
                <img
                  ref={desktopImageRef}
                  src={speakingPhoto.src}
                  alt={speakingPhoto.alt}
                  width={speakingPhoto.width}
                  height={speakingPhoto.height}
                  loading="lazy"
                  decoding="async"
                  className="w-full h-[112%] -mt-[6%] object-cover object-[center_20%] brightness-[1.06] contrast-[1.05] transition-transform duration-700 ease-out group-hover:scale-[1.04] will-change-transform"
                />
              </div>
              <figcaption className="mt-3.5 font-sans text-[11px] uppercase tracking-wider text-grey-secondary">
                Keynote Speaker · {facts.institutionsSpoken}+ Institutions
              </figcaption>
            </figure>
          </div>

        </div>
      </div>
    </section>
  );
};