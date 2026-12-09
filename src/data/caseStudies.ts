export interface CaseStudy {
  id: number;
  /** url-safe id, used for #anchors on the case-studies page */
  slug: string;
  title: string;
  category: string;
  desc: string;
  /** Concise one-line summary for homepage cards */
  shortDesc?: string;
  tags: string[];
  image: string;
  imageWidth: number;
  imageHeight: number;
  /**
   * OPTIONAL — add real proof here and the /case-studies/ page renders it automatically.
   * (Numbers, client quotes and screenshots are the strongest ranking + conversion assets.)
   */
  results?: string[];
  quote?: { text: string; author: string };
}

export const caseStudies: CaseStudy[] = [
  {
    id: 1,
    slug: 'solar-manufacturing-linkedin-strategy',
    title: 'Solar Manufacturing LinkedIn Strategy',
    category: 'B2B Tech',
    desc: 'ECE India (ECE Solar) is a solar PV module manufacturer from Amravati, Maharashtra, founded in 2010. Bizleap developed its LinkedIn content plan: corporate-focused messaging for B2B decision-makers that positions the brand as an industry thought leader.',
    shortDesc: 'LinkedIn thought leadership for ECE India, a solar module manufacturer.',
    tags: ['B2B', 'LinkedIn', 'Thought Leadership'],
    image: '/case_study_solar.webp',
    imageWidth: 1600,
    imageHeight: 1200,
  },
  {
    id: 2,
    slug: 'mmm-hotels-brand-strategy',
    title: 'MMM Hotels Brand Strategy',
    category: 'Hospitality',
    desc: 'Brand strategy for MMM Hotels, the flagship hospitality brand of MMM Hospitality & Entertainment LLP, Pune. Built around its principles of meaningful hospitality, memorable experiences and modern luxury.',
    shortDesc: 'Brand strategy for a Pune hospitality group built on modern luxury.',
    tags: ['Brand Strategy', 'Hospitality', 'Positioning'],
    image: '/case_study_mmm.webp',
    imageWidth: 1600,
    imageHeight: 1200,
  },
  {
    id: 3,
    slug: 'icw-by-suko-brand-strategy',
    title: 'Indian Corporate Wear (ICW) by SUKO',
    category: 'Fashion',
    desc: 'Brand and go-to-market strategy for Indian Corporate Wear (ICW) by SUKO, a premium women\'s executive workwear brand: positioning, competitor analysis, website and launch roadmap.',
    shortDesc: 'Positioning and launch strategy for a premium women\'s workwear brand.',
    tags: ['Brand Strategy', 'Fashion', 'Go-to-Market'],
    image: '/case_study_icw.webp',
    imageWidth: 1600,
    imageHeight: 1200,
  },
  {
    id: 4,
    slug: 'asma-digital-growth-strategy',
    title: 'ASMA – Advait Share Market Academy',
    category: 'Education',
    desc: 'Digital audit, Instagram and Meta Ads strategy and a 6-month plan to take a Nagpur-based share market academy from an offline model to a national online audience.',
    shortDesc: 'Digital strategy to scale a Nagpur academy to a national online audience.',
    tags: ['Digital Strategy', 'Meta Ads', 'Education'],
    image: '/case_study_asma.webp',
    imageWidth: 1600,
    imageHeight: 1200,
  },
];