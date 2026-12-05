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
    desc: `A specialized team of ${facts.teamSize}+ professionals scaling brands across diverse sectors.`,
    image: '/bizleap-office.webp',
    imageWidth: 1400,
    imageHeight: 1395,
    imagePosition: 'center 30%',
  },
  {
    id: 2,
    title: 'Banginwar Marketing',
    type: 'Agriculture Business',
    desc: 'Modernizing agriculture through strategic retail and agritech marketing.',
    image: '/banginwar-shop.webp',
    imageWidth: 1200,
    imageHeight: 1278,
    imagePosition: 'center 30%',
  },
  {
    id: 3,
    title: 'AAI',
    type: 'AI Software & Product',
    desc: 'Building next-gen AI tools designed for marketing precision and automation.',
    image: '/aai-emblem.webp',
    imageWidth: 1060,
    imageHeight: 1060,
    imagePosition: 'center',
    imageIsGraphic: true,
  },
  {
    id: 4,
    // NOTE: spelling unified to "Aswaad by Vijaye" (timeline spelling). Confirm the official brand spelling.
    title: 'Aswaad by Vijaye',
    type: 'Restaurant Venture',
    desc: 'Redefining gourmet experiences through premium storytelling and hospitality.',
    image: '/aswaad-by-vijaya.webp',
    imageWidth: 1600,
    imageHeight: 1200,
    imagePosition: 'center 40%',
  },
  {
    id: 5,
    title: 'Modicare',
    type: 'Franchised Business Network',
    desc: `Leading a massive distribution network of ${facts.networkMembers.toLocaleString('en-US')}+ individuals, focused on self-growth and sales operations.`,
    image: '/modicare-network.webp',
    imageWidth: 1600,
    imageHeight: 1200,
    imagePosition: 'center 35%',
  },
  {
    id: 6,
    title: 'Drip!n',
    type: 'Café Venture',
    desc: 'Chai, coffee and desserts served in a warm, modern café setting.',
    image: '/dripin.webp',
    imageWidth: 1600,
    imageHeight: 1200,
    imagePosition: 'center 30%',
  },
];