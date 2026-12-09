import { PageShell, linkClass } from './PageShell';
import { ventures } from '../data/ventures.ts';
import { email, facts, paths, person, social } from '../data/site.ts';
import { findRoute } from '../seo/routes.ts';

const route = findRoute(paths.ventures);

/** Anchor id for a venture, also used by the ItemList in the page's structured data. */
const slugOf = (title: string) => title.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');

export const VenturesPage = () => (
    <PageShell breadcrumbs={route.breadcrumbs}>
        <header className="mb-20 md:mb-28 max-w-3xl">
            <span className="block font-sans text-xs uppercase tracking-[0.3em] text-grey-secondary mb-6">Ventures</span>
            <h1 className="font-display text-5xl md:text-7xl uppercase leading-[0.95] tracking-wide text-white-primary">
                Current <span className="text-gold-primary">Ecosystem</span>
            </h1>
            <p className="mt-10 font-sans text-lg font-light leading-relaxed text-grey-secondary">
                {person.name}, {person.jobTitleInline} of {person.company}, builds and leads businesses across marketing,
                technology, agriculture, hospitality and direct selling. He started in network marketing at {facts.networkStartAge} and
                founded {person.company} in {facts.foundedYear}. These are the ventures he is working on today.
            </p>
        </header>

        <div className="space-y-20 md:space-y-28">
            {ventures.map((venture, index) => {
                const flip = index % 2 === 1;
                return (
                    <article
                        key={venture.id}
                        id={slugOf(venture.title)}
                        className="grid grid-cols-1 items-center gap-8 lg:grid-cols-12 lg:gap-14 scroll-mt-28"
                    >
                        {venture.image && (
                            <figure className={`m-0 lg:col-span-7 ${flip ? 'lg:order-2' : ''}`}>
                                {/* The frame uses each photo's own proportions, so nothing (sign, shopfront, logo) is cropped away */}
                                <div
                                    className="w-full overflow-hidden bg-[#0b0b0b]"
                                    style={{ aspectRatio: `${venture.imageWidth ?? 4} / ${venture.imageHeight ?? 3}` }}
                                >
                                    <img
                                        src={venture.image}
                                        alt={`${venture.title} – ${venture.type}`}
                                        width={venture.imageWidth}
                                        height={venture.imageHeight}
                                        loading={index === 0 ? 'eager' : 'lazy'}
                                        decoding="async"
                                        className="h-full w-full object-cover"
                                    />
                                </div>
                            </figure>
                        )}
                        <div className={`lg:col-span-5 ${flip ? 'lg:order-1' : ''}`}>
                            <span className="block font-sans text-[13px] text-grey-secondary mb-4">{String(index + 1).padStart(2, '0')}</span>
                            <p className="mb-3 font-sans text-[11px] uppercase tracking-[0.25em] text-gold-primary">{venture.type}</p>
                            <h2 className="mb-5 font-display text-4xl md:text-5xl uppercase leading-none tracking-wide text-white-primary">
                                {venture.title}
                            </h2>
                            <p className="font-sans text-base md:text-lg font-light leading-relaxed text-grey-secondary">{venture.desc}</p>
                            {venture.title === person.company && (
                                <p className="mt-6 font-sans text-sm">
                                    <a className={linkClass} href={social.bizleap} rel="noopener">Visit bizleap.in</a>
                                    {' · '}
                                    <a className={linkClass} href={paths.caseStudies}>See case studies</a>
                                </p>
                            )}
                        </div>
                    </article>
                );
            })}
        </div>

        <section aria-labelledby="work-together" className="mt-24 md:mt-32 border-t border-white-primary/10 pt-10">
            <h2 id="work-together" className="mb-4 font-display text-3xl md:text-4xl uppercase tracking-wide text-white-primary">
                Work together
            </h2>
            <p className="max-w-2xl font-sans text-base font-light leading-relaxed text-grey-secondary">
                For a project, a partnership or a talk, write to{' '}
                <a className={linkClass} href={`mailto:${email}`}>{email}</a> or see the{' '}
                <a className={linkClass} href={paths.about}>full profile of {person.name}</a>.
            </p>
        </section>
    </PageShell>
);