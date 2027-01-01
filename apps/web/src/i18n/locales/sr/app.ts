import type { app as enApp } from '@/i18n/locales/en/app';
import type { TranslationOfType } from '@/i18n/translation-of';

export const app: TranslationOfType<typeof enApp> = {
  nav: {
    label: 'Radni prostor',
    dashboard: 'Analitika',
    inbox: 'Inbox',
    knowledgeBase: 'Baza znanja',
    myTickets: 'Moji tiketi',
    settings: 'Podešavanja',
  },
  search: {
    label: 'Pretraži tikete, korisnike i članke',
    placeholder: 'Pretraži tikete, korisnike, članke',
  },
  actions: {
    backToInbox: 'Nazad na inbox',
    backToKnowledgeBase: 'Nazad na bazu znanja',
    newArticle: 'Nov članak',
    newTicket: 'Nov tiket',
    notifications: 'Obaveštenja, nepročitanih: {{unread}}',
  },
  organization: {
    label: 'Organizacija',
    switch: 'Promeni organizaciju, trenutna: {{name}}',
  },
  pages: {
    dashboard: 'Analitika',
    editArticle: 'Izmena članka',
    inbox: 'Inbox',
    knowledgeBase: 'Baza znanja',
    myTickets: 'Moji tiketi',
    newArticle: 'Nov članak',
    newTicket: 'Nov tiket',
    notifications: 'Obaveštenja',
    ticket: 'Tiket {{number}}',
  },
};
