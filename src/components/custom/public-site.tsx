// @polsia:user-owned — public company website and shared marketing frame.

import { ArrowRight, Globe2, HeartHandshake, ShieldCheck } from 'lucide-react';
import type { Metadata } from 'next';
import Image from 'next/image';
import Link from 'next/link';
import type { ReactNode } from 'react';
import { ContactForm } from '@/components/custom/contact-form';
import { LanguageAttribute } from '@/components/custom/language-attribute';
import { MobileNavDetails } from '@/components/custom/mobile-nav-details';
import { MotionKitProvider } from '@/components/custom/motion-kit/motion-kit-provider';
import { Reveal } from '@/components/custom/motion-kit/reveal';
import { OrganizationStructuredData } from '@/components/custom/organization-structured-data';
import { siteDescription, siteName } from '@/lib/brand';
import type { PublicPage } from '@/lib/public-pages';

export const heroPhoto =
  'https://cdn.polsia.com/generated-media/company_1083542/ad270388-ebc8-494f-b6c1-10b1edc4a366.png';
const brandLogo =
  'https://cdn.polsia.com/company_1083542/chat/e47f3b32-911e-4032-88da-e0d9800cacc5.png';

const labels = {
  en: {
    nurses: 'For nurses',
    employers: 'For employers',
    choosePath: 'Choose your path',
    nursePath: 'For nurses',
    employerPath: 'German healthcare employers',
    jobs: 'Nursing jobs',
    guidance: 'Guidance',
    language: 'Language academy',
    recognition: 'Recognition',
    visa: 'Visa & immigration',
    relocation: 'Relocation',
    about: 'About',
    resources: 'Resources',
    contact: 'Contact',
    menu: 'Menu',
    getInTouch: 'Talk to our team',
    tagline: "Connecting Global Nursing Talent with Germany's Healthcare Future.",
    footer: 'A coordinated pathway for international nursing careers in Germany.',
    legal: 'Information',
    fair: 'Fair recruitment',
    complaints: 'Complaints',
  },
  de: {
    nurses: 'Für Pflegefachkräfte',
    employers: 'Für Arbeitgeber',
    choosePath: 'Wählen Sie Ihren Weg',
    nursePath: 'Für Pflegefachkräfte',
    employerPath: 'Arbeitgeber im deutschen Gesundheitswesen',
    jobs: 'Pflegejobs',
    guidance: 'Orientierung',
    language: 'Sprachakademie',
    recognition: 'Anerkennung',
    visa: 'Visum & Einwanderung',
    relocation: 'Umzug',
    about: 'Über uns',
    resources: 'Ressourcen',
    contact: 'Kontakt',
    menu: 'Menü',
    getInTouch: 'Team kontaktieren',
    tagline: "Connecting Global Nursing Talent with Germany's Healthcare Future.",
    footer: 'Ein koordinierter Weg für internationale Pflegekarrieren in Deutschland.',
    legal: 'Informationen',
    fair: 'Faire Vermittlung',
    complaints: 'Beschwerden',
  },
};

export function localizedHref(href: string, language: 'en' | 'de') {
  if (/^(mailto:|https?:)/.test(href)) return href;
  const path = href.startsWith('/') ? href : `/${href}`;
  const englishPath = path === '/de' ? '/' : path.startsWith('/de/') ? path.slice(3) : path;
  return language === 'de' ? (englishPath === '/' ? '/de' : `/de${englishPath}`) : englishPath;
}

function BrandMark({
  language,
  priority = false,
  footer = false,
}: {
  language: 'en' | 'de';
  priority?: boolean;
  footer?: boolean;
}) {
  return (
    <Link
      className="brand-lockup"
      href={localizedHref('/', language)}
      aria-label={
        language === 'de' ? 'VITALIS GLOBAL CARE UG — Startseite' : 'VITALIS GLOBAL CARE UG — home'
      }
    >
      <Image
        className={footer ? 'brand-image brand-image--footer' : 'brand-image'}
        src={brandLogo}
        alt={language === 'de' ? 'Logo von VITALIS GLOBAL CARE UG' : 'VITALIS GLOBAL CARE UG logo'}
        width={1774}
        height={887}
        priority={priority}
        sizes={footer ? '(max-width: 560px) 84vw, 320px' : '(max-width: 560px) 58vw, 230px'}
      />
    </Link>
  );
}

