import i18n from 'i18next';
import { initReactI18next } from 'react-i18next';
import ar from './locales/ar.json';
import he from './locales/he.json';
import en from './locales/en.json';

export const LANGUAGES = [
  { code: 'ar', label: 'العربية', dir: 'rtl' as const },
  { code: 'he', label: 'עברית', dir: 'rtl' as const },
  { code: 'en', label: 'English', dir: 'ltr' as const },
] as const;

export type LangCode = 'ar' | 'he' | 'en';

function getInitialLanguage(): LangCode {
  if (typeof window === 'undefined') return 'ar';
  const lang = new URLSearchParams(window.location.search).get('lang');
  return lang === 'he' || lang === 'en' || lang === 'ar' ? lang : 'ar';
}

i18n.use(initReactI18next).init({
  resources: { ar: { translation: ar }, he: { translation: he }, en: { translation: en } },
  lng: getInitialLanguage(),
  fallbackLng: 'ar',
  interpolation: { escapeValue: false },
});

export default i18n;
