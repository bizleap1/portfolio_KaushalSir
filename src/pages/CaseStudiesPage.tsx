import { PageShell, SectionHeading, linkClass } from './PageShell';
import { UnfoldRows } from '../components/UnfoldRows';
import { caseStudies } from '../data/caseStudies.ts';
import { email, paths, person } from '../data/site.ts';
import { findRoute } from '../seo/routes.ts';

const route = findRoute(paths.caseStudies);

export const CaseStudiesPage = () => (
  <PageShell breadcrumbs={route.breadcrumbs}>
    <header className="mb-20">
      <span className="block font-sans text-xs uppercase tracking-[0.3em] text-grey-secondary mb-6">Work</span>
      <h1 className="font-display text-5xl md:text-7xl uppercase leading-[0.95] tracking-wide text-white-primary">
        Digital marketing{' '}
        <span className="block text-gold-primary">Case studies</span>
      </h1>
      <p className="mt-10 max-w-3xl font-sans text-lg font-light leading-relaxed text-grey-secondary">
        Selected work by {person.name} and the {person.company} team across B2B, healthcare, hospitality and automotive brands:
        LinkedIn thought leadership, video storytelling, SEO-led content and social media lead generation.
      </p>
    </header>

    <UnfoldRows
      items={caseStudies.map((study) => ({
        id: study.id,
        anchor: study.slug,
        title: study.title,
        tags: [study.category, ...study.tags],
        desc: study.desc,
        image: study.image,
        imageWidth: study.imageWidth,
        imageHeight: study.imageHeight,
        imageAlt: `${study.title} – ${study.category} case study by ${person.company}`,
        extra: (
          <>
            {study.results && study.results.length > 0 && (
              <ul className="mt-4 list-disc space-y-1 pl-5 font-sans text-sm text-white-primary/90">
                {study.results.map((r) => (
                  <li key={r}>{r}</li>
                ))}
              </ul>
            )}
            {study.quote && (
              <blockquote className="mt-4 border-l-2 border-gold-primary pl-4 font-sans text-sm font-light italic text-white-primary">
                “{study.quote.text}”
                <footer className="mt-1 text-xs not-italic text-grey-secondary">— {study.quote.author}</footer>
              </blockquote>
            )}
          </>
        ),
      }))}
    />

    <section aria-labelledby="work-with-us" className="mt-28">
      <SectionHeading eyebrow="Next" id="work-with-us">Work together</SectionHeading>
      <p className="font-sans text-base font-light leading-relaxed text-grey-secondary max-w-3xl">
        Want similar results for your brand? Email{' '}
        <a className={linkClass} href={`mailto:${email}`}>{email}</a> or see the{' '}
        <a className={linkClass} href={paths.about}>full profile of {person.name}</a>.
      </p>
    </section>
  </PageShell>
);