function MainLinks({ language }: { language: 'en' | 'de' }) {
  const l = labels[language];
  return (
    <>
      <Link href={localizedHref('/for-nurses', language)}>{l.nurses}</Link>
      <Link href={localizedHref('/for-employers', language)}>{l.employers}</Link>
      <Link href={localizedHref('/nursing-jobs-in-germany', language)}>{l.jobs}</Link>
      <details className="nav-guidance">
        <summary>{l.guidance}</summary>
        <div className="nav-popover">
          <Link href={localizedHref('/german-language-academy', language)}>{l.language}</Link>
          <Link href={localizedHref('/qualification-recognition', language)}>{l.recognition}</Link>
          <Link href={localizedHref('/visa-immigration', language)}>{l.visa}</Link>
          <Link href={localizedHref('/relocation', language)}>{l.relocation}</Link>
        </div>
      </details>
      <Link href={localizedHref('/about', language)}>{l.about}</Link>
    </>
  );
}

export function SiteHeader({
  language = 'en',
  switchPath = '/',
}: {
  language?: 'en' | 'de';
  switchPath?: string;
}) {
  const l = labels[language];
  const other = language === 'en' ? 'de' : 'en';
  return (
    <header className="site-header" lang={language}>
      <div className="site-header-inner">
        <BrandMark language={language} priority />
        <nav className="desktop-nav" aria-label={language === 'de' ? 'Hauptnavigation' : 'Primary'}>
          <MainLinks language={language} />
        </nav>
        <div className="header-actions">
          <Link
            className="language-switch"
            href={localizedHref(switchPath, other)}
            aria-label={language === 'en' ? 'Auf Deutsch anzeigen' : 'View in English'}
          >
            <Globe2 size={15} aria-hidden="true" />
            <span>{other.toUpperCase()}</span>
          </Link>
          <Link className="header-contact" href={localizedHref('/contact', language)}>
            {l.getInTouch}
            <ArrowRight size={15} aria-hidden="true" />
          </Link>
          <MobileNavDetails label={l.menu}>
            <MainLinks language={language} />
            <Link href={localizedHref('/resources', language)}>{l.resources}</Link>
            <Link href={localizedHref('/contact', language)}>{l.contact}</Link>
            <Link href={localizedHref(switchPath, other)}>{other.toUpperCase()}</Link>
          </MobileNavDetails>
        </div>
      </div>
    </header>
  );
}

export function SiteFooter({ language = 'en' }: { language?: 'en' | 'de' }) {
  const l = labels[language];
  return (
    <footer className="site-footer" lang={language}>
      <div className="footer-main">
        <div className="footer-brand">
          <BrandMark language={language} footer />
          <p>{l.footer}</p>
          <a className="footer-email" href="mailto:vitalis-global-care-ug-2@polsia.io">
            vitalis-global-care-ug-2@polsia.io
          </a>
        </div>
        <div className="footer-links">
          <div>
            <h2>{l.resources}</h2>
            <Link href={localizedHref('/resources', language)}>{l.resources}</Link>
            <Link href={localizedHref('/nursing-jobs-in-germany', language)}>{l.jobs}</Link>
            <Link href={localizedHref('/about', language)}>{l.about}</Link>
          </div>
          <div>
            <h2>{l.legal}</h2>
            <Link href={localizedHref('/impressum', language)}>Impressum</Link>
            <Link href={localizedHref('/privacy', language)}>
              {language === 'de' ? 'Datenschutz' : 'Privacy'}
            </Link>
            <Link href={localizedHref('/cookies', language)}>
              {language === 'de' ? 'Cookies' : 'Cookies'}
            </Link>
            <Link href={localizedHref('/terms', language)}>
              {language === 'de' ? 'Nutzungsbedingungen' : 'Terms'}
            </Link>
          </div>
          <div>
            <h2>{l.fair}</h2>
            <Link href={localizedHref('/fair-recruitment', language)}>{l.fair}</Link>
            <Link href={localizedHref('/complaints', language)}>{l.complaints}</Link>
            <Link href={localizedHref('/contact', language)}>{l.contact}</Link>
          </div>
        </div>
      </div>
      <div className="footer-bottom">
        <span>© {new Date().getFullYear()} VITALIS GLOBAL CARE UG</span>
        <span>{l.tagline}</span>
      </div>
    </footer>
  );
}

