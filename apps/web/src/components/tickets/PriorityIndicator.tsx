import type { TicketPriorityType } from '@deskvio/shared';
import { useTranslation } from 'react-i18next';
import { TICKET_PRIORITY_APPEARANCE } from '@/components/tickets/ticket-appearance';
import { Tooltip } from '@/components/ui/Tooltip';
import { cn } from '@/lib/utils';

const BARS = [
  { x: 2, y: 9, height: 4 },
  { x: 6.5, y: 6, height: 7 },
  { x: 11, y: 3, height: 10 },
];

function PriorityIcon({ priority }: { priority: TicketPriorityType }) {
  const { iconClass, bars } = TICKET_PRIORITY_APPEARANCE[priority];

  return (
    <svg
      viewBox="0 0 16 16"
      fill="currentColor"
      aria-hidden="true"
      className={cn('size-4 shrink-0', iconClass)}
    >
      {priority === 'URGENT' ? (
        <>
          <rect x="1.5" y="1.5" width="13" height="13" rx="3" />
          <path d="M8 4.5v4.25" strokeWidth={1.75} strokeLinecap="round" className="stroke-white" />
          <circle cx="8" cy="11.25" r="1" className="fill-white" />
        </>
      ) : (
        BARS.map((bar, index) => (
          <rect
            key={bar.x}
            {...bar}
            width="3"
            rx="1"
            className={index < bars ? undefined : 'fill-border'}
          />
        ))
      )}
    </svg>
  );
}

interface IPriorityIndicatorProps {
  priority: TicketPriorityType;
  /** For narrow table columns; the label moves to a tooltip */
  isIconOnly?: boolean;
}

export function PriorityIndicator({ priority, isIconOnly = false }: IPriorityIndicatorProps) {
  const { t } = useTranslation('tickets');
  const label = t(TICKET_PRIORITY_APPEARANCE[priority].labelKey);

  if (isIconOnly) {
    return (
      <Tooltip content={label}>
        <span role="img" aria-label={label} className="inline-flex align-middle">
          <PriorityIcon priority={priority} />
        </span>
      </Tooltip>
    );
  }

  return (
    <span className="inline-flex items-center gap-1.5 align-middle text-small font-medium whitespace-nowrap">
      <PriorityIcon priority={priority} />
      {label}
    </span>
  );
}
