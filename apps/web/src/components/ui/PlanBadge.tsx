import { useTranslation } from 'react-i18next';
import { Chip } from '@/components/ui/Chip';

interface IPlanBadgeProps {
  plan: 'FREE' | 'PRO';
}

export function PlanBadge({ plan }: IPlanBadgeProps) {
  const { t } = useTranslation();
  return <Chip variant={plan === 'PRO' ? 'dark' : 'neutral'}>{t(`plan.${plan}`)}</Chip>;
}
