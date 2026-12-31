export const tickets = {
  status: {
    NEW: 'New',
    OPEN: 'Open',
    PENDING: 'Pending',
    ON_HOLD: 'On hold',
    SOLVED: 'Solved',
    CLOSED: 'Closed',
  },
  priority: {
    LOW: 'Low',
    MEDIUM: 'Medium',
    HIGH: 'High',
    URGENT: 'Urgent',
  },
  sla: {
    onTrack: 'SLA on track',
    atRisk: '{{time}} left',
    breached: 'Breached {{time}}',
    paused: 'Paused',
  },
  assist: {
    label: 'Assist',
  },
  internalNote: {
    label: 'Internal note · only your team can see this',
  },
} as const;
