import type { admin as enAdmin } from '@/i18n/locales/en/admin';
import type { TranslationOfType } from '@/i18n/translation-of';

export const admin: TranslationOfType<typeof enAdmin> = {
  strip: {
    title: 'Administracija platforme',
    description: 'Vidiš sve organizacije. Svaka radnja ovde se beleži.',
    backToWorkspace: 'Nazad u moj radni prostor',
  },
  nav: {
    label: 'Platforma',
    audit: 'Dnevnik',
    auditLog: 'Dnevnik izmena',
    organizations: 'Organizacije',
    orgs: 'Firme',
    overview: 'Pregled',
  },
  search: {
    label: 'Pretraži organizacije i ljude',
    placeholder: 'Pretraži organizacije, ljude',
  },
  pages: {
    auditLog: 'Dnevnik izmena',
    organizations: 'Organizacije',
    overview: 'Pregled platforme',
    overviewShort: 'Pregled',
  },
};
