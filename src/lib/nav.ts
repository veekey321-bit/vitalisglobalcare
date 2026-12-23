// @polsia:user-owned — app navigation rendered by SiteNav/SiteFooter and read by
// the sitemap. Edit it as pages are added or removed.
// This list is a convenience, not module registration.

export type NavGroup = 'primary' | 'secondary' | 'footer';

export interface NavItem {
  /** Visible link text. */
  label: string;
  /** App route, e.g. '/' or '/dashboard'. */
  href: string;
  /** Where it renders: top-nav 'primary'/'secondary', or 'footer'. */
  group: NavGroup;
  /** Group `primary` items into a dropdown: items sharing a `menu` value collapse
   *  into one "<menu> ⌄" top-bar slot (e.g. `menu: 'Resources'` on Blog/Docs/
   *  Changelog). Keeps the bar short. Ignored for 'secondary'/'footer'. */
  menu?: string;
  /** When true, render only if a session exists (see site-nav.tsx). */
  requiresAuth?: boolean;
  /** Sort key within a group (ascending); unordered items fall to the end. */
  order?: number;
}

// Keep the bar short: ~3-5 primary slots, group the tail with `menu`, push the
// rest to 'footer' (SiteNav overflows extras into a "More" dropdown). Example:
//   { label: 'Pricing', href: '/pricing', group: 'primary' },
//   { label: 'Blog',    href: '/blog',    group: 'primary', menu: 'Resources' },
//   { label: 'Docs',    href: '/docs',    group: 'primary', menu: 'Resources' },
//   { label: 'Sign in', href: '/login',   group: 'secondary' },
export const navItems: NavItem[] = [
  { label: 'For nurses', href: '/for-nurses', group: 'primary', order: 1 },
  { label: 'For employers', href: '/for-employers', group: 'primary', order: 2 },
  { label: 'Nursing jobs', href: '/nursing-jobs-in-germany', group: 'primary', order: 3 },
  { label: 'Qualification recognition', href: '/qualification-recognition', group: 'primary', menu: 'Guidance', order: 4 },
  { label: 'German language academy', href: '/german-language-academy', group: 'primary', menu: 'Guidance', order: 5 },
  { label: 'Visa & immigration', href: '/visa-immigration', group: 'primary', menu: 'Guidance', order: 6 },
  { label: 'Relocation', href: '/relocation', group: 'primary', menu: 'Guidance', order: 7 },
  { label: 'About', href: '/about', group: 'primary', order: 8 },
  { label: 'Contact', href: '/contact', group: 'secondary', order: 1 },
  { label: 'Resources', href: '/resources', group: 'footer', order: 1 },
  { label: 'Impressum', href: '/impressum', group: 'footer', order: 10 },
  { label: 'Privacy', href: '/privacy', group: 'footer', order: 11 },
  { label: 'Cookies', href: '/cookies', group: 'footer', order: 12 },
  { label: 'Terms', href: '/terms', group: 'footer', order: 13 },
  { label: 'Fair recruitment', href: '/fair-recruitment', group: 'footer', order: 14 },
  { label: 'Complaints', href: '/complaints', group: 'footer', order: 15 },
];
