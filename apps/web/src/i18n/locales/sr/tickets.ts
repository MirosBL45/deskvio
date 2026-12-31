import type { tickets as enTickets } from '@/i18n/locales/en/tickets';
import type { TranslationOfType } from '@/i18n/translation-of';

export const tickets: TranslationOfType<typeof enTickets> = {
  status: {
    NEW: 'Novo',
    OPEN: 'Otvoreno',
    PENDING: 'Čeka korisnika',
    ON_HOLD: 'Na čekanju',
    SOLVED: 'Rešeno',
    CLOSED: 'Zatvoreno',
  },
  priority: {
    LOW: 'Nizak',
    MEDIUM: 'Srednji',
    HIGH: 'Visok',
    URGENT: 'Hitan',
  },
  sla: {
    onTrack: 'SLA u roku',
    atRisk: 'Još {{time}}',
    breached: 'Kasni {{time}}',
    paused: 'Pauzirano',
  },
  assist: {
    label: 'Assist',
  },
  internalNote: {
    label: 'Interna beleška · vidi je samo tvoj tim',
  },
};