export function SiteFrame({
  children,
  language = 'en',
  switchPath = '/',
}: {
  children: ReactNode;
  language?: 'en' | 'de';
  switchPath?: string;
}) {
  return (
    <>
      <LanguageAttribute language={language} />
      <SiteHeader language={language} switchPath={switchPath} />
      {children}
      <SiteFooter language={language} />
    </>
  );
}

const steps = [
  [
    '01',
    'International recruitment',
    'Start with a careful eligibility conversation and role discussion.',
  ],
  ['02', 'German language training', 'Build language skills for the goals you are pursuing.'],
  [
    '03',
    'Qualification recognition',
    'Clarify the recognition steps that may apply; the responsible authority decides.',
  ],
  ['04', 'Employer matching', 'Explore a role when a verified opportunity is available.'],
  ['05', 'Employment coordination', 'Align expectations, requirements and next steps.'],
  [
    '06',
    'Visa assistance',
    'Prepare for the relevant process; approval remains with the responsible authority.',
  ],
  ['07', 'Relocation', 'Plan travel, accommodation and practical arrangements where available.'],
  ['08', 'Post-arrival integration', 'Plan support for the transition into work and daily life.'],
];

const deSteps = [
  [
    '01',
    'Internationale Rekrutierung',
    'Voraussetzungen und Rollenwünsche in einem ersten Gespräch klären.',
  ],
  ['02', 'Deutschsprachtraining', 'Sprachkenntnisse passend zu Ihren Zielen aufbauen.'],
  [
    '03',
    'Anerkennung der Qualifikation',
    'Mögliche Schritte klären; die zuständige Behörde entscheidet.',
  ],
  ['04', 'Arbeitgeber-Matching', 'Eine Rolle prüfen, sobald eine bestätigte Stelle verfügbar ist.'],
  [
    '05',
    'Koordination der Beschäftigung',
    'Erwartungen, Anforderungen und nächste Schritte abstimmen.',
  ],
  [
    '06',
    'Unterstützung bei Visumverfahren',
    'Auf den Prozess vorbereiten; die zuständige Behörde entscheidet.',
  ],
  [
    '07',
    'Umzugsplanung',
    'Reise, Unterkunft und praktische Vorkehrungen planen, sofern verfügbar.',
  ],
  ['08', 'Integration nach der Ankunft', 'Den Übergang in Arbeit und Alltag planen.'],
];

const resourceRoutes: Record<'en' | 'de', Record<string, string>> = {
  en: {
    'Qualification recognition': '/qualification-recognition',
    'For nurses': '/for-nurses',
    'German language academy': '/german-language-academy',
    'Visa & immigration': '/visa-immigration',
    Relocation: '/relocation',
  },
  de: {
    Anerkennung: '/qualification-recognition',
    'Für Pflegefachkräfte': '/for-nurses',
    'Deutsch-Sprachakademie': '/german-language-academy',
    'Visum & Einwanderung': '/visa-immigration',
    Umzug: '/relocation',
  },
};

