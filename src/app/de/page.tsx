// @polsia:user-owned — German home page.
import type { Metadata } from 'next';
import { HomePage, SiteFrame } from '@/components/custom/public-site';
import { pageMetadata } from '@/components/custom/public-site';

const homePage = {
  title: 'Ihre Pflegekarriere in Deutschland beginnt hier.',
  eyebrow: 'Internationale Pflegekarrieren',
  intro: "Internationale Pflegefachkräfte für die Zukunft der Gesundheitsversorgung in Deutschland.",
  sections: [],
};

export const metadata: Metadata = {
  ...pageMetadata(homePage, '', 'de'),
  alternates: { canonical: '/de', languages: { en: '/', de: '/de' } },
};

export default function GermanHomePage() {
  return <SiteFrame language="de"><HomePage language="de" /></SiteFrame>;
}
