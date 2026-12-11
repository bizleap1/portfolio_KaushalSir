import { PageShell, linkClass } from './PageShell';
import { VenturesStack } from '../components/VenturesStack';
import { email, facts, paths, person } from '../data/site.ts';
import { findRoute } from '../seo/routes.ts';

const route = findRoute(paths.ventures);

export const VenturesPage = () => (
    <PageShell breadcrumbs={route.breadcrumbs}>
        <header className="mb-14 max-w-3xl md:mb-20">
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

        <VenturesStack />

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