export function HomePage({ language = 'en' }: { language?: 'en' | 'de' }) {
  const l = labels[language];
  const german = language === 'de';
  const pathway = german ? deSteps : steps;
  return (
    <MotionKitProvider>
      <main lang={language}>
        <OrganizationStructuredData />
        <section className={german ? 'home-hero home-hero--de' : 'home-hero'}>
          <Reveal as="div" trigger="load" className="home-hero-copy">
            <p className="eyebrow">
              {german ? 'Internationale Pflegekarrieren' : 'International nursing careers'}
            </p>
            <h1>
              {german
                ? 'IHRE PFLEGEKARRIERE IN DEUTSCHLAND BEGINNT HIER.'
                : 'YOUR NURSING CAREER IN GERMANY STARTS HERE.'}
            </h1>
            <p className="hero-tagline">
              Connecting Global Nursing Talent with Germany's Healthcare Future.
            </p>
            <div className="hero-actions">
              <Link
                className="button-primary"
                href={localizedHref('/nursing-jobs-in-germany', language)}
              >
                {german ? 'PFLEGEJOBS FINDEN' : 'FIND NURSING JOBS'}
                <ArrowRight size={17} aria-hidden="true" />
              </Link>
              <Link className="button-secondary" href={localizedHref('/for-employers', language)}>
                {german ? 'INTERNATIONALE PFLEGEKRÄFTE EINSTELLEN' : 'HIRE INTERNATIONAL NURSES'}
                <ArrowRight size={17} aria-hidden="true" />
              </Link>
            </div>
            <nav className="path-choice" aria-labelledby="path-choice-title">
              <p className="path-choice-title" id="path-choice-title">
                {l.choosePath}
              </p>
              <div className="path-choice-options">
                <Link className="path-choice-option" href="#for-nurses">
                  <span>{l.nursePath}</span>
                  <ArrowRight size={16} aria-hidden="true" />
                </Link>
                <Link className="path-choice-option" href="#for-employers">
                  <span>{l.employerPath}</span>
                  <ArrowRight size={16} aria-hidden="true" />
                </Link>
              </div>
            </nav>
            <p className="hero-note">
              {german
                ? 'Deutschland ist der Zielmarkt. Internationale Vermittlung setzt die rechtliche Berechtigung voraus.'
                : 'Germany is the market. International recruitment is subject to legal eligibility.'}
            </p>
          </Reveal>
          <Reveal as="figure" trigger="load" delay={0.08} className="hero-visual">
            <Image
              className="hero-photo"
              src={heroPhoto}
              alt={
                german
                  ? 'Pflegefachkraft in einem hellen, modernen Krankenhausflur'
                  : 'Nurse in a light, modern hospital corridor'
              }
              fill
              priority
              sizes="(max-width: 560px) 100vw, (max-width: 820px) 45vw, 48vw"
            />
            <figcaption>
              <span className="caption-dot"></span>
              {german ? 'Ein Weg. Klare nächste Schritte.' : 'One pathway. Clear next steps.'}
            </figcaption>
            <span className="hero-image-index" aria-hidden="true">
              DE · 01
            </span>
          </Reveal>
        </section>

        <div className="positioning-strip">
          <span>{german ? 'Pflegefachkräfte weltweit' : 'Nursing talent worldwide'}</span>
          <i></i>
          <span>{german ? 'Arbeitgeber in Deutschland' : 'Healthcare employers in Germany'}</span>
          <i></i>
          <span>
            {german ? 'Vermittlungskosten trägt der Arbeitgeber' : 'Employer-pays recruitment'}
          </span>
        </div>

        <section className="intro-section section-wrap">
          <div className="section-kicker">
            <span>01</span>
            <span>{german ? 'DER WEG' : 'THE PATHWAY'}</span>
          </div>
          <div className="intro-grid">
            <h2>
              {german
                ? 'Ein vernetzter Weg vom ersten Gespräch bis zur Ankunft.'
                : 'One connected route from the first conversation to arrival.'}
            </h2>
            <div>
              <p>
                {german
                  ? 'VITALIS GLOBAL CARE bringt wichtige Schritte einer internationalen Pflegekarriere zusammen: Sprachlernen, Orientierung zur Anerkennung, Arbeitgebervermittlung, Visavorbereitung, Umzug und Integration.'
                  : 'VITALIS GLOBAL CARE brings together the parts of an international nursing career pathway: language learning, recognition guidance, employer matching, visa preparation, relocation and integration.'}
              </p>
              <Link className="text-link" href={localizedHref('/for-nurses', language)}>
                {german ? 'Weg für Pflegefachkräfte' : 'Explore the nurse pathway'}
                <ArrowRight size={16} aria-hidden="true" />
              </Link>
            </div>
          </div>
          <div className="steps-grid">
            {pathway.map(([number, title, text]) => (
              <article className="step-item" key={number}>
                <span className="step-number">{number}</span>
                <h3>{title}</h3>
                <p>{text}</p>
              </article>
            ))}
          </div>
          <p className="pathway-disclaimer">
            {german
              ? 'Voraussetzungen, Verfügbarkeit und Ergebnisse variieren je nach Einzelfall. Eine Stelle, Anerkennung oder ein Visum wird nicht garantiert.'
              : 'Eligibility, availability and outcomes vary by individual circumstances. A job, recognition or visa approval is not guaranteed.'}
          </p>
        </section>

        <section className="why-section section-wrap" aria-labelledby="why-title">
          <div className="section-kicker">
            <span>02</span>
            <span>{german ? 'WARUM VITALIS' : 'WHY VITALIS'}</span>
          </div>
          <h2 className="why-title" id="why-title">
            {german
              ? 'Ein koordinierter Weg mit klaren Erwartungen.'
              : 'A coordinated pathway with clear expectations.'}
          </h2>
          <div className="why-grid">
            <Reveal as="article" className="why-card">
              <Globe2 size={23} aria-hidden="true" />
              <h3>{german ? 'Acht Schritte zusammenführen' : 'Bring the pathway together'}</h3>
              <p>
                {german
                  ? 'Die Schritte von Sprache und Anerkennung bis Umzug und Integration werden gemeinsam erklärt.'
                  : 'The steps from language and recognition through relocation and integration are presented together.'}
              </p>
            </Reveal>
            <Reveal as="article" delay={0.06} className="why-card">
              <HeartHandshake size={23} aria-hidden="true" />
              <h3>{german ? 'Arbeitgeberfinanzierte Vermittlung' : 'Employer-pays recruitment'}</h3>
              <p>
                {german
                  ? 'Die Vermittlungskosten trägt der Arbeitgeber. Klären Sie Umfang und mögliche Kosten vor Beginn.'
                  : 'Recruitment is employer-pays. Discuss the proposed scope and any costs before a process begins.'}
              </p>
            </Reveal>
            <Reveal as="article" delay={0.12} className="why-card">
              <ShieldCheck size={23} aria-hidden="true" />
              <h3>{german ? 'Individuelle Voraussetzungen' : 'Individual eligibility'}</h3>
              <p>
                {german
                  ? 'Rechtliche Voraussetzungen und Entscheidungen hängen von der einzelnen Situation und den zuständigen Behörden ab.'
                  : 'Legal eligibility and decisions depend on each person’s circumstances and the responsible authorities.'}
              </p>
            </Reveal>
          </div>
        </section>

        <section className="map-section" id="recruitment-map" aria-labelledby="map-section-title">
          <div className="map-inner section-wrap">
            <div className="map-copy">
              <div className="section-kicker">
                <span>03</span>
                <span>
                  {german
                    ? 'KARTE ZUR INTERNATIONALEN REKRUTIERUNG'
                    : 'INTERNATIONAL RECRUITMENT MAP'}
                </span>
              </div>
              <h2 id="map-section-title">
                {german
                  ? 'Deutschland im Mittelpunkt des Wegs.'
                  : 'Germany at the center of the pathway.'}
              </h2>
              <p>
                {german
                  ? 'Diese illustrative Übersicht zeigt ausschließlich den Zielmarkt Deutschland. Herkunftsländer und Vermittlungswege sind noch nicht bestätigt.'
                  : 'This illustrative overview shows Germany as the market. Origin countries and recruitment routes have not been confirmed.'}
              </p>
              <p className="map-placeholder-note">
                {german
                  ? 'Bearbeitbarer Platzhalter: Herkunftsregionen und Routen vor Veröffentlichung prüfen.'
                  : 'Editable placeholder: confirm origin regions and routes before publication.'}
              </p>
            </div>
            <figure className="illustrative-map">
              <svg viewBox="0 0 720 390" role="img" aria-labelledby="map-title map-description">
                <title id="map-title">
                  {german
                    ? 'Illustrative Weltkarte mit Deutschland als Zielmarkt'
                    : 'Illustrative world map showing Germany as the market'}
                </title>
                <desc id="map-description">
                  {german
                    ? 'Schematische Kontinente ohne bestätigte Herkunftsorte oder Vermittlungsrouten.'
                    : 'Schematic continents with no confirmed origin locations or recruitment routes.'}
                </desc>
                <path
                  className="map-land"
                  d="M70 95 106 62l58-11 42 16 11 25 39 5 18 27-22 21-7 24-39 12-15 27-34 6-20 31-32-6-17-34-40-8-18-33-30-15 6-31-15-25 20-20-11-18Z"
                />
                <path
                  className="map-land"
                  d="m213 228 27 14 17 33-10 35-19 25-14-27-19-16 6-31-14-19Z"
                />
                <path
                  className="map-land"
                  d="m322 77 36-16 45 12 28-4 27 17-13 20-36 4-13 22-28-4-10 22-25-3-10-26-23-6-4-20-19-10Z"
                />
                <path
                  className="map-land"
                  d="m358 146 43-6 33 15 22 35-12 56-30 51-36-14-20-39-24-22 6-42-18-20Z"
                />
                <path
                  className="map-land"
                  d="m450 74 52-17 62 14 39 27-15 25-38 5-25 25-34-12-12-22-37-2-11-22-29-6Z"
                />
                <path
                  className="map-land"
                  d="m559 221 39-13 44 12 33 31-12 24-36 10-26 25-28-8-8-32-29-18Z"
                />
                <path
                  className="map-grid-line"
                  d="M40 195h640M360 25v340M95 72l520 245M615 72 95 317"
                />
                <circle className="map-market-halo" cx="389" cy="111" r="20" />
                <circle className="map-market-dot" cx="389" cy="111" r="6" />
                <text className="map-label" x="405" y="105">
                  {german ? 'Deutschland' : 'Germany'}
                </text>
              </svg>
              <figcaption>
                {german
                  ? 'Illustrativ · keine bestätigten Herkunftsländer oder Vermittlungswege'
                  : 'Illustrative · no confirmed origin countries or recruitment routes'}
              </figcaption>
            </figure>
          </div>
        </section>

        <section className="audience-section" id="for-nurses">
          <div className="audience-inner">
            <article className="audience-panel nurse-panel">
              <p className="eyebrow">02 / {german ? 'FÜR PFLEGEFACHKRÄFTE' : 'FOR NURSES'}</p>
              <h2>
                {german
                  ? 'Planen Sie den nächsten Schritt mit klareren Informationen.'
                  : 'Plan your next step with clearer information.'}
              </h2>
              <p>
                {german
                  ? 'Prüfen Sie, welche Fragen zu Qualifikation, Sprache und rechtlichen Voraussetzungen für Sie wichtig sind.'
                  : 'Explore the questions around qualifications, language and legal eligibility that matter for your situation.'}
              </p>
              <Link className="button-light" href={localizedHref('/for-nurses', language)}>
                {german ? 'Für Pflegefachkräfte' : 'For nurses'}
                <ArrowRight size={16} aria-hidden="true" />
              </Link>
            </article>
            <article className="audience-panel employer-panel" id="for-employers">
              <p className="eyebrow">03 / {german ? 'FÜR ARBEITGEBER' : 'FOR EMPLOYERS'}</p>
              <h2>
                {german
                  ? 'Internationale Vermittlung mit Verantwortung angehen.'
                  : 'Approach international recruitment responsibly.'}
              </h2>
              <p>
                {german
                  ? 'Beginnen Sie mit einem Gespräch über Rollen, Standorte und Anforderungen.'
                  : 'Start with a conversation about roles, locations and requirements.'}
              </p>
              <Link
                className="button-outline-light"
                href={localizedHref('/for-employers', language)}
              >
                {german ? 'Für Arbeitgeber' : 'For employers'}
                <ArrowRight size={16} aria-hidden="true" />
              </Link>
            </article>
          </div>
        </section>

        <section className="care-settings section-wrap" id="employer-sectors">
          <div className="section-kicker">
            <span>04</span>
            <span>{german ? 'ARBEITGEBER-SEKTOREN' : 'EMPLOYER SECTORS'}</span>
          </div>
          <div className="settings-content">
            <h2>
              {german ? 'Beispielbereiche für Pflegeteams.' : 'Sample settings for care teams.'}
            </h2>
            <div>
              <p>
                {german
                  ? 'Gesundheitseinrichtungen in Deutschland können ein Gespräch über Rollen, Standorte und Anforderungen beginnen.'
                  : 'German healthcare employers can start a conversation about roles, locations and requirements.'}
              </p>
              <ul className="setting-list">
                <li>{german ? 'Beispiel: Krankenhäuser' : 'Sample: hospitals'}</li>
                <li>{german ? 'Beispiel: Langzeitpflege' : 'Sample: long-term care'}</li>
                <li>{german ? 'Beispiel: ambulante Pflege' : 'Sample: community care'}</li>
              </ul>
              <p className="small-note">
                {german
                  ? 'Bearbeitbare Branchenbeispiele; vor Veröffentlichung zu prüfen. Keine Arbeitgeber oder offenen Stellen sind bestätigt.'
                  : 'Editable sector examples; confirm before publication. No employers or vacancies are confirmed.'}
              </p>
              <Link className="text-link" href={localizedHref('/for-employers', language)}>
                {german ? 'Informationen für Arbeitgeber' : 'Employer information'}
                <ArrowRight size={16} aria-hidden="true" />
              </Link>
            </div>
          </div>
        </section>

        <section className="testimonials-section section-wrap" aria-labelledby="testimonials-title">
          <div className="section-kicker">
            <span>05</span>
            <span>{german ? 'STIMMEN' : 'TESTIMONIALS'}</span>
          </div>
          <h2 id="testimonials-title">
            {german ? 'Stimmen folgen.' : 'Stories will belong here.'}
          </h2>
          <p className="testimonials-intro">
            {german
              ? 'Es wurden noch keine freigegebenen Erfahrungsberichte bereitgestellt.'
              : 'No approved testimonials have been supplied yet.'}
          </p>
          <div className="testimonial-grid">
            <article className="testimonial-placeholder">
              <span>{german ? 'Platzhalter · Pflegefachkraft' : 'Placeholder · Nurse'}</span>
              <h3>
                {german ? 'Freigegebene Pflegefachkraft-Stimme' : 'Approved nurse testimonial'}
              </h3>
              <p>
                {german
                  ? 'Bearbeitbarer Platzhalter. Vor Veröffentlichung durch ein freigegebenes Zitat mit bestätigter Zuordnung ersetzen.'
                  : 'Editable placeholder. Replace with an approved quote and confirmed attribution before publication.'}
              </p>
            </article>
            <article className="testimonial-placeholder">
              <span>{german ? 'Platzhalter · Arbeitgeber' : 'Placeholder · Employer'}</span>
              <h3>
                {german ? 'Freigegebene Arbeitgeber-Stimme' : 'Approved employer testimonial'}
              </h3>
              <p>
                {german
                  ? 'Bearbeitbarer Platzhalter. Vor Veröffentlichung durch ein freigegebenes Zitat mit bestätigter Zuordnung ersetzen.'
                  : 'Editable placeholder. Replace with an approved quote and confirmed attribution before publication.'}
              </p>
            </article>
          </div>
        </section>

        <section className="fairness-band">
          <div className="fairness-inner">
            <p className="eyebrow">06 / {german ? 'FAIRE VERMITTLUNG' : 'FAIR RECRUITMENT'}</p>
            <h2>{german ? 'Klarheit vor jeder Zusage.' : 'Clarity before commitment.'}</h2>
            <p>
              {german
                ? 'Die Vermittlungskosten trägt der Arbeitgeber. Rechtliche Voraussetzungen, Verfügbarkeit und Ergebnisse variieren je nach Einzelfall; zuständige Behörden treffen ihre eigenen Entscheidungen.'
                : 'Recruitment is employer-pays. Legal eligibility, availability and outcomes vary by individual circumstances; the responsible authorities make their own decisions.'}
            </p>
            <Link
              className="text-link text-link-light"
              href={localizedHref('/fair-recruitment', language)}
            >
              {german ? 'Grundsätze fairer Vermittlung' : 'Our fair recruitment principles'}
              <ArrowRight size={16} aria-hidden="true" />
            </Link>
          </div>
          <div className="fairness-mark" aria-hidden="true">
            <span>V</span>
          </div>
        </section>

        <section className="closing-cta section-wrap">
          <div>
            <p className="eyebrow">07 / {german ? 'ERSTER SCHRITT' : 'FIRST STEP'}</p>
            <h2>{german ? 'Beginnen Sie mit einem Gespräch.' : 'Start with a conversation.'}</h2>
          </div>
          <div>
            <p>
              {german
                ? 'Sprechen Sie mit uns über Ihre Karriereziele oder den Personalbedarf Ihres Teams.'
                : 'Tell us about your career goals or your team’s staffing needs.'}
            </p>
            <Link className="button-primary" href={localizedHref('/contact', language)}>
              {l.contact}
              <ArrowRight size={17} aria-hidden="true" />
            </Link>
          </div>
        </section>
      </main>
    </MotionKitProvider>
  );
}

