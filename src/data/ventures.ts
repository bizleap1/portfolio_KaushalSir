import { facts } from './site.ts';

export interface Venture {
  id: number;
  title: string;
  type: string;
  desc: string;
  /**
   * Photo for the panel. To swap it, put the new file in /public and change these three lines,
   * for example: image: '/aswaad-restaurant.webp', imageWidth: 1600, imageHeight: 1000.
   * Without a photo the panel is shown as clean typography.
   */
  image?: string;
  imageWidth?: number;
  imageHeight?: number;
  /** Which part of the photo stays in view when it is cropped, e.g. 'center 40%'. */
  imagePosition?: string;
  /** True for logos and graphics: they are hidden when the panel is folded, so no cropped pieces show. */
  imageIsGraphic?: boolean;
  /** True when the image already shows the name (a logotype): the heading is kept for screen readers and search, but not shown twice. */
  titleIsLogo?: boolean;
}

export const ventures: Venture[] = [
  {
    id: 1,
    title: 'Bizleap',
    type: 'Digital Marketing Agency',
    desc: `A premium digital marketing and web development agency in Nagpur, where brands leap forward: SEO, social media, development, brand identity and AI automation from a team of ${facts.teamSize}+.`,
    image: '/bizleap-office.webp',
    imageWidth: 1400,
    imageHeight: 1395,
    imagePosition: 'center 30%',
  },
  {
    id: 2,
    title: 'Banginwar Marketing',
    type: 'Agriculture Business',
    desc: 'A 50-year agriculture business now in its third generation, covering manufacturing, wholesale and retail of agriculture products, with four offices and a combined turnover of ₹90 crore.',
    image: '/banginwar-shop.webp',
    imageWidth: 1200,
    imageHeight: 1278,
    imagePosition: 'center 30%',
  },
  {
    id: 3,
    title: 'AAI',
    type: 'Enterprise AI',
    desc: 'Co-founder and CTO of AAI, a company that engineers bespoke AI systems built around a business\'s own operations. Its motto: the only answer we know is yes.',
    image: '/aai-emblem.webp',
    imageWidth: 1060,
    imageHeight: 1060,
    imagePosition: 'center',
    imageIsGraphic: true,
  },
  {
    id: 4,
    title: 'Aswaad by Vijaya',
    type: 'Restaurant Venture',
    desc: 'A pure vegetarian Indian restaurant in Wardhaman Nagar, Nagpur, serving traditional Indian food and thalis.',
    image: '/aswaad-by-vijaya.webp',
    imageWidth: 1600,
    imageHeight: 1200,
    imagePosition: 'center 40%',
  },
  {
    id: 5,
    title: 'Modicare',
    type: 'Franchised Business Network',
    desc: `Started at ${facts.networkStartAge}: a franchised business network of ${facts.networkMembers.toLocaleString('en-US')}+ people, built through door-to-door marketing. It crossed ₹10 lakh in revenue and paid a first salary of ₹2.5 lakh in the fifth month, and taught self-growth and marketing first-hand.`,
    image: '/modicare-network.webp',
    imageWidth: 1600,
    imageHeight: 1200,
    imagePosition: 'center 35%',
  },
  {
    id: 6,
    title: 'Drip!n',
    type: 'Café Venture',
    desc: 'A café built from an empty space in just 9 days. Drip!n is its own coffee-and-toast brand, run alongside a Belgium Waffle Express franchise.',
    image: '/dripin.webp',
    imageWidth: 1600,
    imageHeight: 1200,
    imagePosition: 'center 30%',
  },
];