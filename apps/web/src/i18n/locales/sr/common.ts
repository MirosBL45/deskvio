import type { common as enCommon } from '@/i18n/locales/en/common';
import type { TranslationOfType } from '@/i18n/translation-of';

export const common: TranslationOfType<typeof enCommon> = {
  health: {
    checking: 'API: provera…',
    ok: 'API: ok',
    degraded: 'API: radi, ali baza ili Redis nisu dostupni',
    unreachable: 'API: nije dostupan',
  },
  language: {
    label: 'Jezik',
    en: 'English',
    sr: 'Srpski',
  },
  notFound: {
    title: 'Ne možemo da pronađemo tu stranicu',
    description: 'Link je možda star ili sadrži grešku.',
    backHome: 'Nazad na početnu',
  },
};
