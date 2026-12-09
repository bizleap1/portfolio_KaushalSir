import { facts } from './site.ts';

export interface TimelineItem {
  year: string;
  title: string;
  desc: string;
}

export const timeline: TimelineItem[] = [
  {
    year: '2018',
    title: `Age ${facts.networkStartAge}: Modicare franchise`,
    desc: `Started a Modicare franchised business network at ${facts.networkStartAge}, while in 8th standard. Door-to-door marketing grew it to ${facts.networkMembers.toLocaleString('en-US')}+ people and ₹10 lakh+ in revenue, with a first salary of ₹2.5 lakh in the fifth month. It became his first lesson in self-growth and marketing.`,
  },
  {
    year: '2019',
    title: 'Started Marketing Journey',
    desc: 'Began freelance marketing work while continuing studies. Started learning the digital ecosystem—social media, content strategy, and brand positioning.',
  },
  {
    year: '2019',
    title: 'Banginwar Marketing',
    desc: 'Part of the family agriculture business: a 50-year, third-generation group in manufacturing, wholesale and retail of agriculture products, with four offices and a combined turnover of ₹90 crore.',
  },
  {
    year: '2020',
    title: 'Professional Certifications',
    desc: 'Earned certifications across LinkedIn, Instagram, and Facebook marketing platforms. Committed to mastering the craft, not just learning surface-level tactics.',
  },
  {
    year: String(facts.foundedYear),
    title: 'Co-founded Bizleap',
    desc: 'Co-founded Bizleap with Akshat Soni as a full-service digital marketing agency. Started small, gradually building a team of passionate marketers and strategists.',
  },
  {
    year: '2023',
    title: `Scaled to ${facts.teamSize}+ Members`,
    desc: `Grew Bizleap into a ${facts.teamSize}+ member team, building long-term brand partnerships across automotive, hospitality, healthcare, and startup sectors.`,
  },
  {
    year: '2024',
    title: 'Public Speaking & Education',
    desc: `Delivered ${facts.institutionsSpoken}+ speaking engagements at prestigious institutions. Shared insights on digital marketing, entrepreneurship, and building scalable businesses.`,
  },
  {
    year: '2025',
    title: 'Expanding to Content Creation',
    desc: 'Launching educational content initiatives to make high-level marketing strategies accessible to aspiring entrepreneurs. Democratizing knowledge, not gatekeeping it.',
  },
  {
    year: '2026',
    title: 'AAI',
    desc: 'Co-founded AAI, which engineers bespoke, deeply integrated AI systems for enterprises, with Kaushal as CTO.',
  },
  {
    year: '2026',
    title: 'Aswaad by Vijaya',
    desc: 'Pure vegetarian Indian restaurant in Wardhaman Nagar, Nagpur, serving traditional Indian food and thalis.',
  },
  {
    year: '2026',
    title: 'Drip!n',
    desc: 'Took an empty space through demolition and renovation to a working café in 9 days. Drip!n is his own coffee-and-toast brand, alongside a Belgium Waffle Express franchise.',
  },
];