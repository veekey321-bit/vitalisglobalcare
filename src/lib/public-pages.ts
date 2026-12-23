// @polsia:user-owned — reviewed public copy for VITALIS GLOBAL CARE.
export type PublicSection = {
  heading: string;
  body: string;
  points?: string[];
};

export type PublicPage = {
  title: string;
  eyebrow: string;
  intro: string;
  sections: PublicSection[];
  notice?: string;
  action?: { label: string; href: string };
};

export const slugs = [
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
] as const;

export type PublicSlug = (typeof slugs)[number];

const en: Record<PublicSlug, PublicPage> = {
  'for-nurses': {
    eyebrow: 'For nurses',
    title: 'A nursing career in Germany, with a clearer next step.',
    intro: 'Explore a coordinated route from an initial eligibility conversation through language learning, recognition guidance, employer matching and arrival support.',
    sections: [
      { heading: 'Start with your circumstances', body: 'Your qualification, experience, language level and legal eligibility shape the route. A first conversation helps identify what may need attention before you make a decision.' },
      { heading: 'Support along the way', body: 'Where available, the pathway can connect German language learning, qualification recognition guidance, employer introductions, visa preparation and relocation planning.' },
      { heading: 'Fair and transparent recruitment', body: 'The approach is designed around employer-pays recruitment. You should receive clear information about any process and costs before deciding to proceed.' },
    ],
    notice: 'Eligibility and outcomes depend on individual circumstances. A job, recognition decision, professional licence or visa is not guaranteed.',
    action: { label: 'Ask about your next step', href: '/contact' },
  },
  'for-employers': {
    eyebrow: 'For employers',
    title: 'Meet internationally trained nursing talent with care.',
    intro: 'VITALIS GLOBAL CARE is building a coordinated recruitment pathway for German healthcare employers and nurses who may be legally eligible to pursue work in Germany.',
    sections: [
      { heading: 'A structured conversation', body: 'Share the role, location, staffing needs and language requirements. The first step is understanding whether a potential match and a responsible process are realistic.' },
      { heading: 'Coordination across the pathway', body: 'Language preparation, recognition guidance, employment coordination, visa preparation and relocation planning can be considered together, subject to each person’s situation and service availability.' },
      { heading: 'Employer-pays by design', body: 'Recruitment is intended to be employer-pays. Discuss the proposed scope and costs with our team before a process begins.' },
    ],
    notice: 'No employers, vacancies or placement outcomes are represented on this site. Hiring, recognition and visa outcomes are not guaranteed.',
    action: { label: 'Discuss your staffing needs', href: '/contact' },
  },
  'nursing-jobs-in-germany': {
    eyebrow: 'Nursing jobs in Germany',
    title: 'Explore opportunities when verified vacancies are available.',
    intro: 'A good match starts with real role details and a clear view of the requirements. VITALIS GLOBAL CARE is preparing this space for verified nursing vacancies.',
    sections: [
      { heading: 'No vacancies are published yet', body: 'There are currently no verified vacancies listed here. We will only publish positions when the role details have been confirmed.' },
      { heading: 'Prepare before applying', body: 'Qualification, language, experience, location and legal eligibility can all affect whether a role is suitable. Requirements vary by position and individual circumstances.' },
    ],
    notice: 'This page does not advertise sample jobs. Employment, recognition and visa approval are not guaranteed.',
    action: { label: 'Contact the team', href: '/contact' },
  },
  'german-language-academy': {
    eyebrow: 'German language academy',
    title: 'Build the German skills your next step may require.',
    intro: 'German language learning can be an important part of preparing for nursing work and recognition in Germany. The right level and route depend on your goals and circumstances.',
    sections: [
      { heading: 'Learning from A1 to advanced nursing German', body: 'The pathway is designed to support beginner through advanced levels, including professional nursing language and medical terminology, subject to program availability.' },
      { heading: 'Plan around your pathway', body: 'Language needs can vary by employer, recognition route and the authority responsible for your case. We can discuss what to clarify before you commit to a course.' },
    ],
    notice: 'Course schedules, instructors, registration and progress tracking are not currently published. No language level or professional outcome is guaranteed.',
    action: { label: 'Ask about language support', href: '/contact' },
  },
  'qualification-recognition': {
    eyebrow: 'Qualification recognition · Anerkennung',
    title: 'Understand the recognition process before you plan a move.',
    intro: 'Nursing qualifications earned outside Germany may need an equivalence assessment and additional steps before professional practice. The competent authority decides each case.',
    sections: [
      { heading: 'The route is individual', body: 'Recognition depends on where and how your qualification was earned, the documents available and the rules applied by the responsible German authority.' },
      { heading: 'Guidance, not a decision', body: 'VITALIS GLOBAL CARE can help make the steps easier to understand and coordinate information for your pathway. Only the competent authority can decide recognition or professional licensing.' },
    ],
    notice: 'This page provides general information, not legal advice. Requirements change and depend on individual circumstances. Recognition or a licence is not guaranteed.',
    action: { label: 'Discuss your qualification', href: '/contact' },
  },
  'visa-immigration': {
    eyebrow: 'Visa & immigration',
    title: 'Prepare carefully for the immigration steps ahead.',
    intro: 'The appropriate German immigration route depends on your qualifications, employment situation and personal circumstances. Preparation can help you understand what to ask and what to gather.',
    sections: [
      { heading: 'Requirements depend on your route', body: 'Visa requirements, recognition steps and professional requirements are set by the relevant German authorities and can vary between cases.' },
      { heading: 'Practical preparation', body: 'The support pathway may include document planning, employer coordination and help preparing for an application. The decision remains with the responsible authorities.' },
    ],
    notice: 'General information only, not legal advice. A visa, residence permit, recognition decision or job is not guaranteed.',
    action: { label: 'Ask about preparation', href: '/contact' },
  },
  relocation: {
    eyebrow: 'Relocation & integration',
    title: 'Plan for the first weeks as well as the first day.',
    intro: 'Moving countries involves practical decisions beyond recruitment. A coordinated pathway can help identify relocation and post-arrival needs early.',
    sections: [
      { heading: 'Before arrival', body: 'Depending on the case and available services, planning may include travel, initial accommodation and a checklist of practical arrangements.' },
      { heading: 'Settling into work and life', body: 'Post-arrival integration is part of the pathway’s design. The support available will be discussed clearly before any commitment.' },
    ],
    notice: 'Accommodation, relocation services and local arrangements are not guaranteed or currently listed as confirmed inventory.',
    action: { label: 'Discuss relocation support', href: '/contact' },
  },
  about: {
    eyebrow: 'About VITALIS GLOBAL CARE',
    title: 'A coordinated bridge between nurses and German care teams.',
    intro: 'VITALIS GLOBAL CARE UG is building a multilingual recruitment and career platform connecting internationally trained nurses who are legally eligible to pursue opportunities in Germany with healthcare employers.',
    sections: [
      { heading: 'One clearer pathway', body: 'The platform brings together vacancy discovery, German language learning, qualification recognition guidance, employer matching, visa preparation, relocation support and post-arrival integration.' },
      { heading: 'Fairness in the process', body: 'The recruitment approach prioritises transparent, employer-pays hiring. People should understand the next steps, the requirements and any costs before making a decision.' },
      { heading: 'What we can confirm today', body: 'This website does not claim a placement history, partner employers, published vacancies, certifications or regulatory endorsements.' },
    ],
    action: { label: 'Get in touch', href: '/contact' },
  },
  resources: {
    eyebrow: 'Resources',
    title: 'Practical guidance for a considered next step.',
    intro: 'Start with the topics that shape an international nursing pathway. Guidance is general and should be checked against the current requirements for your individual case.',
    sections: [
      { heading: 'Recognition and professional practice', body: 'Learn what qualification recognition can involve and why the responsible authority makes the decision.', points: ['Qualification recognition', 'For nurses'] },
      { heading: 'Language and preparation', body: 'Consider language learning alongside your career and recognition plans.', points: ['German language academy'] },
      { heading: 'Immigration and relocation', body: 'Understand the kinds of questions to raise before making travel or employment decisions.', points: ['Visa & immigration', 'Relocation'] },
    ],
    notice: 'These pages are general information, not legal advice. Individual requirements and outcomes vary.',
  },
  contact: {
    eyebrow: 'Contact',
    title: 'Start with a clear question.',
    intro: 'Whether you are a nurse exploring Germany or an employer considering international recruitment, tell us what you need to understand first.',
    sections: [
      { heading: 'Email the team', body: 'Write to vitalis-global-care-ug-2@polsia.io. Please avoid sending passports, certificates or other sensitive documents by email unless a secure process has been agreed.' },
      { heading: 'For a useful first conversation', body: 'Nurses can mention their qualification country, experience and current German level. Employers can share the role, location and expected language requirements.' },
    ],
    notice: 'Eligibility, service availability and response times depend on the request. No employment, recognition or visa outcome is guaranteed.',
    action: { label: 'Email VITALIS GLOBAL CARE', href: 'mailto:vitalis-global-care-ug-2@polsia.io' },
  },
  impressum: {
    eyebrow: 'Legal information',
    title: 'Impressum',
    intro: 'Company information provided for this website is limited to the official name and contact email below.',
    sections: [
      { heading: 'Service provider', body: 'VITALIS GLOBAL CARE UG' },
      { heading: 'Contact', body: 'Email: vitalis-global-care-ug-2@polsia.io' },
    ],
    notice: 'A registered business address, registration details and other legally required particulars were not supplied for this draft. This page should be completed with verified company information before publication.',
  },
  privacy: {
    eyebrow: 'Legal information',
    title: 'Privacy policy',
    intro: 'This draft privacy page identifies the contact channel and explains the limits of the information currently available.',
    sections: [
      { heading: 'Contact about privacy', body: 'For a privacy question, email vitalis-global-care-ug-2@polsia.io. Do not include sensitive identity or health documents in an initial email.' },
      { heading: 'Further details required', body: 'The data controller address, processing purposes, legal bases, retention periods, recipient details and rights process have not been provided for this draft.' },
    ],
    notice: 'This is not a complete privacy notice. Verified processing details and legal review are needed before collecting candidate or employer application data.',
  },
  cookies: {
    eyebrow: 'Legal information',
    title: 'Cookie policy',
    intro: 'This page is reserved for an explanation of cookies and similar technologies used on the website.',
    sections: [
      { heading: 'Cookie details', body: 'The company has not provided an approved cookie inventory or consent policy for this draft.' },
      { heading: 'Questions', body: 'For questions, email vitalis-global-care-ug-2@polsia.io.' },
    ],
    notice: 'The cookie inventory and any consent requirements should be reviewed and completed before publication.',
  },
  terms: {
    eyebrow: 'Legal information',
    title: 'Terms of use',
    intro: 'These terms have not yet been supplied or approved by the company.',
    sections: [
      { heading: 'General information', body: 'Website information is provided to help visitors understand the proposed recruitment and career pathway. It is not an offer of employment or legal advice.' },
      { heading: 'Individual outcomes', body: 'Eligibility, service availability, employment, recognition and immigration decisions depend on individual circumstances and relevant authorities.' },
    ],
    notice: 'This is a draft information page, not a complete set of terms. Company-approved terms and legal review are required before publication.',
  },
  'fair-recruitment': {
    eyebrow: 'Fair recruitment',
    title: 'Recruitment should be transparent and fair.',
    intro: 'VITALIS GLOBAL CARE prioritises an employer-pays approach and clear information for nurses considering opportunities in Germany.',
    sections: [
      { heading: 'Clarity before commitment', body: 'People should understand the process, requirements, responsibilities and any costs before deciding whether to proceed.' },
      { heading: 'No outcome promises', body: 'A recruitment conversation is not a guarantee of a job, recognition, professional licence or visa approval.' },
      { heading: 'Raise a concern', body: 'If something about a recruitment interaction concerns you, contact vitalis-global-care-ug-2@polsia.io with the details you are comfortable sharing.' },
    ],
    notice: 'This page describes the company’s stated priorities. It does not claim certification under any fair recruitment standard.',
    action: { label: 'Contact us about a concern', href: '/complaints' },
  },
  complaints: {
    eyebrow: 'Complaints procedure',
    title: 'Tell us if something does not feel right.',
    intro: 'Concerns about recruitment conduct, communication or a service can be raised by email.',
    sections: [
      { heading: 'How to raise a concern', body: 'Email vitalis-global-care-ug-2@polsia.io with a short description, relevant dates and how you would like us to contact you. Do not send original documents.' },
      { heading: 'What to expect', body: 'A response process and target time have not been supplied for this draft. Include enough contact information for the team to follow up.' },
    ],
    notice: 'This procedure needs owner review and completion before it can be treated as a formal complaints policy.',
  },
};

