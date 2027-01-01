import i18n from 'i18next';
import LanguageDetector from 'i18next-browser-languagedetector';
import { initReactI18next } from 'react-i18next';
import { DEFAULT_LANGUAGE, INTL_LOCALES, LANGUAGES, toLanguage } from '@/i18n/languages';
import { admin as enAdmin } from '@/i18n/locales/en/admin';
import { app as enApp } from '@/i18n/locales/en/app';
import { auth as enAuth } from '@/i18n/locales/en/auth';
import { common as enCommon } from '@/i18n/locales/en/common';
import { landing as enLanding } from '@/i18n/locales/en/landing';
import { portal as enPortal } from '@/i18n/locales/en/portal';
import { settings as enSettings } from '@/i18n/locales/en/settings';
import { tickets as enTickets } from '@/i18n/locales/en/tickets';
import { admin as srAdmin } from '@/i18n/locales/sr/admin';
import { app as srApp } from '@/i18n/locales/sr/app';
import { auth as srAuth } from '@/i18n/locales/sr/auth';
import { common as srCommon } from '@/i18n/locales/sr/common';
import { landing as srLanding } from '@/i18n/locales/sr/landing';
import { portal as srPortal } from '@/i18n/locales/sr/portal';
import { settings as srSettings } from '@/i18n/locales/sr/settings';
import { tickets as srTickets } from '@/i18n/locales/sr/tickets';

const LANGUAGE_STORAGE_KEY = 'dv_language';

export const defaultNS = 'common';

export const resources = {
  en: {
    admin: enAdmin,
    app: enApp,
    auth: enAuth,
    common: enCommon,
    landing: enLanding,
    portal: enPortal,
    settings: enSettings,
    tickets: enTickets,
  },
  sr: {
    admin: srAdmin,
    app: srApp,
    auth: srAuth,
    common: srCommon,
    landing: srLanding,
    portal: srPortal,
    settings: srSettings,
    tickets: srTickets,
  },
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
    ns: Object.keys(resources.en),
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