function PageAction({ action, language }: { action: PublicPage['action']; language: 'en' | 'de' }) {
  if (!action) return null;
  const href = localizedHref(action.href, language);
  const mail = href.startsWith('mailto:');
  return (
    <div className="page-action">
      <Link className="button-primary" href={href}>
        {action.label}
        <ArrowRight size={17} aria-hidden="true" />
      </Link>
      {mail ? null : (
        <a className="inline-email" href="mailto:vitalis-global-care-ug-2@polsia.io">
          vitalis-global-care-ug-2@polsia.io
        </a>
      )}
    </div>
  );
}

export function DetailPage({
  page,
  slug,
  language = 'en',
}: {
  page: PublicPage;
  slug: string;
  language?: 'en' | 'de';
}) {
  return (
    <main className="detail-page">
      <section className="detail-hero section-wrap">
        <p className="eyebrow">{page.eyebrow}</p>
        <h1>{page.title}</h1>
        <p className="detail-intro">{page.intro}</p>
      </section>
      <section className="detail-content section-wrap">
        <div className="detail-aside">
          <span>{language === 'de' ? 'VITALIS GLOBAL CARE' : 'VITALIS GLOBAL CARE'}</span>
          <span>
            {String(
              Math.max(
                1,
                [
                  'for-nurses',
                  'for-employers',
                  'nursing-jobs-in-germany',
                  'german-language-academy',
                  'qualification-recognition',
                  'visa-immigration',
                  'relocation',
                  'about',
                  'resources',
                  'contact',
                  'impressum',
                  'privacy',
                  'cookies',
                  'terms',
                  'fair-recruitment',
                  'complaints',
                ].indexOf(slug) + 1,
              ),
            ).padStart(2, '0')}
          </span>
        </div>
        <div className="detail-sections">
          {page.sections.map((section, index) => (
            <article className="detail-section" key={section.heading}>
              <span className="detail-section-number">{String(index + 1).padStart(2, '0')}</span>
              <div>
                <h2>{section.heading}</h2>
                <p>{section.body}</p>
                {section.points && (
                  <ul className="resource-links">
                    {section.points.map((point) => {
                      const target = resourceRoutes[language][point];
                      return (
                        <li key={point}>
                          {target ? (
                            <Link href={localizedHref(target, language)}>
                              {point}
                              <ArrowRight size={14} aria-hidden="true" />
                            </Link>
                          ) : (
                            <span>{point}</span>
                          )}
                        </li>
                      );
                    })}
                  </ul>
                )}
              </div>
            </article>
          ))}
          {page.notice && (
            <aside className="notice-panel">
              <span className="notice-rule"></span>
              <p>{page.notice}</p>
            </aside>
          )}
          {slug === 'contact' && <ContactForm language={language} />}
          <PageAction action={page.action} language={language} />
        </div>
      </section>
      <section className="detail-bottom-cta">
        <div className="section-wrap">
          <p className="eyebrow">{language === 'de' ? 'NÄCHSTER SCHRITT' : 'NEXT STEP'}</p>
          <h2>
            {language === 'de'
              ? 'Fragen Sie nach, bevor Sie sich entscheiden.'
              : 'Ask before you decide.'}
          </h2>
          <Link className="text-link" href={localizedHref('/contact', language)}>
            {labels[language].contact}
            <ArrowRight size={16} aria-hidden="true" />
          </Link>
        </div>
      </section>
    </main>
  );
}

export function pageMetadata(page: PublicPage, slug: string, language: 'en' | 'de'): Metadata {
  const prefix = language === 'de' ? '/de' : '';
  const path = slug ? `${prefix}/${slug}` : prefix || '/';
  const description = page.intro || siteDescription;
  return {
    title: page.title,
    description,
    alternates: {
      canonical: path,
      languages: {
        en: slug ? `/${slug}` : '/',
        de: slug ? `/de/${slug}` : '/de',
      },
    },
    openGraph: { title: `${page.title} · ${siteName}`, description, type: 'website' },
  };
}
