import type { common as enCommon } from '@/i18n/locales/en/common';
import type { TranslationOfType } from '@/i18n/translation-of';

export const common: TranslationOfType<typeof enCommon> = {
  actions: {
    close: 'Zatvori',
    dismiss: 'Skloni',
    loadMore: 'Učitaj još',
    loading: 'Učitavanje…',
    retry: 'Pokušaj ponovo',
  },
  avatar: {
    more: 'još {{hidden}}',
  },
  error: {
    description: 'Greška je na našoj strani. Ništa što imaš nije izgubljeno.',
  },
  field: {
    optional: '(opciono)',
  },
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
  pagination: {
    label: 'Stranice',
    next: 'Sledeća stranica',
    page: 'Stranica {{page}}',
    previous: 'Prethodna stranica',
    summary: 'Prikazano {{from}}–{{to}} od {{total}}',
  },
  plan: {
    FREE: 'Free',
    PRO: 'Pro',
  },
  presence: {
    ONLINE: 'Na mreži',
    AWAY: 'Na pauzi',
    OFFLINE: 'Van mreže',
  },
  role: {
    AGENT: 'Agent',
    SUPERVISOR: 'Supervizor',
    ADMIN: 'Admin',
    SUPER_ADMIN: 'Super Admin',
  },
  shell: {
    accountMenu: 'Meni naloga: {{name}}',
    accountSettings: 'Podešavanja naloga',
    logOut: 'Odjavi se',
    mainNavigation: 'Glavna navigacija',
    more: 'Više',
  },
  toast: {
    region: 'Obaveštenja',
  },
};
