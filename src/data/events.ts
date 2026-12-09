import { facts } from './site.ts';

export interface SpeakingEvent {
  id: number;
  title: string;
  role: string;
  topic: string;
  desc: string;
}

export const events: SpeakingEvent[] = [
  {
    id: 1,
    title: 'Amity University',
    role: 'Guest Speaker',
    topic: 'Digital Marketing & Entrepreneurship',
    desc: 'Addressed aspiring entrepreneurs on building scalable digital agencies and mastering the fundamentals of relationship management.',
  },
  {
    id: 2,
    title: 'Symbiosis International',
    role: 'Keynote Speaker',
    topic: 'The Future of AI in Marketing',
    desc: 'Discussed the intersection of artificial intelligence and marketing strategy, and how upcoming tools will democratize access to high-level marketing.',
  },
  {
    id: 3,
    title: 'Raisoni Group of Institutions',
    role: 'Panelist',
    topic: 'Youth Leadership & Business Execution',
    desc: `Shared his journey from a ${facts.networkStartAge}-year-old networker to co-founding a ${facts.teamSize}+ member agency, emphasizing that execution is everything.`,
  },
  {
    id: 4,
    title: 'Cummins College of Engineering',
    role: 'Guest Speaker',
    topic: 'Digital Marketing & Career Growth',
    desc: 'Spoke to engineering students about digital marketing, building a personal brand and turning early skills into a career.',
  },
  {
    id: 5,
    title: 'Yeshwantrao Chavan College of Engineering',
    role: 'Guest Speaker',
    topic: 'Digital Marketing & Entrepreneurship',
    desc: 'Shared practical lessons from building Bizleap with students interested in starting their own ventures.',
  },
];

export const speakingPhoto = {
  src: '/kaushal-banginwar-speaking.webp',
  width: 960,
  height: 1280,
  alt: 'Kaushal Banginwar speaking with a microphone at the Empulse Business Hackathon, wearing a black suit and tie',
};