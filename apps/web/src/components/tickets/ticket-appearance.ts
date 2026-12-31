import type { TicketPriorityType, TicketStatusType } from '@deskvio/shared';

/** Single source for status, priority and SLA colors and labels (`tickets` namespace keys) */
export const TICKET_STATUS_APPEARANCE = {
  NEW: {
    labelKey: 'status.NEW',
    badgeClass: 'bg-violet-soft text-violet-text',
    dotClass: 'bg-violet',
  },
  OPEN: { labelKey: 'status.OPEN', badgeClass: 'bg-info-soft text-info-text', dotClass: 'bg-info' },
  PENDING: {
    labelKey: 'status.PENDING',
    badgeClass: 'bg-warning-soft text-warning-text',
    dotClass: 'bg-warning',
  },
  ON_HOLD: {
    labelKey: 'status.ON_HOLD',
    badgeClass: 'bg-surface-sunken text-subtle',
    dotClass: 'bg-border-strong',
  },
  SOLVED: {
    labelKey: 'status.SOLVED',
    badgeClass: 'bg-success-soft text-success-text',
    dotClass: 'bg-success',
  },
  CLOSED: {
    labelKey: 'status.CLOSED',
    badgeClass: 'bg-border text-foreground',
    dotClass: 'bg-foreground',
  },
} as const satisfies Record<
  TicketStatusType,
  { labelKey: `status.${TicketStatusType}`; badgeClass: string; dotClass: string }
>;

/** `bars` is how many of the three bars are filled; urgent has its own icon */
export const TICKET_PRIORITY_APPEARANCE = {
  LOW: { labelKey: 'priority.LOW', iconClass: 'text-border-strong', bars: 1 },
  MEDIUM: { labelKey: 'priority.MEDIUM', iconClass: 'text-info', bars: 2 },
  HIGH: { labelKey: 'priority.HIGH', iconClass: 'text-warning', bars: 3 },
  URGENT: { labelKey: 'priority.URGENT', iconClass: 'text-danger', bars: 0 },
} as const satisfies Record<
  TicketPriorityType,
  { labelKey: `priority.${TicketPriorityType}`; iconClass: string; bars: number }
>;

export type SlaStateType = 'ON_TRACK' | 'AT_RISK' | 'BREACHED' | 'PAUSED';

export const SLA_APPEARANCE = {
  ON_TRACK: { labelKey: 'sla.onTrack', badgeClass: 'text-subtle' },
  AT_RISK: { labelKey: 'sla.atRisk', badgeClass: 'bg-warning-soft text-warning-text' },
  BREACHED: { labelKey: 'sla.breached', badgeClass: 'bg-danger-soft text-danger-text' },
  PAUSED: { labelKey: 'sla.paused', badgeClass: 'text-muted' },
} as const satisfies Record<SlaStateType, { labelKey: `sla.${string}`; badgeClass: string }>;
