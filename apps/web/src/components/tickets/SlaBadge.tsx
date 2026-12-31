import type { ReactNode } from 'react';
import { useTranslation } from 'react-i18next';
import { SLA_APPEARANCE } from '@/components/tickets/ticket-appearance';
import { Chip } from '@/components/ui/Chip';
import { AlertCircleIcon, ClockIcon, PauseIcon } from '@/components/ui/icons';

/** Time left or time over the deadline, already formatted (e.g. "42m") */
type SlaBadgePropsType =
  | { state: 'ON_TRACK' | 'PAUSED'; time?: undefined }
  | { state: 'AT_RISK' | 'BREACHED'; time: string };

const ICONS: Record<SlaBadgePropsType['state'], ReactNode> = {
  ON_TRACK: <ClockIcon className="size-3.5" />,
  AT_RISK: <ClockIcon className="size-3.5" />,
  BREACHED: <AlertCircleIcon className="size-3.5" />,
  PAUSED: <PauseIcon className="size-3.5" />,
};

export function SlaBadge({ state, time = '' }: SlaBadgePropsType) {
  const { t } = useTranslation('tickets');
  const { labelKey, badgeClass } = SLA_APPEARANCE[state];
  const isQuiet = state === 'ON_TRACK' || state === 'PAUSED';

  return (
    <Chip variant={isQuiet ? 'outline' : 'neutral'} className={`${badgeClass} tabular-nums`}>
      {ICONS[state]}
      {t(labelKey, { time })}
    </Chip>
  );
}
