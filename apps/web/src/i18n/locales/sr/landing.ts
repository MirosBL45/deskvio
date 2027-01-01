import type { landing as enLanding } from '@/i18n/locales/en/landing';
import type { TranslationOfType } from '@/i18n/translation-of';

export const landing: TranslationOfType<typeof enLanding> = {
  home: 'Deskvio početna',
  nav: {
    createOrganization: 'Napravi organizaciju',
    demoRoles: 'Demo uloge',
    examplePortal: 'Primer portala za korisnike',
    features: 'Funkcije',
    liveDemo: 'Demo uživo',
    logIn: 'Prijavi se',
    pricing: 'Cene',
    tryDemo: 'Isprobaj demo',
  },
  menu: {
    close: 'Zatvori meni',
    open: 'Otvori meni',
  },
  footer: {
    copyright: '© {{year}} Deskvio',
    getStarted: 'Početak',
    portfolio:
      'Portfolio projekat, autor: <author>Miroslav Jović</author>. Napravljen kao produkciona aplikacija, nije komercijalna usluga.',
    product: 'Proizvod',
    tagline: 'Helpdesk i tiketi korisničke podrške za male timove.',
  },
};
