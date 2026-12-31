export const TICKET_STATUSES = ['NEW', 'OPEN', 'PENDING', 'ON_HOLD', 'SOLVED', 'CLOSED'] as const;

export type TicketStatusType = (typeof TICKET_STATUSES)[number];
