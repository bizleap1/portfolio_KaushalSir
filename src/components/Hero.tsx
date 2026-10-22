import { useEffect, useRef, useState } from 'react';
import { motion, animate } from 'framer-motion';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { facts, person } from '../data/site.ts';

gsap.registerPlugin(ScrollTrigger);

interface CounterProps {
  num: number;
  suffix: string;
  active?: boolean;
}

/**
 * Count-up number. The REAL value is rendered in the HTML (so search engines and
 * no-JS crawlers read "35", not "0"); the animation runs in the browser when active.
 */
const Counter = ({ num, suffix, active = true }: CounterProps) => {
  const nodeRef = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    const node = nodeRef.current;
    if (!node || !active) return;

    node.textContent = '0';
    const controls = animate(0, num, {
      duration: 3,
      delay: 0.2,
      ease: 'easeOut',
      onUpdate(value) {
        node.textContent = Math.floor(value).toString();
      },
    });
    return () => controls.stop();
  }, [num, active]);

  return (
    <span className="flex items-start">
      <span ref={nodeRef}>{num}</span>
      <span className="text-[0.6em] font-sans font-light opacity-90 mt-1 ml-0.5">{suffix}</span>
    </span>
  );
};

interface HeroProps {
  /** Controls when the hero entrance reveal should start (synchronised with preloader completion) */
  isReady?: boolean;
}

