import { useEffect, useLayoutEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { caseStudies } from '../data/caseStudies.ts';
import { paths } from '../data/site.ts';

gsap.registerPlugin(ScrollTrigger);

// SSR-safe layout effect (scripts/prerender.mjs renders this component on the server)
const useIsoLayoutEffect = typeof window !== 'undefined' ? useLayoutEffect : useEffect;

/**
 * Desktop animation plays ONCE when the section enters view:
 *   1. stack in the centre
 *   2. fan out into an overlapping collage
 *   3. settle into a 2x2 grid
 *
 * Mobile layout:
 *   Native single-column flow with responsive 4:5 cards, smooth bottom black gradient,
 *   crisp typography, zero horizontal overflow, and staggered fade-up reveal on scroll.
 */
type Box = { x: number; y: number; w: number; h: number; r: number; ry: number };

// Collage (step 2) for desktop. Numbers are fractions of the stage.
const COLLAGE_DESKTOP = [
  { x: -0.31, y: -0.04, w: 0.2, h: 0.55, r: -3 },
  { x: -0.02, y: 0.02, w: 0.26, h: 0.72, r: 0 },
  { x: 0.29, y: 0.08, w: 0.21, h: 0.56, r: 2.5 },
  { x: 0.16, y: -0.2, w: 0.16, h: 0.36, r: -1.5 },
];
const COLLAGE_Z = [2, 5, 3, 1];

const collageDesktop = (W: number, H: number): Box[] =>
  COLLAGE_DESKTOP.map((c) => ({
    x: c.x * W,
    y: c.y * H,
    w: c.w * W,
    h: c.h * H,
    r: c.r,
    ry: 0,
  }));

// Stack (step 1) for desktop: small pile in the centre.
const stackDesktop = (W: number, H: number, n: number): Box[] =>
  Array.from({ length: n }, (_, i) => ({
    x: i * 6 - 9,
    y: i * 5 - 8,
    w: W * 0.2,
    h: H * 0.5,
    r: 0,
    ry: i % 2 ? 78 : -78,
  }));

// Final layout (step 3) for desktop: 2 x 2 grid (2 rows of 2 cards).
const finalRowDesktop = (W: number, H: number, n: number): Box[] => {
  const gap = Math.min(48, W * 0.025);
  const cols = 2;
  const rows = Math.ceil(n / cols);
  const w = (W - gap * (cols - 1)) / cols;
  const h = (H - gap * (rows - 1)) / rows;
  return Array.from({ length: n }, (_, i) => {
    const col = i % cols;
    const row = Math.floor(i / cols);
    return {
      x: (col - (cols - 1) / 2) * (w + gap),
      y: (row - (rows - 1) / 2) * (h + gap),
      w,
      h,
      r: 0,
      ry: 0,
    };
  });
};

export const WorkAndCaseStudies = () => {
  const sectionRef = useRef<HTMLElement>(null);
  const stageRef = useRef<HTMLDivElement>(null);
  const desktopCardRefs = useRef<(HTMLAnchorElement | null)[]>([]);
  const mobileCardRefs = useRef<(HTMLAnchorElement | null)[]>([]);
  const headRef = useRef<HTMLDivElement>(null);
  const footRef = useRef<HTMLDivElement>(null);

  useIsoLayoutEffect(() => {
    const section = sectionRef.current;
    if (!section) return;

    const head = headRef.current?.querySelectorAll('[data-reveal]') ?? [];
    const foot = footRef.current?.querySelectorAll('[data-reveal]') ?? [];
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    const mm = gsap.matchMedia();

    // DESKTOP: Existing 3D interactive stack -> collage -> 2x2 grid (COMPLETELY UNCHANGED)
    mm.add('(min-width: 768px)', () => {
      const stage = stageRef.current;
      if (!stage) return;
      const cards = desktopCardRefs.current.filter(Boolean) as HTMLAnchorElement[];
      const n = cards.length;
      const size = () => ({ W: stage.clientWidth, H: stage.clientHeight });

      const pose = (box: Box[], i: number) => ({
        x: box[i].x,
        y: box[i].y,
        width: box[i].w,
        height: box[i].h,
        rotation: box[i].r,
        rotationY: box[i].ry,
      });

      gsap.set(cards, {
        xPercent: -50,
        yPercent: -50,
        transformPerspective: 1400,
        transformOrigin: '50% 50%',
        zIndex: (i: number) => COLLAGE_Z[i % COLLAGE_Z.length],
      });

      // Start state: blurry, flipped stack
      const s0 = () => {
        const { W, H } = size();
        return stackDesktop(W, H, n);
      };
      gsap.set(cards, {
        x: (i: number) => s0()[i].x,
        y: (i: number) => s0()[i].y,
        width: (i: number) => s0()[i].w,
        height: (i: number) => s0()[i].h,
        rotationY: (i: number) => s0()[i].ry,
        rotation: 0,
        scale: 0.55,
        opacity: 0,
        filter: 'blur(14px)',
      });
      gsap.set(head, { opacity: 0, y: 50, filter: 'blur(10px)' });
      gsap.set(foot, { opacity: 0, y: 40, filter: 'blur(8px)' });

      let done = false;

      const play = () => {
        const { W, H } = size();
        const c = collageDesktop(W, H);
        const f = finalRowDesktop(W, H, n);

        const tl = gsap.timeline({
          onComplete: () => {
            done = true;
            gsap.set(cards, { clearProps: 'filter' });
          },
        });

        tl.to(head, { opacity: 1, y: 0, filter: 'blur(0px)', duration: 0.6, stagger: 0.08, ease: 'power3.out' }, 0);

        // 1 + 2: stack appears and fans out into the collage
        tl.to(cards, { opacity: 1, duration: 0.25, stagger: 0.04, ease: 'none' }, 0.05);
        tl.to(
          cards,
          {
            x: (i: number) => c[i].x,
            y: (i: number) => c[i].y,
            width: (i: number) => c[i].w,
            height: (i: number) => c[i].h,
            rotation: (i: number) => c[i].r,
            rotationY: 0,
            scale: 1,
            filter: 'blur(0px)',
            duration: 0.9,
            stagger: 0.06,
            ease: 'expo.out',
          },
          0.1
        );

        // 3: settle into the final layout
        tl.to(
          cards,
          {
            x: (i: number) => f[i].x,
            y: (i: number) => f[i].y,
            width: (i: number) => f[i].w,
            height: (i: number) => f[i].h,
            rotation: (i: number) => f[i].r,
            rotationY: (i: number) => f[i].ry,
            duration: 0.85,
            stagger: 0.05,
            ease: 'power3.inOut',
          },
          '+=0.2'
        );
        tl.to(foot, { opacity: 1, y: 0, filter: 'blur(0px)', duration: 0.6, stagger: 0.1, ease: 'power3.out' }, '-=0.3');

        if (reduce) tl.progress(1);
      };

      const st = ScrollTrigger.create({
        trigger: section,
        start: 'top 65%',
        once: true,
        onEnter: play,
      });

      let raf = 0;
      const onResize = () => {
        if (!done) return;
        cancelAnimationFrame(raf);
        raf = requestAnimationFrame(() => {
          const { W, H } = size();
          const f = finalRowDesktop(W, H, n);
          cards.forEach((el, i) => gsap.set(el, pose(f, i)));
        });
      };
      window.addEventListener('resize', onResize);

      return () => {
        window.removeEventListener('resize', onResize);
        cancelAnimationFrame(raf);
        st.kill();
      };
    });

    // MOBILE: Clean single-column layout with subtle staggered fade-up reveal (no 3D, no scroll-locking)
    mm.add('(max-width: 767px)', () => {
      const cards = mobileCardRefs.current.filter(Boolean) as HTMLAnchorElement[];

      gsap.set(head, { opacity: 0, y: 25 });
      gsap.set(foot, { opacity: 0, y: 20 });
      gsap.set(cards, { opacity: 0, y: 30 });

      if (reduce) {
        gsap.set([head, foot, ...cards], { opacity: 1, y: 0 });
        return;
      }

      const headSt = ScrollTrigger.create({
        trigger: headRef.current,
        start: 'top 85%',
        once: true,
        onEnter: () => {
          gsap.to(head, { opacity: 1, y: 0, duration: 0.6, stagger: 0.08, ease: 'power2.out' });
        },
      });

      const cardSts = cards.map((card) =>
        ScrollTrigger.create({
          trigger: card,
          start: 'top 88%',
          once: true,
          onEnter: () => {
            gsap.to(card, {
              opacity: 1,
              y: 0,
              duration: 0.65,
              ease: 'power2.out',
            });
          },
        })
      );

      const footSt = ScrollTrigger.create({
        trigger: footRef.current,
        start: 'top 90%',
        once: true,
        onEnter: () => {
          gsap.to(foot, { opacity: 1, y: 0, duration: 0.5, ease: 'power2.out' });
        },
      });

      return () => {
        headSt.kill();
        footSt.kill();
        cardSts.forEach((st) => st.kill());
      };
    });

    return () => mm.revert();
  }, []);

  return (
    <section
      ref={sectionRef}
      id="work"
      className="relative overflow-hidden bg-black-deep px-4 sm:px-5 md:px-16 pb-14 md:pb-16 pt-8 sm:pt-10 md:pt-12"
    >
      <div className="mx-auto max-w-[1920px]">
        <div ref={headRef} className="mb-8 md:mb-14 flex flex-col">
          <span
            data-reveal
            className="mb-4 sm:mb-6 font-sans text-xs uppercase tracking-[0.3em] text-white-primary"
          >
            Work
          </span>
          <h2
            data-reveal
            className="font-display text-4xl sm:text-5xl md:text-7xl xl:text-[90px] uppercase leading-[0.95] tracking-wide text-white-primary"
          >
            Selected <span className="text-gold-primary">Case Studies</span>
          </h2>
        </div>

        {/* Mobile View: Premium single-column layout (md:hidden) */}
        <div className="flex flex-col gap-5 sm:gap-6 md:hidden">
          {caseStudies.map((study, i) => (
            <a
              key={`m-${study.id}`}
              ref={(el) => {
                mobileCardRefs.current[i] = el;
              }}
              href={`${paths.caseStudies}#${study.slug}`}
              data-cursor="interactable"
              className="group relative block w-full aspect-[4/5] min-h-[420px] overflow-hidden rounded-lg border border-white-primary/15 bg-black-secondary shadow-[0_20px_50px_rgba(0,0,0,0.6)] outline-none transition-transform duration-200 active:scale-[0.99] focus-visible:border-gold-primary"
            >
              <img
                src={study.image}
                alt={`${study.title} – ${study.category} case study by Bizleap`}
                width={study.imageWidth}
                height={study.imageHeight}
                loading="lazy"
                decoding="async"
                className="absolute inset-0 h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-105"
              />
              {/* Subtle top scrim for category tag legibility */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-x-0 top-0 h-20 bg-gradient-to-b from-black-deep/60 to-transparent"
              />
              {/* Strong, smooth bottom-to-top black gradient covering lower ~52% for text contrast */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-x-0 bottom-0 h-[52%] bg-gradient-to-t from-black-deep from-15% via-black-deep/90 via-60% to-transparent"
              />
              <div className="relative z-10 flex h-full flex-col justify-between p-5 sm:p-6">
                <span className="font-sans text-[10px] sm:text-xs font-semibold uppercase tracking-[0.25em] text-gold-primary">
                  {study.category}
                </span>
                <div>
                  <h3 className="mb-2 font-display normal-case tracking-normal text-[22px] sm:text-[26px] leading-tight text-white-primary transition-colors duration-300 group-hover:text-gold-primary">
                    {study.title}
                  </h3>
                  <p className="mb-3 font-sans text-[13px] sm:text-[14px] font-light leading-relaxed text-grey-secondary">
                    {study.shortDesc || study.desc}
                  </p>
                  <div className="flex items-center justify-between gap-2 border-t border-white-primary/15 pt-3">
                    <span className="truncate font-sans text-[10px] uppercase tracking-wider text-grey-secondary">
                      {study.tags.slice(0, 2).join(' · ')}
                    </span>
                    <span className="whitespace-nowrap font-sans text-[10px] sm:text-xs font-bold uppercase tracking-widest text-gold-primary transition-transform duration-300 group-hover:translate-x-1">
                      Explore case study →
                    </span>
                  </div>
                </div>
              </div>
            </a>
          ))}
        </div>

        {/* Desktop View: Interactive 3D collage stage (hidden md:block) */}
        <div
          ref={stageRef}
          className="relative mx-auto hidden md:block h-[960px] w-full max-w-[1800px]"
          style={{ perspective: 1600 }}
        >
          {caseStudies.map((study, i) => (
            <a
              key={`d-${study.id}`}
              ref={(el) => {
                desktopCardRefs.current[i] = el;
              }}
              href={`${paths.caseStudies}#${study.slug}`}
              data-cursor="interactable"
              className="group absolute left-1/2 top-1/2 block overflow-hidden rounded-lg border border-white-primary/15 bg-black-secondary shadow-[0_30px_80px_rgba(0,0,0,0.65)] outline-none will-change-transform focus-visible:border-gold-primary"
            >
              <img
                src={study.image}
                alt={`${study.title} – ${study.category} case study by Bizleap`}
                width={study.imageWidth}
                height={study.imageHeight}
                loading="lazy"
                decoding="async"
                className="absolute inset-0 h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-105"
              />
              {/* Subtle top scrim for category tag legibility */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-x-0 top-0 h-20 bg-gradient-to-b from-black-deep/60 to-transparent"
              />
              {/* Strong, smooth bottom-to-top black gradient covering the lower ~48% for text contrast */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-x-0 bottom-0 h-[48%] bg-gradient-to-t from-black-deep from-15% via-black-deep/85 via-60% to-transparent"
              />
              <div className="relative z-10 flex h-full flex-col justify-between p-4 md:p-6">
                <span className="font-sans text-[10px] uppercase tracking-[0.25em] text-gold-primary font-semibold">
                  {study.category}
                </span>
                <div>
                  <h3 className="mb-2 font-display normal-case tracking-normal text-lg leading-tight text-white-primary transition-colors duration-500 group-hover:text-gold-primary md:text-2xl">
                    {study.title}
                  </h3>
                  <p className="mb-3 line-clamp-1 font-sans text-xs md:text-sm font-light leading-normal text-grey-secondary">
                    {study.shortDesc || study.desc}
                  </p>
                  <div className="border-t border-white-primary/15 pt-3">
                    <span className="block truncate font-sans text-[10px] uppercase tracking-wider text-grey-secondary">
                      {study.tags.slice(0, 2).join(' · ')}
                    </span>
                  </div>
                </div>
              </div>
            </a>
          ))}
        </div>

        <div ref={footRef} className="mt-8 md:mt-10 flex flex-col items-center text-center">
          <a
            data-reveal
            href={paths.caseStudies}
            data-cursor="interactable"
            className="w-full max-w-[320px] sm:w-auto inline-flex items-center justify-center rounded-sm border border-gold-primary bg-transparent px-8 sm:px-10 py-4 font-sans text-xs font-semibold uppercase tracking-[0.25em] text-gold-primary outline-none transition-colors duration-300 ease-out hover:bg-gold-primary hover:text-black-deep focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold-primary focus-visible:ring-offset-2 focus-visible:ring-offset-black-deep active:bg-gold-primary active:text-black-deep motion-reduce:transition-none"
          >
            View all case studies
          </a>
        </div>
      </div>
    </section>
  );
};