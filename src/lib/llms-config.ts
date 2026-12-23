// @polsia:user-owned — per-app content for /llms.txt (route.ts is
// framework-owned). Applied only when the deploy is indexable (SEO_INDEXABLE).
//
// The SHAPE (types) is framework-owned in src/lib/llms.ts; here you declare the
// VALUE. The `## Pages` list is generated for you from the public
// routes in src/lib/nav.ts + src/lib/seo-routes.ts — enrich it here with an
// intro, per-page descriptions, extra curated sections, and an `## Optional`
// section. Example:
//
//   export const llmsConfig: LlmsConfig = {
//     intro: 'Acme helps teams ship faster with a hosted CI pipeline.',
//     pageDescriptions: {
//       '/': 'Product overview and sign-up.',
//       '/pricing': 'Plans, limits, and pricing.',
//     },
//     sections: [
//       {
//         title: 'Docs',
//         links: [
//           { label: 'API reference', href: '/docs/api', description: 'REST endpoints.' },
//           { label: 'Status', href: 'https://status.acme.com' }, // external URL, kept as-is
//         ],
//       },
//     ],
//     optional: [{ label: 'Changelog', href: '/changelog' }],
//   };
import type { LlmsConfig } from '@/lib/llms';

export const llmsConfig: LlmsConfig = {
  intro: "VITALIS GLOBAL CARE UG is building a multilingual recruitment and career platform connecting internationally trained nurses who are legally eligible to pursue opportunities in Germany with German healthcare employers. The pathway is designed to coordinate language learning, qualification recognition guidance, employer matching, visa preparation, relocation and post-arrival integration. Outcomes depend on individual circumstances and are not guaranteed.",
  pageDescriptions: {
    '/': 'Overview of the VITALIS GLOBAL CARE pathway and its nurse and employer audiences.',
    '/for-nurses': 'Career pathway information for internationally trained nurses considering Germany.',
    '/for-employers': 'Responsible international nursing recruitment for German healthcare employers.',
    '/nursing-jobs-in-germany': 'Verified nursing vacancies; no vacancies are currently published.',
    '/german-language-academy': 'Information about German language support for nursing careers.',
    '/qualification-recognition': 'General information about nursing qualification recognition in Germany.',
    '/visa-immigration': 'General information about visa preparation and immigration steps.',
    '/relocation': 'Relocation and post-arrival integration pathway information.',
    '/fair-recruitment': 'The company’s stated priorities for transparent, employer-pays recruitment.',
    '/contact': 'Contact VITALIS GLOBAL CARE by email or prepare an email inquiry.',
  },
};
