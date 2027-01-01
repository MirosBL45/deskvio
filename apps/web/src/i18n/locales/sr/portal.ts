import type { portal as enPortal } from '@/i18n/locales/en/portal';
import type { TranslationOfType } from '@/i18n/translation-of';

export const portal: TranslationOfType<typeof enPortal> = {
  brand: {
    home: '{{organization}} podrška, početna',
    support: 'Podrška',
  },
  nav: {
    label: 'Centar za pomoć',
    account: 'Nalog',
    help: 'Pomoć',
    helpArticles: 'Članci pomoći',
    home: 'Početna',
    knowledgeBase: 'Baza znanja',
    myRequests: 'Moji zahtevi',
    requests: 'Zahtevi',
  },
  actions: {
    account: 'Tvoj nalog, {{name}}',
    searchArticles: 'Pretraži članke pomoći',
    submitRequest: 'Pošalji zahtev',
  },
  footer: {
    copyright: '© {{year}} {{organization}}',
    poweredBy: 'Pokreće',
  },
  pages: {
    account: 'Tvoj nalog',
    article: 'Članak pomoći',
    helpArticles: 'Članci pomoći',
    home: 'Kako možemo da pomognemo?',
    myRequests: 'Moji zahtevi',
    newRequest: 'Pošalji zahtev',
    rate: 'Kako smo se pokazali?',
    request: 'Zahtev {{number}}',
  },
};
