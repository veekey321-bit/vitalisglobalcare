// @polsia:user-owned — programmatic SEO URLs for /sitemap.xml: dynamic [slug]
// pages (e.g. /champions/[slug]) that aren't in the nav menu. Edit this file,
// never src/app/sitemap.ts (framework-owned). Return one entry per page with an
// app-absolute `path` ('/...'); may be async to fetch data. Return [] if none.
//
//   export async function seoRoutes(): Promise<SeoRoute[]> {
//     const items = await getItems();
//     return items.map((i) => ({ path: `/items/${i.slug}`, priority: 0.6 }));
//   }
import type { MetadataRoute } from 'next';

/** App-absolute `path` (e.g. /items/aatrox) + optional Next sitemap fields. */
export type SeoRoute = { path: string } & Omit<MetadataRoute.Sitemap[number], 'url'>;

export async function seoRoutes(): Promise<SeoRoute[]> {
  const slugs = [
    'for-nurses', 'for-employers', 'nursing-jobs-in-germany', 'german-language-academy',
    'qualification-recognition', 'visa-immigration', 'relocation', 'about', 'resources',
    'contact', 'impressum', 'privacy', 'cookies', 'terms', 'fair-recruitment', 'complaints',
  ];
  return [
    { path: '/de', changeFrequency: 'weekly', priority: 1 },
    ...slugs.map((slug) => ({ path: `/de/${slug}`, changeFrequency: 'monthly' as const, priority: 0.5 })),
  ];
}
