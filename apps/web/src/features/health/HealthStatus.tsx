import { useTranslation } from 'react-i18next';
import { useHealth } from '@/features/health/use-health';
import { cn } from '@/lib/utils';

type HealthStateType = 'checking' | 'ok' | 'degraded' | 'unreachable';

const DOT_CLASSES: Record<HealthStateType, string> = {
  checking: 'bg-border-strong',
  ok: 'bg-success',
  degraded: 'bg-warning',
  unreachable: 'bg-danger',
};

function useHealthState(): HealthStateType {
  const { data, isError } = useHealth();
  // Checked first: after a failed refetch the previous data is still present
  if (isError) {
    return 'unreachable';
  }
  if (!data) {
    return 'checking';
  }
  return data.status === 'ok' ? 'ok' : 'degraded';
}

export function HealthStatus() {
  const { t } = useTranslation();
  const state = useHealthState();

  return (
    <p role="status" className="flex items-center gap-2 text-body text-muted">
      <span aria-hidden="true" className={cn('size-2 shrink-0 rounded-full', DOT_CLASSES[state])} />
      {t(`health.${state}`)}
    </p>
  );
}
