// @polsia:user-owned — keep the document language aligned with localized pages.
'use client';

import { useEffect } from 'react';

export function LanguageAttribute({ language }: { language: 'en' | 'de' }) {
  useEffect(() => {
    document.documentElement.lang = language;
  }, [language]);
  return null;
}
