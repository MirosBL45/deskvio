import type { settings as enSettings } from '@/i18n/locales/en/settings';
import type { TranslationOfType } from '@/i18n/translation-of';

export const settings: TranslationOfType<typeof enSettings> = {
  title: 'Podešavanja',
  subtitle: {
    AGENT: 'Radni prostor {{organization}} · tvoja uloga: Agent',
    SUPERVISOR: 'Radni prostor {{organization}} · tvoja uloga: Supervizor',
    ADMIN: 'Radni prostor {{organization}} · tvoja uloga: Admin',
  },
  back: 'Nazad na podešavanja',
  groups: {
    personal: 'Lično',
    workspace: 'Radni prostor',
  },
  pages: {
    account: 'Nalog',
    aiUsage: 'Potrošnja AI-ja',
    auditLog: 'Dnevnik izmena',
    billing: 'Naplata',
    categories: 'Kategorije i tagovi',
    customers: 'Korisnici',
    general: 'Opšte',
    members: 'Članovi',
    roles: 'Uloge i dozvole',
    sla: 'SLA politike',
  },
};
