import type { TicketStatusType } from '@deskvio/shared';
import { useTranslation } from 'react-i18next';
import { TICKET_STATUS_APPEARANCE } from '@/components/tickets/ticket-appearance';
import { Chip } from '@/components/ui/Chip';
import { cn } from '@/lib/utils';

interface IStatusBadgeProps {
  status: TicketStatusType;
}

export function StatusBadge({ status }: IStatusBadgeProps) {
  const { t } = useTranslation('tickets');
  const { labelKey, badgeClass, dotClass } = TICKET_STATUS_APPEARANCE[status];

  return (
    <Chip className={badgeClass}>
      <span className={cn('size-2 rounded-full', dotClass)} />
      {t(labelKey)}
    </Chip>
  );
}
