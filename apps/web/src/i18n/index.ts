import i18n from 'i18next';
import LanguageDetector from 'i18next-browser-languagedetector';
import { initReactI18next } from 'react-i18next';
import { DEFAULT_LANGUAGE, INTL_LOCALES, LANGUAGES, toLanguage } from '@/i18n/languages';
import { common as enCommon } from '@/i18n/locales/en/common';
import { common as srCommon } from '@/i18n/locales/sr/common';

const LANGUAGE_STORAGE_KEY = 'dv_language';

export const defaultNS = 'common';

export const resources = {
  en: { common: enCommon },
  sr: { common: srCommon },
} as const;

i18n.on('languageChanged', (language) => {
  document.documentElement.lang = INTL_LOCALES[toLanguage(language)];
});

void i18n
  .use(LanguageDetector)
  .use(initReactI18next)
  .init({
    resources,
    defaultNS,
    ns: [defaultNS],
    supportedLngs: LANGUAGES,
    fallbackLng: DEFAULT_LANGUAGE,
    detection: {
      order: ['localStorage', 'navigator'],
      caches: ['localStorage'],
      lookupLocalStorage: LANGUAGE_STORAGE_KEY,
    },
    // React already escapes rendered values
    interpolation: { escapeValue: false },
  });
