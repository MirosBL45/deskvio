import { createFileRoute } from '@tanstack/react-router';
import { useTranslation } from 'react-i18next';
import { RateLayout } from '@/components/layout/portal/RateLayout';

export const Route = createFileRoute('/rate/$token')({
  component: RatePage,
});

function RatePage() {
  const { t } = useTranslation('portal');

  return (
    <RateLayout>
      <h1 className="text-heading-lg">{t('pages.rate')}</h1>
    </RateLayout>
  );
}
