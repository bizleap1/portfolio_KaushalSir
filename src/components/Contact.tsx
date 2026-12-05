import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { email, phone, phoneHref, social } from '../data/site.ts';

gsap.registerPlugin(ScrollTrigger);

export const Contact = () => {
  const containerRef = useRef<HTMLElement>(null);

  useEffect(() => {
    if (!containerRef.current) return;

    const ctx = gsap.context(() => {
      // Title animation
      gsap.fromTo(
        '.contact-title-anim',
        { opacity: 0, y: 150, rotationZ: 10, scale: 0.8 },
        {
          opacity: 1,
          y: 0,
          rotationZ: 0,
          scale: 1,
          stagger: 0.15,
          duration: 1.4,
          ease: 'expo.out',
          scrollTrigger: {
            trigger: containerRef.current,
            start: 'top 80%',
          },
        }
      );
    }, containerRef);

    return () => ctx.revert();
  }, []);

  return (
    <section ref={containerRef} id="contact" className="pt-8 md:pt-12 pb-28 md:pb-36 px-6 md:px-12 bg-black-deep relative overflow-hidden scroll-mt-16 md:scroll-mt-[72px]">
      <div className="max-w-[1920px] mx-auto">

        <div className="flex flex-col mb-6">
          <div className="overflow-hidden pb-2">
            <span className="contact-title-anim inline-block origin-bottom font-sans text-xs font-medium uppercase tracking-[0.3em] text-gold-primary">
              Let's Connect
            </span>
          </div>
        </div>

        {/* Large Typography */}
        <div className="mb-14 md:mb-20 flex flex-col gap-1 lg:gap-2">
          <div className="overflow-hidden pb-2">
            <h2 className="contact-title-anim font-display text-4xl sm:text-5xl md:text-6xl lg:text-7xl xl:text-8xl text-white-primary uppercase tracking-tight leading-none origin-bottom inline-block">
              Let's Build Something
            </h2>
          </div>
          <div className="overflow-hidden pb-2">
            <span className="contact-title-anim font-display text-4xl sm:text-5xl md:text-6xl lg:text-7xl xl:text-8xl text-gold-primary uppercase tracking-tight leading-none origin-bottom inline-block">
              Impossible To Ignore.
            </span>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 relative z-10">

          {/* Left Column */}
          <div className="flex flex-col items-start justify-start h-full py-2">
            <p className="font-sans text-base md:text-lg font-light text-grey-secondary mb-10 md:mb-12 leading-relaxed max-w-md">
              A brand to grow, a website to build, or a session for your students? Tell me what you are working on and I will get back to you.
            </p>

            <a
              href={`mailto:${email}`}
              data-cursor="interactable"
              className="group inline-block py-3 font-sans text-xs font-semibold uppercase tracking-[0.25em] text-gold-primary outline-none focus-visible:ring-2 focus-visible:ring-gold-primary focus-visible:ring-offset-2 focus-visible:ring-offset-black-deep"
            >
              <span className="relative inline-block pb-1">
                Start a project
                <span className="absolute bottom-0 left-0 h-px w-0 bg-gold-primary transition-all duration-300 ease-out group-hover:w-full group-focus-visible:w-full" />
              </span>
            </a>
          </div>

          {/* Right Column */}
          <div className="flex flex-col lg:items-end justify-end">
            <div className="w-full max-w-xl flex flex-col mt-16 lg:mt-0 border-t border-grey-secondary/20">
              {[
                { label: 'Email', value: email, link: `mailto:${email}` },
                { label: 'Phone', value: phone, link: phoneHref },
                { label: 'Instagram', value: '@kaushalbanginwar.in', link: social.instagram },
                { label: 'LinkedIn', value: 'Kaushal Banginwar', link: social.linkedin },
                { label: 'Bizleap', value: 'bizleap.in', link: social.bizleap },
              ].map((item, i) => (
                <a
                  key={i}
                  href={item.link}
                  {...(item.link.startsWith('http') ? { rel: 'me noopener' } : {})}
                  className="group flex flex-col sm:flex-row sm:items-center justify-between py-6 lg:py-8 border-b border-grey-secondary/20 hover:border-gold-primary transition-colors duration-500"
                  data-cursor="interactable"
                >
                  <span className="font-sans text-[10px] md:text-xs text-grey-secondary uppercase tracking-[0.3em] mb-2 sm:mb-0 group-hover:text-gold-primary transition-colors duration-500">
                    {item.label}
                  </span>
                  <div className="flex items-center gap-4">
                    <span className="font-sans text-base md:text-lg lg:text-xl text-white-primary group-hover:text-gold-primary transition-colors duration-500">
                      {item.value}
                    </span>
                    <svg className="w-4 h-4 text-white-primary opacity-0 -translate-x-4 group-hover:opacity-100 group-hover:translate-x-0 group-hover:text-gold-primary transition-all duration-500 ease-out" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M4.5 19.5l15-15m0 0H8.25m11.25 0v11.25" />
                    </svg>
                  </div>
                </a>
              ))}
            </div>
          </div>
        </div>

      </div>
    </section>
  );
};