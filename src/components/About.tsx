import { Fragment, useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { facts, paths, person } from '../data/site.ts';

gsap.registerPlugin(ScrollTrigger);

/** 2000 -> "2,000" (no Intl, so server and browser always print the same text). */
const withCommas = (n: number) => String(n).replace(/\B(?=(\d{3})+(?!\d))/g, ',');

/** Splits a line into word spans so the scroll animation can colour them one by one. */
const RevealWords = ({ text, gold }: { text: string; gold: boolean }) => {
  const words = text.split(' ');
  return (
    <>
      {words.map((word, index) => (
        <Fragment key={`${word}-${index}`}>
          <span className="about-reveal-word inline-block" data-gold={gold ? 'true' : 'false'}>
            {word}
          </span>
          {index < words.length - 1 ? ' ' : null}
        </Fragment>
      ))}
    </>
  );
};

/**
 * Three milestones. `value` is the number that counts up on scroll; the real
 * number is always in the HTML, so crawlers and no-JS readers see it too.
 */
const milestones = [
  {
    label: `At ${facts.networkStartAge}`,
    value: facts.networkMembers,
    unit: '',
    text: `members in the network marketing franchise he grew before starting ${person.company}.`,
  },
  {
    label: `Since ${facts.foundedYear}`,
    value: facts.brands,
    unit: '',
    text: `brands served by a team of ${facts.teamSize}+ across ${facts.states.length} Indian states.`,
  },
  {
    label: 'Today',
    value: 10,
    unit: 'K',
    text: `students mentored as a public speaker at ${facts.institutionsSpoken}+ institutions.`,
  },
];

export const About = () => {
  const containerRef = useRef<HTMLElement>(null);
  const headingRef = useRef<HTMLHeadingElement>(null);
  const copyRef = useRef<HTMLDivElement>(null);
  const photoRef = useRef<HTMLElement>(null);
  const statsRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!containerRef.current) return;

    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReducedMotion) return;

    const ctx = gsap.context(() => {
      const mm = gsap.matchMedia();
      const words = headingRef.current?.querySelectorAll<HTMLElement>('.about-reveal-word');

      // Heading: words light up from grey to white / gold as you scroll (desktop),
      // or one after another when it enters the screen (mobile).
      if (words && words.length) {
        gsap.set(words, { color: '#707070' });

        mm.add('(min-width: 768px)', () => {
          const tl = gsap.timeline({
            scrollTrigger: {
              trigger: headingRef.current,
              start: 'top 82%',
              end: 'bottom 45%',
              scrub: 0.6,
            },
          });
          words.forEach((word, index) => {
            tl.to(
              word,
              { color: word.dataset.gold === 'true' ? '#D6A11F' : '#F5F3EE', duration: 1, ease: 'power1.out' },
              index * 0.45
            );
          });
        });

        mm.add('(max-width: 767px)', () => {
          words.forEach((word, index) => {
            gsap.to(word, {
              color: word.dataset.gold === 'true' ? '#D6A11F' : '#F5F3EE',
              duration: 0.5,
              delay: index * 0.08,
              ease: 'power2.out',
              scrollTrigger: { trigger: headingRef.current, start: 'top 85%', once: true },
            });
          });
        });
      }

      // Label, paragraph and buttons rise in one by one.
      if (copyRef.current) {
        const items = copyRef.current.querySelectorAll<HTMLElement>('[data-rise]');
        gsap.fromTo(
          items,
          { opacity: 0, y: 22 },
          {
            opacity: 1,
            y: 0,
            duration: 0.8,
            stagger: 0.12,
            ease: 'power3.out',
            scrollTrigger: { trigger: copyRef.current, start: 'top 82%', once: true },
          }
        );
      }

      // Photo: unveils from the top, settles from a slight zoom, then drifts gently as you scroll.
      if (photoRef.current) {
        const frame = photoRef.current.querySelector<HTMLElement>('.about-photo-frame');
        const drift = photoRef.current.querySelector<HTMLElement>('.about-photo-drift');
        const img = photoRef.current.querySelector<HTMLElement>('.about-photo-img');
        const caption = photoRef.current.querySelector<HTMLElement>('.about-photo-caption');

        if (frame && img) {
          const reveal = gsap.timeline({
            scrollTrigger: { trigger: photoRef.current, start: 'top 85%', once: true },
          });
          reveal
            .fromTo(frame, { clipPath: 'inset(0 0 100% 0)' }, { clipPath: 'inset(0 0 0% 0)', duration: 1.3, ease: 'power3.inOut' })
            .fromTo(img, { scale: 1.18 }, { scale: 1, duration: 1.8, ease: 'power3.out' }, 0);
          if (caption) {
            reveal.fromTo(caption, { opacity: 0, y: 10 }, { opacity: 1, y: 0, duration: 0.7, ease: 'power2.out' }, 0.9);
          }
        }

        mm.add('(min-width: 768px)', () => {
          if (!drift) return;
          gsap.fromTo(
            drift,
            { yPercent: -4 },
            {
              yPercent: 4,
              ease: 'none',
              scrollTrigger: { trigger: photoRef.current, start: 'top bottom', end: 'bottom top', scrub: true },
            }
          );
        });
      }

      // Stats: the top line draws across, columns rise, numbers count up from 0.
      if (statsRef.current) {
        const root = statsRef.current;
        const line = root.querySelector<HTMLElement>('.about-stats-line');
        const cols = gsap.utils.toArray<HTMLElement>('.about-stat', root);
        const counters = gsap.utils.toArray<HTMLElement>('.about-count', root);

        gsap.set(cols, { opacity: 0, y: 26 });
        counters.forEach((el) => {
          el.textContent = '0';
        });
        if (line) gsap.set(line, { scaleX: 0, transformOrigin: 'left center' });

        let played = false;
        const play = () => {
          if (played) return;
          played = true;

          if (line) gsap.to(line, { scaleX: 1, duration: 1.4, ease: 'power3.out' });
          gsap.to(cols, { opacity: 1, y: 0, duration: 0.9, stagger: 0.15, ease: 'power3.out' });

          counters.forEach((el, index) => {
            const target = Number(el.dataset.count ?? 0);
            const state = { value: 0 };
            gsap.to(state, {
              value: target,
              duration: 2,
              delay: 0.25 + index * 0.15,
              ease: 'power2.out',
              onUpdate: () => {
                el.textContent = withCommas(Math.round(state.value));
              },
              onComplete: () => {
                el.textContent = withCommas(target);
              },
            });
          });
        };

        ScrollTrigger.create({ trigger: root, start: 'top 88%', onEnter: play, onEnterBack: play });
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
      <div className="w-full max-w-[1920px] mx-auto px-6 md:px-16 pt-16 sm:pt-24 lg:pt-28 pb-16 sm:pb-24 lg:pb-28">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-20 items-center">
          {/* Left: the question people search for, and its answer */}
          <div ref={copyRef} className="lg:col-span-7">
            <p
              data-rise
              className="font-sans text-gold-primary text-xs sm:text-sm uppercase tracking-[0.28em] font-medium mb-6 sm:mb-7"
            >
              About
            </p>

            <h2
              ref={headingRef}
              className="font-sans font-bold normal-case text-[clamp(30px,4.5vw,68px)] tracking-tight leading-[1.1] mb-7 sm:mb-9"
            >
              <span className="block text-white-primary normal-case xl:whitespace-nowrap">
                <RevealWords text="Meet" gold={false} />
              </span>
              <span className="block text-gold-primary italic font-normal sm:font-medium normal-case xl:whitespace-nowrap">
                <RevealWords text={person.name} gold />
              </span>
            </h2>

            <p
              data-rise
              className="font-sans max-w-[620px] text-white-primary/80 text-base sm:text-lg md:text-[19px] font-light leading-[1.7] mb-8 sm:mb-10"
            >
              <strong className="font-medium text-white-primary">{person.name}</strong> is the {person.jobTitle} of{' '}
              {person.company}, a digital marketing and technology agency in {person.city}, {person.region}. He began in
              network marketing at {facts.networkStartAge}, co-founded {person.company} in {facts.foundedYear}, and today
              also speaks at {facts.institutionsSpoken}+ institutions and mentors young entrepreneurs.
            </p>

            <div data-rise className="flex flex-wrap items-center gap-x-10 gap-y-4">
              <a
                href={paths.about}
                className="group inline-block font-sans text-sm sm:text-base font-medium text-gold-primary py-2 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold-primary focus-visible:ring-offset-2 focus-visible:ring-offset-black-deep"
                data-cursor="interactable"
              >
                <span className="relative inline-block pb-1">
                  Read the full profile
                  <span className="absolute left-0 bottom-0 h-px w-0 bg-gold-primary transition-all duration-300 ease-out group-hover:w-full group-focus-visible:w-full" />
                </span>
              </a>
              <a
                href="#contact"
                className="group inline-block font-sans text-sm sm:text-base font-medium text-white-primary/80 transition-colors duration-300 hover:text-white-primary py-2 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold-primary focus-visible:ring-offset-2 focus-visible:ring-offset-black-deep"
                data-cursor="interactable"
              >
                <span className="relative inline-block pb-1">
                  Get in touch
                  <span className="absolute left-0 bottom-0 h-px w-0 bg-gold-primary transition-all duration-300 ease-out group-hover:w-full group-focus-visible:w-full" />
                </span>
              </a>
            </div>
          </div>

          {/* Right: the photo */}
          <figure ref={photoRef} className="lg:col-span-5 m-0">
            <div className="about-photo-frame group relative aspect-[11/10] overflow-hidden bg-black-deep">
              <div className="about-photo-drift absolute inset-x-0 -inset-y-[6%]">
                <img
                  src="/kaushal-banginwar-profile.webp"
                  width={1035}
                  height={941}
                  alt={`${person.name}, ${person.jobTitle} of ${person.company}`}
                  loading="lazy"
                  decoding="async"
                  className="about-photo-img block h-full w-full object-cover transition-transform duration-[900ms] ease-out group-hover:scale-[1.04]"
                />
              </div>
            </div>
            <figcaption className="about-photo-caption mt-3.5 font-sans text-sm text-grey-secondary">
              {person.name}, {person.jobTitle}, {person.company}.
            </figcaption>
          </figure>
        </div>

        {/* Three milestones */}
        <div ref={statsRef} className="relative mt-16 sm:mt-24 lg:mt-28">
          <div aria-hidden="true" className="about-stats-line absolute top-0 left-0 right-0 h-px bg-white-primary/15" />
          <div className="grid grid-cols-1 md:grid-cols-3">
            {milestones.map((item) => (
              <article
                key={item.label}
                className="about-stat pt-8 pb-8 md:pb-0 md:pt-10 md:pr-10 md:pl-10 first:md:pl-0 last:md:pr-0 border-t border-white-primary/15 first:border-t-0 md:border-t-0 md:border-l md:border-white-primary/15 first:md:border-l-0"
              >
                <p className="font-sans text-[11px] sm:text-xs text-grey-secondary uppercase tracking-[0.24em] font-medium mb-3.5">{item.label}</p>
                <div className="font-display text-5xl sm:text-6xl lg:text-[72px] text-white-primary leading-none mb-3.5 flex items-baseline">
                  <span className="about-count" data-count={item.value}>
                    {withCommas(item.value)}
                  </span>
                  {item.unit ? <span>{item.unit}</span> : null}
                  <span className="text-gold-primary ml-1">+</span>
                </div>
                <p className="font-sans text-[15px] sm:text-base font-light leading-relaxed text-white-primary/70 max-w-[340px]">
                  {item.text}
                </p>
              </article>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};