const de: Record<PublicSlug, PublicPage> = {
  'for-nurses': {
    eyebrow: 'Für Pflegefachkräfte',
    title: 'Ein Pflegeberuf in Deutschland – mit einem klareren nächsten Schritt.',
    intro: 'Entdecken Sie einen koordinierten Weg vom ersten Gespräch zur Eignung über Sprache und Anerkennungsorientierung bis zur Arbeitgebervermittlung und Unterstützung bei der Ankunft.',
    sections: [
      { heading: 'Ihre Situation ist entscheidend', body: 'Qualifikation, Berufserfahrung, Sprachkenntnisse und rechtliche Voraussetzungen bestimmen den möglichen Weg. Ein erstes Gespräch kann offene Fragen sichtbar machen.' },
      { heading: 'Unterstützung entlang des Weges', body: 'Je nach Verfügbarkeit kann der Weg Deutschlernen, Orientierung zur Anerkennung, Arbeitgeberkontakte, Visavorbereitung und Umzugsplanung verbinden.' },
      { heading: 'Faire und transparente Vermittlung', body: 'Das Modell ist auf eine arbeitgeberfinanzierte Vermittlung ausgerichtet. Ablauf und mögliche Kosten sollten klar sein, bevor Sie sich entscheiden.' },
    ],
    notice: 'Voraussetzungen und Ergebnisse hängen vom Einzelfall ab. Eine Stelle, Anerkennung, Berufszulassung oder ein Visum werden nicht garantiert.',
    action: { label: 'Nächsten Schritt besprechen', href: '/contact' },
  },
  'for-employers': {
    eyebrow: 'Für Arbeitgeber',
    title: 'Internationale Pflegefachkräfte sorgfältig kennenlernen.',
    intro: 'VITALIS GLOBAL CARE entwickelt einen koordinierten Vermittlungsweg für deutsche Gesundheitseinrichtungen und Pflegefachkräfte, die rechtlich berechtigt sein können, eine Tätigkeit in Deutschland anzustreben.',
    sections: [
      { heading: 'Ein strukturiertes Gespräch', body: 'Teilen Sie uns Tätigkeit, Standort, Personalbedarf und Sprachanforderungen mit. Zunächst prüfen wir gemeinsam, ob ein passender und verantwortungsvoller Prozess realistisch ist.' },
      { heading: 'Koordination über den gesamten Weg', body: 'Sprachvorbereitung, Anerkennungsorientierung, Beschäftigungskoordination, Visavorbereitung und Umzugsplanung können zusammen betrachtet werden – abhängig vom Einzelfall und der Verfügbarkeit.' },
      { heading: 'Arbeitgeberfinanzierung als Grundsatz', body: 'Die Vermittlung ist als arbeitgeberfinanziertes Modell geplant. Besprechen Sie Umfang und Kosten mit unserem Team, bevor ein Prozess beginnt.' },
    ],
    notice: 'Auf dieser Website werden keine Arbeitgeber, offenen Stellen oder Vermittlungsergebnisse dargestellt. Eine Einstellung, Anerkennung oder ein Visum werden nicht garantiert.',
    action: { label: 'Personalbedarf besprechen', href: '/contact' },
  },
  'nursing-jobs-in-germany': {
    eyebrow: 'Pflegejobs in Deutschland',
    title: 'Entdecken Sie Stellen, sobald geprüfte Angebote vorliegen.',
    intro: 'Eine gute Vermittlung beginnt mit echten Stellenangaben und klaren Anforderungen. VITALIS GLOBAL CARE bereitet diesen Bereich für geprüfte Pflegeangebote vor.',
    sections: [
      { heading: 'Derzeit sind keine Stellen veröffentlicht', body: 'Aktuell finden Sie hier keine geprüften Stellen. Angebote werden erst veröffentlicht, wenn die Angaben zur Stelle bestätigt wurden.' },
      { heading: 'Vor der Bewerbung vorbereiten', body: 'Qualifikation, Sprache, Erfahrung, Standort und rechtliche Voraussetzungen können beeinflussen, ob eine Stelle passt. Anforderungen unterscheiden sich je nach Stelle und Person.' },
    ],
    notice: 'Diese Seite enthält keine Beispielstellen. Beschäftigung, Anerkennung und Visum werden nicht garantiert.',
    action: { label: 'Team kontaktieren', href: '/contact' },
  },
  'german-language-academy': {
    eyebrow: 'Deutsch-Sprachakademie',
    title: 'Deutschkenntnisse für Ihren möglichen nächsten Schritt.',
    intro: 'Deutsch kann für Pflegearbeit und Anerkennung in Deutschland wichtig sein. Das passende Niveau und der richtige Weg hängen von Ihren Zielen und Ihrer Situation ab.',
    sections: [
      { heading: 'Von A1 bis zu fortgeschrittenem Pflege-Deutsch', body: 'Der Weg soll Anfänger- bis Fortgeschrittenenniveaus unterstützen, einschließlich beruflichem Pflege-Deutsch und medizinischer Fachsprache – vorbehaltlich der Verfügbarkeit.' },
      { heading: 'Lernen passend zu Ihrem Weg planen', body: 'Sprachanforderungen können sich je nach Arbeitgeber, Anerkennungsweg und zuständiger Behörde unterscheiden. Klären Sie offene Fragen, bevor Sie sich für einen Kurs entscheiden.' },
    ],
    notice: 'Kurstermine, Lehrkräfte, Anmeldung und Lernfortschritt sind derzeit nicht veröffentlicht. Sprach- oder Berufsergebnisse werden nicht garantiert.',
    action: { label: 'Nach Sprachunterstützung fragen', href: '/contact' },
  },
  'qualification-recognition': {
    eyebrow: 'Anerkennung',
    title: 'Verstehen Sie die Anerkennung, bevor Sie einen Umzug planen.',
    intro: 'Außerhalb Deutschlands erworbene Pflegequalifikationen müssen möglicherweise auf Gleichwertigkeit geprüft werden. Die zuständige Behörde entscheidet über den Einzelfall.',
    sections: [
      { heading: 'Der Weg ist individuell', body: 'Die Anerkennung hängt davon ab, wo und wie die Qualifikation erworben wurde, welche Unterlagen vorliegen und welche Regeln die zuständige deutsche Behörde anwendet.' },
      { heading: 'Orientierung, keine Entscheidung', body: 'VITALIS GLOBAL CARE kann helfen, die Schritte verständlicher zu machen und Informationen zu koordinieren. Über Anerkennung oder Berufszulassung entscheidet allein die zuständige Behörde.' },
    ],
    notice: 'Allgemeine Informationen, keine Rechtsberatung. Anforderungen ändern sich und hängen vom Einzelfall ab. Anerkennung oder Berufszulassung werden nicht garantiert.',
    action: { label: 'Qualifikation besprechen', href: '/contact' },
  },
  'visa-immigration': {
    eyebrow: 'Visum & Einwanderung',
    title: 'Bereiten Sie sich sorgfältig auf die Einwanderungsschritte vor.',
    intro: 'Der passende deutsche Einwanderungsweg hängt von Qualifikation, Beschäftigungssituation und persönlichen Umständen ab. Eine gute Vorbereitung hilft bei den richtigen Fragen und Unterlagen.',
    sections: [
      { heading: 'Anforderungen hängen vom Weg ab', body: 'Visum, Anerkennung und berufliche Anforderungen werden von den zuständigen deutschen Behörden festgelegt und können sich je nach Fall unterscheiden.' },
      { heading: 'Praktische Vorbereitung', body: 'Die Unterstützung kann Dokumentenplanung, Arbeitgeberkoordination und Vorbereitung auf einen Antrag umfassen. Die Entscheidung liegt bei den zuständigen Behörden.' },
    ],
    notice: 'Allgemeine Informationen, keine Rechtsberatung. Visum, Aufenthaltstitel, Anerkennung oder Stelle werden nicht garantiert.',
    action: { label: 'Vorbereitung besprechen', href: '/contact' },
  },
  relocation: {
    eyebrow: 'Umzug & Integration',
    title: 'Planen Sie auch die ersten Wochen, nicht nur den ersten Tag.',
    intro: 'Ein Umzug in ein anderes Land umfasst viele praktische Entscheidungen. Ein koordinierter Weg kann frühzeitig auf Umzugs- und Ankunftsbedarf aufmerksam machen.',
    sections: [
      { heading: 'Vor der Ankunft', body: 'Je nach Fall und verfügbaren Leistungen kann die Planung Reise, erste Unterkunft und praktische Vorbereitungen umfassen.' },
      { heading: 'Arbeit und Alltag beginnen', body: 'Integration nach der Ankunft ist Teil des geplanten Wegs. Welche Unterstützung verfügbar ist, wird vor einer Zusage klar besprochen.' },
    ],
    notice: 'Unterkunft, Umzugsleistungen und lokale Angebote sind nicht garantiert und derzeit nicht als bestätigte Angebote aufgeführt.',
    action: { label: 'Umzugsunterstützung besprechen', href: '/contact' },
  },
  about: {
    eyebrow: 'Über VITALIS GLOBAL CARE',
    title: 'Eine koordinierte Brücke zwischen Pflegefachkräften und deutschen Teams.',
    intro: 'VITALIS GLOBAL CARE UG entwickelt eine mehrsprachige Vermittlungs- und Karriereplattform für international ausgebildete Pflegefachkräfte, die rechtlich berechtigt sind, Chancen in Deutschland anzustreben, und deutsche Gesundheitseinrichtungen.',
    sections: [
      { heading: 'Ein klarerer gemeinsamer Weg', body: 'Die Plattform verbindet Stellen, Deutschlernen, Orientierung zur Anerkennung, Arbeitgebervermittlung, Visavorbereitung, Umzugsunterstützung und Integration nach der Ankunft.' },
      { heading: 'Fairness im Prozess', body: 'Die Vermittlung soll transparent und arbeitgeberfinanziert sein. Interessierte sollen nächste Schritte, Voraussetzungen und mögliche Kosten verstehen, bevor sie sich entscheiden.' },
      { heading: 'Was wir heute bestätigen können', body: 'Diese Website behauptet keine Vermittlungshistorie, Partnerarbeitgeber, veröffentlichten Stellen, Zertifizierungen oder behördlichen Empfehlungen.' },
    ],
    action: { label: 'Kontakt aufnehmen', href: '/contact' },
  },
  resources: {
    eyebrow: 'Ressourcen',
    title: 'Praktische Orientierung für den nächsten Schritt.',
    intro: 'Beginnen Sie mit den Themen, die einen internationalen Pflegeweg prägen. Die Informationen sind allgemein und sollten mit den aktuellen Anforderungen für Ihren Einzelfall abgeglichen werden.',
    sections: [
      { heading: 'Anerkennung und Berufsausübung', body: 'Erfahren Sie, was eine Anerkennung umfassen kann und warum die zuständige Behörde entscheidet.', points: ['Anerkennung', 'Für Pflegefachkräfte'] },
      { heading: 'Sprache und Vorbereitung', body: 'Betrachten Sie das Deutschlernen gemeinsam mit Ihren Karriere- und Anerkennungsplänen.', points: ['Deutsch-Sprachakademie'] },
      { heading: 'Einwanderung und Umzug', body: 'Klären Sie wichtige Fragen, bevor Sie Reise- oder Beschäftigungsentscheidungen treffen.', points: ['Visum & Einwanderung', 'Umzug'] },
    ],
    notice: 'Allgemeine Informationen, keine Rechtsberatung. Anforderungen und Ergebnisse unterscheiden sich je nach Einzelfall.',
  },
  contact: {
    eyebrow: 'Kontakt',
    title: 'Beginnen Sie mit einer konkreten Frage.',
    intro: 'Ob Sie als Pflegefachkraft Deutschland erkunden oder als Arbeitgeber internationale Vermittlung erwägen – sagen Sie uns, was Sie zuerst klären möchten.',
    sections: [
      { heading: 'Schreiben Sie dem Team', body: 'E-Mail an vitalis-global-care-ug-2@polsia.io. Senden Sie bitte keine Pässe, Zeugnisse oder andere sensible Unterlagen, bevor ein sicherer Prozess vereinbart wurde.' },
      { heading: 'Hilfreiche Angaben für ein erstes Gespräch', body: 'Pflegefachkräfte können Herkunftsland der Qualifikation, Erfahrung und aktuelles Deutschniveau nennen. Arbeitgeber können Stelle, Standort und Sprachanforderungen beschreiben.' },
    ],
    notice: 'Voraussetzungen, Verfügbarkeit und Antwortzeiten hängen von der Anfrage ab. Beschäftigung, Anerkennung oder Visum werden nicht garantiert.',
    action: { label: 'E-Mail an VITALIS GLOBAL CARE', href: 'mailto:vitalis-global-care-ug-2@polsia.io' },
  },
  impressum: {
    eyebrow: 'Rechtliche Informationen',
    title: 'Impressum',
    intro: 'Für diese Website wurden nur der offizielle Name und die E-Mail-Adresse bereitgestellt.',
    sections: [
      { heading: 'Anbieter', body: 'VITALIS GLOBAL CARE UG' },
      { heading: 'Kontakt', body: 'E-Mail: vitalis-global-care-ug-2@polsia.io' },
    ],
    notice: 'Eine Geschäftsanschrift, Registerangaben und weitere gesetzlich erforderliche Angaben wurden für diesen Entwurf nicht bereitgestellt. Vor Veröffentlichung ist die Seite mit geprüften Unternehmensangaben zu ergänzen.',
  },
  privacy: {
    eyebrow: 'Rechtliche Informationen',
    title: 'Datenschutzhinweise',
    intro: 'Diese Entwurfsseite nennt den Kontaktweg und weist auf derzeit noch fehlende Informationen hin.',
    sections: [
      { heading: 'Datenschutzkontakt', body: 'Bei Datenschutzfragen schreiben Sie an vitalis-global-care-ug-2@polsia.io. Fügen Sie einer ersten E-Mail keine sensiblen Identitäts- oder Gesundheitsunterlagen bei.' },
      { heading: 'Weitere Angaben erforderlich', body: 'Anschrift des Verantwortlichen, Zwecke, Rechtsgrundlagen, Speicherfristen, Empfänger und Verfahren zur Wahrnehmung von Rechten wurden für diesen Entwurf nicht angegeben.' },
    ],
    notice: 'Dies ist keine vollständige Datenschutzerklärung. Geprüfte Angaben zur Datenverarbeitung und rechtliche Prüfung sind erforderlich, bevor Bewerbungsdaten erhoben werden.',
  },
  cookies: {
    eyebrow: 'Rechtliche Informationen',
    title: 'Cookie-Richtlinie',
    intro: 'Auf dieser Seite soll erklärt werden, welche Cookies und ähnlichen Technologien die Website verwendet.',
    sections: [
      { heading: 'Cookie-Angaben', body: 'Ein bestätigtes Cookie-Verzeichnis oder eine freigegebene Einwilligungsrichtlinie wurde für diesen Entwurf nicht bereitgestellt.' },
      { heading: 'Fragen', body: 'Bei Fragen schreiben Sie an vitalis-global-care-ug-2@polsia.io.' },
    ],
    notice: 'Cookie-Verzeichnis und Einwilligungsanforderungen sollten vor Veröffentlichung geprüft und ergänzt werden.',
  },
  terms: {
    eyebrow: 'Rechtliche Informationen',
    title: 'Nutzungsbedingungen',
    intro: 'Von der Gesellschaft wurden noch keine Nutzungsbedingungen bereitgestellt oder freigegeben.',
    sections: [
      { heading: 'Allgemeine Informationen', body: 'Die Website hilft dabei, den geplanten Vermittlungs- und Karriereweg zu verstehen. Sie ist weder ein Arbeitsangebot noch Rechtsberatung.' },
      { heading: 'Individuelle Ergebnisse', body: 'Voraussetzungen, Verfügbarkeit, Beschäftigung, Anerkennung und Einwanderungsentscheidungen hängen vom Einzelfall und den zuständigen Stellen ab.' },
    ],
    notice: 'Dies ist eine Informationsseite, keine vollständigen Nutzungsbedingungen. Freigegebene Bedingungen und rechtliche Prüfung sind erforderlich.',
  },
  'fair-recruitment': {
    eyebrow: 'Faire Vermittlung',
    title: 'Vermittlung sollte transparent und fair sein.',
    intro: 'VITALIS GLOBAL CARE setzt auf ein arbeitgeberfinanziertes Modell und klare Informationen für Pflegefachkräfte, die eine Tätigkeit in Deutschland erwägen.',
    sections: [
      { heading: 'Klarheit vor einer Zusage', body: 'Interessierte sollten Ablauf, Anforderungen, Zuständigkeiten und mögliche Kosten verstehen, bevor sie sich entscheiden.' },
      { heading: 'Keine Ergebnisversprechen', body: 'Ein Vermittlungsgespräch garantiert weder eine Stelle noch Anerkennung, Berufszulassung oder Visum.' },
      { heading: 'Bedenken ansprechen', body: 'Wenn Sie Bedenken zu einem Vermittlungskontakt haben, schreiben Sie mit den Angaben, die Sie teilen möchten, an vitalis-global-care-ug-2@polsia.io.' },
    ],
    notice: 'Diese Seite beschreibt die genannten Unternehmensgrundsätze. Sie behauptet keine Zertifizierung nach einem Fair-Recruitment-Standard.',
    action: { label: 'Bedenken melden', href: '/complaints' },
  },
  complaints: {
    eyebrow: 'Beschwerdeverfahren',
    title: 'Melden Sie sich, wenn etwas nicht richtig wirkt.',
    intro: 'Bedenken zu Vermittlungsverhalten, Kommunikation oder einer Leistung können per E-Mail gemeldet werden.',
    sections: [
      { heading: 'So können Sie ein Anliegen melden', body: 'Schreiben Sie an vitalis-global-care-ug-2@polsia.io und beschreiben Sie kurz den Sachverhalt, relevante Daten und wie wir Sie erreichen können. Senden Sie keine Originalunterlagen.' },
      { heading: 'Was Sie erwarten können', body: 'Ein Antwortverfahren und eine Zielzeit wurden für diesen Entwurf nicht angegeben. Bitte nennen Sie genügend Kontaktdaten für eine Rückmeldung.' },
    ],
    notice: 'Dieses Verfahren muss vor einer Verwendung als formelle Beschwerderichtlinie von der Geschäftsleitung geprüft und vervollständigt werden.',
  },
};

export function getPublicPage(slug: string, language: 'en' | 'de'): PublicPage | undefined {
  if (!(slugs as readonly string[]).includes(slug)) return undefined;
  return (language === 'de' ? de : en)[slug as PublicSlug];
}

export function pagePaths(language: 'en' | 'de') {
  return slugs.map((slug) => ({ slug, language }));
}

export function pageTitle(slug: string, language: 'en' | 'de') {
  return getPublicPage(slug, language)?.title ?? 'VITALIS GLOBAL CARE';
}
