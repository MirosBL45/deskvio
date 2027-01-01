import { createFileRoute } from '@tanstack/react-router';
import { useTranslation } from 'react-i18next';
import { PortalPage } from '@/components/layout/portal/PortalPage';

export const Route = createFileRoute('/portal/$slug/requests/new')({
  component: NewRequestPage,
});

function NewRequestPage() {
  const { t } = useTranslation('portal');
  return <PortalPage title={t('pages.newRequest')} />;
}
