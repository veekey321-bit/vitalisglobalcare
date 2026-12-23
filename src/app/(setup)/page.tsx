// @polsia:user-owned — compose the public home from the product brief.
import type { Metadata } from 'next';
import { HomePage as LandingHomePage, SiteFrame } from '@/components/custom/public-site';
import { siteDescription, siteName } from '@/lib/brand';

export const metadata: Metadata = {
  title: { absolute: siteName },
  description: siteDescription,
  alternates: { canonical: '/', languages: { en: '/', de: '/de' } },
};

export default function HomePage() {
  return (
    <SiteFrame>
      <HomePageContent />
    </SiteFrame>
  );
}

function HomePageContent() {
  return <LandingHomePage />;
}
