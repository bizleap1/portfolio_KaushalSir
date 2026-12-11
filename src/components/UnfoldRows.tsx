import { useEffect, useRef } from 'react';
import type { ReactNode } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

export interface UnfoldItem {
    id: number | string;
    /** anchor id for the row (#links and structured data) */
    anchor: string;
    title: string;
    /** small mono lines under the title column, e.g. category and tags */
    tags: string[];
    desc: string;
    image?: string;
    imageWidth?: number;
    imageHeight?: number;
    imageAlt: string;
    /** anything extra under the description (links, results) */
    extra?: ReactNode;
}

/**
 * Full-width rows: index, name, tags, description, and a 4:3 photo flush with the right edge.
 * Each row unfolds from its top edge as it scrolls into view.
 */
export const UnfoldRows = ({ items }: { items: UnfoldItem[] }) => {
    const listRef = useRef<HTMLDivElement>(null);

    useEffect(() => {
        if (!listRef.current) return;
        if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

        const ctx = gsap.context(() => {
            gsap.utils.toArray<HTMLElement>('.unfold-row').forEach((row) => {
                gsap.fromTo(
                    row.querySelector('.unfold-fold'),
                    { rotateX: -80, opacity: 0.2, transformOrigin: '50% 0%' },
                    {
                        rotateX: 0,
                        opacity: 1,
                        ease: 'none',
                        scrollTrigger: { trigger: row, start: 'top 96%', end: 'top 62%', scrub: true },
                    }
                );
            });
        }, listRef);

        return () => ctx.revert();
    }, []);

    return (
        <div ref={listRef} className="border-b border-white-primary/10" style={{ perspective: '1400px' }}>
            {items.map((item, index) => (
                <article key={item.id} id={item.anchor} className="unfold-row group scroll-mt-28 border-t border-white-primary/10">
                    <div className="unfold-fold grid grid-cols-1 md:grid-cols-[56px_minmax(0,24%)_minmax(0,15%)_minmax(0,27%)_minmax(0,1fr)_minmax(0,18%)]">
                        <span className="pt-6 font-sans text-[13px] text-grey-secondary md:pt-8">{String(index + 1).padStart(2, '0')}</span>
                        <h2 className="pb-2 pt-1 font-display text-3xl uppercase leading-none tracking-wide text-white-primary transition-colors duration-300 group-hover:text-gold-primary md:pb-0 md:pr-6 md:pt-7 md:text-[34px]">
                            {item.title}
                        </h2>
                        <ul className="pb-3 font-mono text-[11px] leading-relaxed text-gold-primary md:pb-0 md:pr-6 md:pt-8">
                            {item.tags.map((tag) => (
                                <li key={tag}>{tag}</li>
                            ))}
                        </ul>
                        <div className="pb-6 md:pr-8 md:pt-7">
                            <p className="font-sans text-sm font-medium leading-relaxed text-white-primary/90">{item.desc}</p>
                            {item.extra}
                        </div>
                        <span aria-hidden="true" className="hidden md:block" />
                        <div className="relative aspect-[4/3] overflow-hidden border-b-[3px] border-black-deep">
                            {item.image ? (
                                <img
                                    src={item.image}
                                    alt={item.imageAlt}
                                    width={item.imageWidth}
                                    height={item.imageHeight}
                                    loading={index === 0 ? 'eager' : 'lazy'}
                                    decoding="async"
                                    className="absolute inset-0 h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-[1.04]"
                                />
                            ) : null}
                        </div>
                    </div>
                </article>
            ))}
        </div>
    );
};