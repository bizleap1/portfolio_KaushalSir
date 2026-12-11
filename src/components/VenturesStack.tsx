import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ventures } from '../data/ventures.ts';
import { paths, person, social } from '../data/site.ts';
import { linkClass } from '../pages/PageShell';

gsap.registerPlugin(ScrollTrigger);

/** Anchor id for a venture, also used by the ItemList in the page's structured data. */
const slugOf = (title: string) => title.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');

/**
 * Stacking panels for the Ventures page: each venture is a full panel that sticks under the navbar, and the next one
 * slides over it. The panel being covered shrinks back and dims. On phones the panels are plain stacked cards.
 */
export const VenturesStack = () => {
    const wrapRef = useRef<HTMLDivElement>(null);

    useEffect(() => {
        if (!wrapRef.current) return;
        if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

        const mm = gsap.matchMedia(wrapRef);
        mm.add('(min-width: 768px)', () => {
            const panels = gsap.utils.toArray<HTMLElement>('.stack-panel');
            panels.forEach((panel, i) => {
                const next = panels[i + 1];
                if (!next) return;
                const tl = gsap.timeline({
                    scrollTrigger: { trigger: next, start: 'top bottom', end: 'top top+=96', scrub: true },
                });
                tl.to(panel.querySelector('.stack-inner'), { scale: 0.92, rotateX: 4, transformOrigin: '50% 0%', ease: 'none' }, 0);
                tl.to(panel.querySelector('.stack-shade'), { opacity: 0.72, ease: 'none' }, 0);
            });
        });

        return () => mm.revert();
    }, []);

    return (
        <div ref={wrapRef} className="flex flex-col gap-4 md:block">
            {ventures.map((venture, index) => (
                <article
                    key={venture.id}
                    id={slugOf(venture.title)}
                    style={{ zIndex: index + 1, perspective: '1400px' }}
                    className="stack-panel scroll-mt-28 md:sticky md:top-24 md:h-[calc(100svh-112px)] md:min-h-[440px]"
                >
                    <div className="stack-inner relative flex h-full flex-col overflow-hidden border-t border-gold-primary/40 bg-[#141414] px-6 py-8 md:grid md:grid-cols-12 md:grid-rows-[minmax(0,1fr)] md:gap-8 md:px-14 md:py-7">
                        <div className="md:col-span-4">
                            <span className="font-display text-6xl leading-none text-gold-primary md:text-[clamp(4.5rem,8vw,8rem)]">
                                {String(index + 1).padStart(2, '0')}
                            </span>
                        </div>

                        <div className="mt-4 flex min-h-0 flex-1 flex-col md:col-span-8 md:mt-0 md:h-full md:max-w-[860px]">
                            <p className="mb-3 font-sans text-[11px] uppercase tracking-[0.25em] text-gold-primary">{venture.type}</p>
                            <h2 className="mb-4 font-display text-4xl uppercase leading-none tracking-wide text-white-primary md:mb-5 md:text-5xl">
                                {venture.title}
                            </h2>
                            {venture.image && (
                                <div
                                    className={`relative min-h-[110px] flex-1 overflow-hidden max-md:aspect-[4/3] max-md:flex-none ${venture.imageIsGraphic ? 'bg-white' : 'bg-[#0b0b0b]'}`}
                                >
                                    <img
                                        src={venture.image}
                                        alt={`${venture.title} – ${venture.type}`}
                                        width={venture.imageWidth}
                                        height={venture.imageHeight}
                                        style={{ objectPosition: venture.imagePosition }}
                                        loading={index === 0 ? 'eager' : 'lazy'}
                                        decoding="async"
                                        className={`absolute inset-0 h-full w-full ${venture.imageIsGraphic ? 'object-contain p-4' : 'object-cover'}`}
                                    />
                                </div>
                            )}
                            <p className="mt-4 max-w-2xl shrink-0 font-sans text-sm font-light leading-relaxed text-white-primary/85 md:mt-5 md:text-[15px]">
                                {venture.desc}
                            </p>
                            {venture.title === person.company && (
                                <p className="mt-2 shrink-0 font-sans text-sm font-light">
                                    <a className={linkClass} href={social.bizleap} rel="noopener">Visit bizleap.in</a>
                                    {' · '}
                                    <a className={linkClass} href={paths.caseStudies}>See case studies</a>
                                </p>
                            )}
                        </div>

                        {/* Darkens while the next panel slides over this one */}
                        <div aria-hidden="true" className="stack-shade pointer-events-none absolute inset-0 bg-black opacity-0" />
                    </div>
                </article>
            ))}
        </div>
    );
};