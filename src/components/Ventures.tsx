import { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ventures } from '../data/ventures.ts';
import { paths } from '../data/site.ts';

gsap.registerPlugin(ScrollTrigger);

export const Ventures = () => {
  const containerRef = useRef<HTMLElement>(null);
  const [active, setActive] = useState(0);

  useEffect(() => {
    if (!containerRef.current) return;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

    const ctx = gsap.context(() => {
      gsap.fromTo(
        '.venture-head',
        { opacity: 0, y: 28 },
        {
          opacity: 1,
          y: 0,
          duration: 0.8,
          stagger: 0.1,
          ease: 'power3.out',
          scrollTrigger: { trigger: containerRef.current, start: 'top 80%', once: true },
        }
      );
      gsap.fromTo(
        '.venture-panel',
        { opacity: 0, y: 40 },
        {
          opacity: 1,
          y: 0,
          duration: 0.9,
          stagger: 0.1,
          ease: 'power3.out',
          scrollTrigger: { trigger: '.venture-row', start: 'top 88%', once: true },
        }
      );
    }, containerRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      ref={containerRef}
      id="ventures"
      className="relative overflow-hidden bg-black-deep px-6 md:px-16 pt-4 md:pt-8 pb-20 md:pb-28 scroll-mt-16 md:scroll-mt-[72px]"
    >
      <div className="mx-auto max-w-[1920px]">
        <div className="mb-10 md:mb-14 flex flex-col">
          <span className="venture-head mb-4 sm:mb-6 font-sans text-xs uppercase tracking-[0.3em] text-white-primary">
            Ventures
          </span>
          <h2 className="venture-head font-display text-5xl md:text-7xl xl:text-[90px] uppercase leading-none tracking-wide text-white-primary">
            Current <span className="text-gold-primary">Ecosystem</span>
          </h2>
        </div>

        {/* Panels: one is open, the others fold to a slim strip. Hover or focus opens another. */}
        <div className="venture-row flex flex-col gap-4 md:h-[560px] md:flex-row md:gap-3">
          {ventures.map((venture, index) => {
            const open = index === active;
            return (
              <article
                key={venture.id}
                tabIndex={0}
                onMouseEnter={() => setActive(index)}
                onFocus={() => setActive(index)}
                style={{ flexGrow: open ? 4.6 : 1 }}
                className="venture-panel group relative min-h-[260px] overflow-hidden border border-white-primary/10 bg-[#0b0b0b] outline-none transition-[flex-grow] duration-[800ms] ease-[cubic-bezier(0.22,1,0.36,1)] focus-visible:ring-2 focus-visible:ring-gold-primary md:basis-0 md:min-h-0"
              >
                {venture.image ? (
                  <>
                    <img
                      src={venture.image}
                      alt={`${venture.title} – ${venture.type}`}
                      width={venture.imageWidth}
                      height={venture.imageHeight}
                      style={{ objectPosition: venture.imagePosition }}
                      loading="lazy"
                      decoding="async"
                      className={`absolute inset-0 h-full w-full object-cover transition-all duration-700 ${open ? 'opacity-100 grayscale-0' : venture.imageIsGraphic ? 'md:opacity-0' : 'md:opacity-50 md:grayscale'}`}
                    />
                    <div
                      aria-hidden="true"
                      className="absolute inset-0"
                      style={{
                        background:
                          'linear-gradient(to top, rgba(5,5,5,0.97) 0%, rgba(5,5,5,0.9) 26%, rgba(5,5,5,0.55) 48%, rgba(5,5,5,0.12) 70%, transparent 85%)',
                      }}
                    />
                  </>
                ) : null}

                {/* Gold hairline on the open panel */}
                <span
                  aria-hidden="true"
                  className={`absolute left-0 top-0 h-px bg-gold-primary transition-all duration-[800ms] ease-out ${open ? 'w-full' : 'w-0'}`}
                />

                <span className="absolute left-6 top-6 font-sans text-[13px] text-grey-secondary">
                  {String(index + 1).padStart(2, '0')}
                </span>

                {/* Folded strip: the name written upright (desktop only) */}
                <span
                  aria-hidden="true"
                  className={`absolute bottom-7 left-6 hidden font-sans text-xl font-semibold tracking-tight text-white-primary transition-opacity duration-500 md:block [writing-mode:vertical-rl] rotate-180 ${open ? 'opacity-0' : 'opacity-100'}`}
                >
                  {venture.title}
                </span>

                {/* Open content (always in the HTML; faded out when folded on desktop) */}
                <div
                  className={`absolute inset-x-6 bottom-6 md:inset-x-9 md:bottom-9 transition-opacity duration-500 ${open ? 'md:opacity-100 md:delay-200' : 'md:opacity-0 md:pointer-events-none'}`}
                >
                  <p className="mb-4 font-sans text-[11px] uppercase tracking-[0.25em] text-gold-primary">{venture.type}</p>
                  <h3 className={`font-display text-4xl leading-none text-white-primary md:text-6xl xl:text-[72px] ${venture.titleIsLogo ? 'sr-only' : 'mb-4'}`}>
                    {venture.title}
                  </h3>
                  <p style={{ textShadow: '0 1px 12px rgba(0,0,0,0.6)' }} className="max-w-md font-sans text-sm md:text-[17px] font-light leading-relaxed text-white-primary/90">
                    {venture.desc}
                  </p>
                </div>
              </article>
            );
          })}
        </div>

        <div className="mt-10 md:mt-12">
          <a
            href={paths.ventures}
            data-cursor="interactable"
            className="group inline-block py-3 font-sans text-xs font-semibold uppercase tracking-[0.25em] text-gold-primary outline-none focus-visible:ring-2 focus-visible:ring-gold-primary focus-visible:ring-offset-2 focus-visible:ring-offset-black-deep"
          >
            <span className="relative inline-block pb-1">
              View all ventures
              <span className="absolute bottom-0 left-0 h-px w-0 bg-gold-primary transition-all duration-300 ease-out group-hover:w-full group-focus-visible:w-full" />
            </span>
          </a>
        </div>
      </div>
    </section>
  );
};