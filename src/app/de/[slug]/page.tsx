// @polsia:user-owned — public German information pages.
import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { DetailPage, pageMetadata, SiteFrame } from '@/components/custom/public-site';
import { getPublicPage, slugs } from '@/lib/public-pages';

export function generateStaticParams() {
  return slugs.map((slug) => ({ slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const page = getPublicPage(slug, 'de');
  if (!page) return {};
  return pageMetadata(page, slug, 'de');
}

export default async function GermanContentPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const page = getPublicPage(slug, 'de');
  if (!page) notFound();
  return <SiteFrame language="de" switchPath={`/${slug}`}><DetailPage page={page} slug={slug} language="de" /></SiteFrame>;
}