export const Hero = ({ isReady = true }: HeroProps) => {
  const containerRef = useRef<HTMLDivElement>(null);
  const textRef = useRef<HTMLDivElement>(null);
  const portraitScrollRef = useRef<HTMLDivElement>(null);

  const [imageDecoded, setImageDecoded] = useState(false);
  const [prefersReducedMotion, setPrefersReducedMotion] = useState(false);

  // Check reduced motion preference
  useEffect(() => {
    if (typeof window === 'undefined') return;
    const mql = window.matchMedia('(prefers-reduced-motion: reduce)');
    setPrefersReducedMotion(mql.matches);
    const handler = (e: MediaQueryListEvent) => setPrefersReducedMotion(e.matches);
    mql.addEventListener('change', handler);
    return () => mql.removeEventListener('change', handler);
  }, []);

  // Synchronize reveal with actual image decoding
  useEffect(() => {
    if (typeof window === 'undefined') return;
    let active = true;

    const img = new Image();
    img.src = '/portrait-transparent.webp';

    const onComplete = () => {
      if (active) setImageDecoded(true);
    };

    if (typeof img.decode === 'function') {
      img.decode().then(onComplete).catch(onComplete);
    } else {
      img.addEventListener('load', onComplete);
      img.addEventListener('error', onComplete);
    }

    return () => {
      active = false;
    };
  }, []);

  const canReveal = (isReady && imageDecoded) || prefersReducedMotion;

  // Initialize GSAP scroll animations after layout settles, with proper cleanup
  useEffect(() => {
    if (!containerRef.current || !textRef.current || !portraitScrollRef.current) return;
    if (!isReady) return;

    const prefersMotion = !window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    const ctx = gsap.context(() => {
      // Watermark scroll animation
      gsap.to(textRef.current, {
        y: prefersMotion ? 100 : 0,
        ease: 'none',
        scrollTrigger: {
          trigger: containerRef.current,
          start: 'top top',
          end: 'bottom top',
          scrub: true,
        },
      });

      // Portrait scroll parallax — targets ONLY the dedicated outer scroll wrapper
      if (prefersMotion) {
        gsap.to(portraitScrollRef.current, {
          y: 20,
          ease: 'none',
          scrollTrigger: {
            trigger: containerRef.current,
            start: 'top top',
            end: 'bottom top',
            scrub: true,
          },
        });
      }
    }, containerRef);

    // Refresh scroll triggers once fonts and layout settle, avoiding arbitrary timeouts
    if (typeof document !== 'undefined' && 'fonts' in document) {
      document.fonts.ready.then(() => {
        ScrollTrigger.refresh();
      });
    } else {
      requestAnimationFrame(() => {
        ScrollTrigger.refresh();
      });
    }

    return () => {
      ctx.revert();
    };
  }, [isReady]);

  // One consistent set of numbers (src/data/site.ts)
  const stats = [
    { num: facts.yearsExperience, suffix: '+', label: 'YEARS\nEXPERIENCE' },
    { num: facts.brands, suffix: '+', label: 'BRANDS\nSERVED' },
    { num: facts.teamSize, suffix: '+', label: 'TEAM\nMEMBERS' },
  ];

  const nameLineClass =
    'block font-display font-normal text-[52px] sm:text-[65px] md:text-[90px] lg:text-[110px] leading-[0.85] text-white-primary tracking-tight uppercase drop-shadow-[0_10px_20px_rgba(0,0,0,0.8)]';

  return (
    <section
      ref={containerRef}
      aria-label={`${person.name} – introduction`}
      className="relative z-20 w-full h-screen min-h-[800px] flex items-center justify-center overflow-hidden bg-black-deep pt-12"
    >
      {/* Background Giant Text — decorative brand watermark */}
      <div className="absolute inset-0 flex items-center justify-start pointer-events-none overflow-hidden w-full max-w-[1920px] mx-auto px-6 md:px-16 z-0">
        <div
          ref={textRef}
          aria-hidden="true"
          className="font-display font-normal opacity-90 whitespace-nowrap select-none leading-none tracking-normal relative -left-4 transform scale-y-[1.3] origin-center"
          style={{
            fontSize: 'clamp(15rem, 33vw, 45rem)',
            backgroundImage:
              'url("https://www.transparenttextures.com/patterns/stardust.png"), linear-gradient(180deg, #E0AE2B 0%, #D6A11F 35%, #8B6105 75%, #050505 100%)',
            backgroundBlendMode: 'overlay, normal',
            backgroundSize: '200px, auto',
            WebkitBackgroundClip: 'text',
            WebkitTextFillColor: 'transparent',
            backgroundClip: 'text',
          }}
        >
          BIZLEAP
        </div>
      </div>

      {/* Subtle vertical dark overlay over BIZLEAP watermark (from bottom to top) to enhance foreground element visibility without hiding the text */}
      <div
        aria-hidden="true"
        className="absolute inset-0 z-[5] pointer-events-none bg-gradient-to-t from-black-deep/85 via-black-deep/50 via-50% to-transparent"
      />

      {/* Hero Visual Layer (Portrait) with Separate Nested Transform Owners */}
      <div className="absolute inset-x-0 bottom-0 flex justify-center items-end z-10 pointer-events-none">
        {/* Layer 1: Dedicated GSAP Scroll Parallax Wrapper */}
        <div
          ref={portraitScrollRef}
          className="w-full flex justify-center items-end origin-bottom pointer-events-none"
        >
          {/* Layer 2: Dedicated Framer Motion Entrance Reveal Wrapper */}
          <motion.div
            className="w-full flex justify-center items-end origin-bottom"
            initial={prefersReducedMotion ? { opacity: 0 } : { y: 50, opacity: 0 }}
            animate={canReveal ? { y: 0, opacity: 1 } : { y: prefersReducedMotion ? 0 : 50, opacity: 0 }}
            transition={{
              duration: prefersReducedMotion ? 0.01 : 1.2,
              ease: [0.76, 0, 0.24, 1],
              delay: prefersReducedMotion ? 0 : 0.15,
            }}
          >
            {/* Layer 3: Portrait Image (Single Owner of static scale: 1.08 & sizing) */}
            <img
              src="/portrait-transparent.webp"
              alt={`${person.name}, ${person.jobTitle} of ${person.company}`}
              width={610}
              height={920}
              fetchPriority="high"
              decoding="async"
              onLoad={() => setImageDecoded(true)}
              className="w-full max-w-[800px] md:max-w-[1200px] lg:max-w-[1600px] h-[102vh] object-contain object-bottom origin-bottom mix-blend-lighten scale-[1.08] select-none"
            />
          </motion.div>
        </div>
      </div>

      <div className="relative z-20 w-full max-w-[1920px] mx-auto px-6 md:px-16 h-full flex flex-col justify-end md:justify-center pb-12 md:pb-0">
        <div className="flex flex-col md:flex-row justify-between items-end md:items-center w-full h-full relative pt-24 md:pt-0">
          {/* Left Content */}
          <div className="flex flex-col max-w-sm md:max-w-md lg:max-w-lg mb-12 md:mb-0 relative w-full -top-24 sm:-top-16 md:top-28">
            <motion.div
              className="relative z-30 ml-2"
              initial={{ opacity: 0, x: -20 }}
              animate={canReveal ? { opacity: 1, x: 0 } : { opacity: 0, x: -20 }}
              transition={{ duration: prefersReducedMotion ? 0.01 : 1, delay: prefersReducedMotion ? 0 : 0.3, ease: 'easeOut' }}
            >
              <span
                className="font-script text-[35px] md:text-[45px] lg:text-[55px] text-gold-primary tracking-normal block rotate-[-4deg] origin-left drop-shadow-lg"
                style={{ WebkitTextStroke: '0.5px rgba(0,0,0,0.3)' }}
              >
                Hello, I'm
              </span>
            </motion.div>

            {/* The page's single <h1>: the person's name + role */}
            <h1 className="flex flex-col -mt-4 md:-mt-8 mb-3 md:mb-5">
              <motion.span
                className={nameLineClass}
                initial={{ opacity: 0, y: 30 }}
                animate={canReveal ? { opacity: 1, y: 0 } : { opacity: 0, y: 30 }}
                transition={{ duration: prefersReducedMotion ? 0.01 : 1, ease: [0.76, 0, 0.24, 1], delay: prefersReducedMotion ? 0 : 0.4 }}
              >
                {person.givenName}
              </motion.span>{' '}
              <motion.span
                className={nameLineClass}
                initial={{ opacity: 0, y: 30 }}
                animate={canReveal ? { opacity: 1, y: 0 } : { opacity: 0, y: 30 }}
                transition={{ duration: prefersReducedMotion ? 0.01 : 1, ease: [0.76, 0, 0.24, 1], delay: prefersReducedMotion ? 0 : 0.5 }}
              >
                {person.familyName}
              </motion.span>{' '}
              <motion.span
                className="block font-sans text-[11px] md:text-[14px] lg:text-[16px] font-bold text-gold-primary mt-4 md:mt-6 leading-snug tracking-wider"
                initial={{ opacity: 0 }}
                animate={canReveal ? { opacity: 1 } : { opacity: 0 }}
                transition={{ duration: prefersReducedMotion ? 0.01 : 1, delay: prefersReducedMotion ? 0 : 0.6 }}
              >
                {person.jobTitle}, {person.company} <br />
                Digital Marketing &amp; Technology Agency
              </motion.span>
            </h1>

            <motion.p
              className="font-sans text-[10px] md:text-[12px] text-white-primary max-w-[280px] md:max-w-[320px] mb-8 md:mb-12 leading-relaxed font-light"
              initial={{ opacity: 0 }}
              animate={canReveal ? { opacity: 1 } : { opacity: 0 }}
              transition={{ duration: prefersReducedMotion ? 0.01 : 1, delay: prefersReducedMotion ? 0 : 0.7 }}
            >
              I lead {person.company}, a full-service digital marketing and technology agency in {person.city}, helping
              ambitious brands grow through strategy, websites, e-commerce and AI-led marketing.
            </motion.p>
          </div>

          {/* Right Stats Stack */}
          <div className="flex flex-col gap-0 md:min-w-[180px] relative mt-16 md:mt-0 top-12 md:top-[140px]">
            {stats.map((stat, i) => (
              <motion.div
                key={stat.label}
                className={`flex items-center justify-between gap-5 py-5 ${i !== 0 ? 'border-t border-white-primary/10' : ''}`}
                initial={{ opacity: 0, x: 20 }}
                animate={canReveal ? { opacity: 1, x: 0 } : { opacity: 0, x: 20 }}
                transition={{ duration: prefersReducedMotion ? 0.01 : 0.8, delay: prefersReducedMotion ? 0 : 0.8 + i * 0.1 }}
              >
                <span className="font-display font-normal text-[30px] md:text-[40px] lg:text-[45px] text-white-primary tracking-normal leading-none">
                  <Counter num={stat.num} suffix={stat.suffix} active={canReveal} />
                </span>
                <span className="font-sans text-[12px] md:text-[14px] font-medium text-gold-primary uppercase tracking-[0.08em] whitespace-pre-line leading-[1.4]">
                  {stat.label}
                </span>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};
