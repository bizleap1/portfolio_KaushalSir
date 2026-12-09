import { paths } from './site.ts';

export interface NavItem {
  name: string;
  href: string;
  external?: boolean;
}

/**
 * Shared navbar configuration:
 * - Left wordmark: “K.B” → `/`
 * - Right text links: ABOUT · WORK · SPEAKING · VENTURES · CONTACT (`/#contact`)
 */
export const sharedNav: NavItem[] = [
  { name: 'About', href: paths.about },
  { name: 'Work', href: paths.caseStudies },
  { name: 'Speaking', href: paths.speaking },
  { name: 'Ventures', href: paths.ventures },
  { name: 'Contact', href: '/#contact' },
];

export const wordmarkItem: NavItem = {
  name: 'K.B',
  href: paths.home,
};

// Aliases for compatibility
export const navItems = sharedNav;
export const homeNav = sharedNav;
export const pageNav = sharedNav;