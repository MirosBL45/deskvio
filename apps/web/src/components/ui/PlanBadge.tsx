import { useTranslation } from 'react-i18next';
import { Chip } from '@/components/ui/Chip';

interface IPlanBadgeProps {
  plan: 'FREE' | 'PRO';
  className?: string;
}

export function PlanBadge({ plan, className }: IPlanBadgeProps) {
  const { t } = useTranslation();
  return (
    <Chip variant={plan === 'PRO' ? 'dark' : 'neutral'} className={className}>
      {t(`plan.${plan}`)}
    </Chip>
  );
}
