import { useEffect, useRef, type ReactNode } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { PageShell, SectionHeading, linkClass } from './PageShell';
import { faq } from '../data/faq.ts';
import { timeline } from '../data/timeline.ts';
import { ventures } from '../data/ventures.ts';
import { events } from '../data/events.ts';
import { email, facts, paths, person, services, social, summary } from '../data/site.ts';
import { findRoute } from '../seo/routes.ts';

gsap.registerPlugin(ScrollTrigger);

const route = findRoute(paths.about);

export const AboutPage = () => {
  const journeyRef = useRef<HTMLElement>(null);

  useEffect(() => {
    if (!journeyRef.current) return;

    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReducedMotion) return;

    const ctx = gsap.context(() => {
      // Subtle, once-only reveal for Journey Header
      gsap.fromTo(
        '.journey-header',
        { opacity: 0, y: 24 },
        {
          opacity: 1,
          y: 0,
          duration: 0.8,
          ease: 'power2.out',
          scrollTrigger: {
            trigger: '.journey-header',
            start: 'top 85%',
            once: true,
          },
        }
      );

      // Subtle, once-only fade-up for each journey row
      const rows = gsap.utils.toArray<HTMLElement>('.journey-row');
      rows.forEach((row, index) => {
        gsap.fromTo(
          row,
          { opacity: 0, y: 20 },
          {
            opacity: 1,
            y: 0,
            duration: 0.7,
            delay: index * 0.08,
            ease: 'power2.out',
            scrollTrigger: {
              trigger: row,
              start: 'top 88%',
              once: true,
            },
          }
        );
      });
    }, journeyRef);

    return () => ctx.revert();
  }, []);
  const quickFacts: { label: string; value: ReactNode }[] = [
    { label: 'Full name', value: person.name },
    { label: 'Role', value: `${person.jobTitle}, ${person.company}` },
    { label: 'Based in', value: `${person.city}, ${person.region}, ${person.country}` },
    { label: 'Education', value: `${person.education.degree}, ${person.education.school} (${person.education.batch})` },
    { label: 'Founded', value: `${person.company} in ${facts.foundedYear}` },
    { label: 'Team', value: `${facts.teamSize}+ members` },
    { label: 'Brands served', value: `${facts.brands}+ across ${facts.states.join(', ')}` },
    { label: 'Speaking', value: `${facts.institutionsSpoken}+ institutions` },
    {
      label: 'Online',
      value: (
        <>
          <a className={linkClass} href={social.linkedin} rel="me noopener">LinkedIn</a>
          {' · '}
          <a className={linkClass} href={social.instagram} rel="me noopener">Instagram</a>
          {' · '}
          <a className={linkClass} href={social.bizleap} rel="me noopener">bizleap.in</a>
        </>
      ),
    },
  ];

  return (
    <PageShell breadcrumbs={route.breadcrumbs}>
      <header className="mb-20">
        <span className="block font-sans text-xs uppercase tracking-[0.3em] text-grey-secondary mb-6">About</span>
        <h1 className="font-display text-5xl md:text-7xl xl:text-[84px] uppercase leading-[0.95] tracking-wide text-white-primary">
          {person.name}{' '}
          <span className="block text-gold-primary">{person.jobTitle} of {person.company}</span>
        </h1>
        <p className="mt-10 max-w-3xl font-sans text-lg md:text-xl font-light leading-relaxed text-grey-secondary">
          {summary.long}
        </p>
      </header>

      <section aria-labelledby="facts" className="mb-24">
        <SectionHeading eyebrow="At a glance" id="facts">Quick facts</SectionHeading>
        <dl className="grid grid-cols-1 md:grid-cols-2 gap-x-12 border-t border-white-primary/10">
          {quickFacts.map((f) => (
            <div key={f.label} className="flex flex-col sm:flex-row sm:items-baseline gap-1 sm:gap-6 py-5 border-b border-white-primary/10">
              <dt className="sm:w-40 shrink-0 font-sans text-[11px] uppercase tracking-[0.25em] text-grey-secondary">{f.label}</dt>
              <dd className="font-sans text-base text-white-primary">{f.value}</dd>
            </div>
          ))}
        </dl>
      </section>

      {/* The Journey Section: Editorial Table Layout with matching animation */}
      <section ref={journeyRef} aria-labelledby="journey" className="mb-24 bg-black-deep">
        {/* Journey Header */}
        <div className="journey-header mb-10 md:mb-14">
          {/* Short Gold Horizontal Accent Bar */}
          <div className="w-10 sm:w-12 h-[3px] bg-gold-primary mb-4" aria-hidden="true" />

          {/* Main Title: THE JOURNEY */}
          <h2 id="journey" className="font-display text-4xl sm:text-5xl md:text-6xl lg:text-[72px] text-white-primary uppercase tracking-wide leading-none mb-3">
            THE JOURNEY
          </h2>

          {/* Subtitle: HOW WE GOT HERE */}
          <p className="font-sans text-xs sm:text-sm font-semibold tracking-[0.25em] text-gold-primary uppercase">
            HOW WE GOT HERE
          </p>
        </div>

        {/* Table / List Rows with Horizontal & Vertical Dividers */}
        <div className="border-t border-gold-primary/25">
          {timeline.map((item, index) => (
            <div
              key={`${item.year}-${item.title}-${index}`}
              className="journey-row group flex flex-col md:flex-row md:items-center py-5 sm:py-6 md:py-7 border-b border-gold-primary/25 transition-colors duration-200 hover:bg-white-primary/[0.02]"
            >
              {/* Year + Divider + Milestone Title */}
              <div className="flex items-center">
                {/* Column 1: Year (Large Gold Anton) */}
                <div className="font-display text-4xl sm:text-5xl md:text-[52px] text-gold-primary leading-none tracking-normal w-24 sm:w-28 md:w-32 flex-shrink-0">
                  {item.year}
                </div>

                {/* Vertical Divider Line */}
                <div
                  className="w-[1.5px] h-7 sm:h-8 md:h-9 bg-gold-primary/35 mx-4 sm:mx-6 md:mx-8 flex-shrink-0"
                  aria-hidden="true"
                />

                {/* Column 2: Milestone Title (Bold White Anton) */}
                <div className="font-display text-lg sm:text-xl md:text-2xl text-white-primary uppercase tracking-wide leading-tight md:w-64 lg:w-72 xl:w-80 flex-shrink-0 group-hover:text-gold-primary transition-colors duration-200">
                  {item.title}
                </div>
              </div>

              {/* Column 3: Description (Clean Grey Inter) */}
              <div className="mt-2.5 md:mt-0 pl-0 md:pl-8 lg:pl-12 flex-1">
                <p className="font-sans text-xs sm:text-sm md:text-[15px] text-grey-secondary font-light leading-relaxed">
                  {item.desc}
                </p>
              </div>
            </div>
          ))}
        </div>
      </section>

      <section aria-labelledby="services" className="mb-24">
        <SectionHeading eyebrow={person.company} id="services">What {person.company} does</SectionHeading>
        <p className="font-sans text-base font-light leading-relaxed text-grey-secondary max-w-3xl mb-8">
          {person.company} is a full-service digital marketing and technology agency in {person.city}, {person.region}, working with
          brands across {facts.states.join(', ')}.
        </p>
        <ul className="flex flex-wrap gap-3">
          {services.map((service) => (
            <li key={service} className="font-sans text-xs uppercase tracking-wider px-4 py-2 border border-white-primary/20 bg-black-secondary text-white-primary rounded-full">
              {service}
            </li>
          ))}
        </ul>
      </section>

      <section aria-labelledby="ventures" className="mb-24">
        <SectionHeading eyebrow="Businesses" id="ventures">Ventures &amp; businesses</SectionHeading>
        <ul className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {ventures.map((v) => (
            <li key={v.id} className="border border-white-primary/10 p-8 bg-black-secondary">
              <span className="block font-sans text-[10px] uppercase tracking-widest text-gold-primary mb-3">{v.type}</span>
              <h3 className="font-display text-3xl uppercase tracking-wide text-white-primary mb-3 leading-none">{v.title}</h3>
              <p className="font-sans text-sm font-light leading-relaxed text-grey-secondary">{v.desc}</p>
            </li>
          ))}
        </ul>
      </section>

      <section aria-labelledby="speaking" className="mb-24">
        <SectionHeading eyebrow="Stage" id="speaking">Public speaking</SectionHeading>
        <p className="font-sans text-base font-light leading-relaxed text-grey-secondary max-w-3xl mb-6">
          {person.name} has delivered {facts.institutionsSpoken}+ talks, including at{' '}
          {events.map((e) => e.title).join(', ')}.{' '}
          <a className={linkClass} href={paths.speaking}>See all speaking engagements</a>.
        </p>
      </section>

      <section aria-labelledby="faq" className="mb-24">
        <SectionHeading eyebrow="Quick answers" id="faq">Frequently asked questions</SectionHeading>
        <div className="border-t border-white-primary/15">
          {faq.map((item) => (
            <details key={item.q} className="group border-b border-white-primary/15">
              <summary
                className="flex cursor-pointer list-none items-center justify-between gap-6 py-6 outline-none focus-visible:ring-2 focus-visible:ring-gold-primary [&::-webkit-details-marker]:hidden"
                data-cursor="interactable"
              >
                <h3 className="font-display text-xl md:text-2xl uppercase tracking-wide text-white-primary leading-tight transition-colors duration-300 group-hover:text-gold-primary group-open:text-gold-primary">
                  {item.q}
                </h3>
                <span aria-hidden="true" className="relative h-5 w-5 shrink-0">
                  <span className="absolute left-0 top-1/2 h-px w-full -translate-y-1/2 bg-gold-primary" />
                  <span className="absolute left-1/2 top-0 h-full w-px -translate-x-1/2 bg-gold-primary transition-transform duration-300 group-open:scale-y-0" />
                </span>
              </summary>
              <p className="pb-7 pr-10 font-sans text-base font-light leading-relaxed text-grey-secondary max-w-3xl">{item.a}</p>
            </details>
          ))}
        </div>
      </section>

      <section aria-labelledby="contact">
        <SectionHeading eyebrow="Get in touch" id="contact">Contact</SectionHeading>
        <p className="font-sans text-base font-light leading-relaxed text-grey-secondary max-w-3xl">
          Email <a className={linkClass} href={`mailto:${email}`}>{email}</a>, connect on{' '}
          <a className={linkClass} href={social.linkedin} rel="me noopener">LinkedIn</a> or{' '}
          <a className={linkClass} href={social.instagram} rel="me noopener">Instagram</a>, or visit{' '}
          <a className={linkClass} href={social.bizleap} rel="me noopener">{person.company}</a>.
        </p>
      </section>
    </PageShell>
  );
};