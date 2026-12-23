// @polsia:user-owned — verified organization details for search crawlers.
import { headers } from 'next/headers';
import { siteDescription, siteName } from '@/lib/brand';
import { siteUrl } from '@/lib/site';

export async function OrganizationStructuredData() {
  const nonce = process.env.POLSIA_STATIC_CHECK ? undefined : (await headers()).get('x-nonce') ?? undefined;
  const data = {
    '@context': 'https://schema.org',
    '@type': 'Organization',
    name: 'VITALIS GLOBAL CARE UG',
    alternateName: siteName,
    url: siteUrl,
    email: 'vitalis-global-care-ug-2@polsia.io',
    description: siteDescription,
    areaServed: { '@type': 'Country', name: 'Germany' },
  };
  return <script nonce={nonce} type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(data).replace(/</g, '\\u003c') }} />;
}
