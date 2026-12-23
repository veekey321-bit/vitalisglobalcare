// @polsia:user-owned — contact form that prepares an email without uploading data.
'use client';

import { useState, type FormEvent } from 'react';

const copy = {
  en: { name: 'Your name', email: 'Email address', topic: 'I am a…', nurse: 'Nurse', employer: 'Healthcare employer', other: 'Other', message: 'What would you like to ask?', submit: 'Prepare email', note: 'This opens a draft in your email app. Nothing is uploaded or stored on this website. Please do not include sensitive documents.' },
  de: { name: 'Ihr Name', email: 'E-Mail-Adresse', topic: 'Ich bin…', nurse: 'Pflegefachkraft', employer: 'Gesundheitseinrichtung', other: 'Sonstiges', message: 'Worum geht es bei Ihrer Anfrage?', submit: 'E-Mail vorbereiten', note: 'Dies öffnet einen Entwurf in Ihrem E-Mail-Programm. Auf dieser Website werden keine Angaben hochgeladen oder gespeichert. Bitte senden Sie keine sensiblen Unterlagen.' },
};

export function ContactForm({ language }: { language: 'en' | 'de' }) {
  const [formError, setFormError] = useState('');
  const labels = copy[language];

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = new FormData(event.currentTarget);
    const name = String(form.get('name') || '').trim();
    const email = String(form.get('email') || '').trim();
    const topic = String(form.get('topic') || '').trim();
    const message = String(form.get('message') || '').trim();
    if (!name || !email || !topic || !message) {
      setFormError(language === 'de' ? 'Bitte füllen Sie alle Felder aus.' : 'Please complete every field.');
      return;
    }
    const subject = encodeURIComponent(`[VITALIS GLOBAL CARE] ${topic} enquiry`);
    const body = encodeURIComponent(`Name: ${name}\nEmail: ${email}\nEnquiry type: ${topic}\n\n${message}`);
    window.location.href = `mailto:vitalis-global-care-ug-2@polsia.io?subject=${subject}&body=${body}`;
  }

  return (
    <form className="contact-form" onSubmit={handleSubmit}>
      <div className="contact-form-grid">
        <label>{labels.name}<input name="name" autoComplete="name" required /></label>
        <label>{labels.email}<input name="email" type="email" autoComplete="email" required /></label>
      </div>
      <label>{labels.topic}<select name="topic" defaultValue="" required>
        <option value="" disabled>{labels.topic}</option>
        <option value={labels.nurse}>{labels.nurse}</option>
        <option value={labels.employer}>{labels.employer}</option>
        <option value={labels.other}>{labels.other}</option>
      </select></label>
      <label>{labels.message}<textarea name="message" rows={5} required /></label>
      <div className="contact-submit-row">
        <button className="button-primary" type="submit">{labels.submit}</button>
        <p>{labels.note}</p>
      </div>
      {formError ? <p className="form-error" role="alert">{formError}</p> : null}
    </form>
  );
}
