import { createFileRoute } from '@tanstack/react-router';
import { useTranslation } from 'react-i18next';
import { PortalPage } from '@/components/layout/portal/PortalPage';

export const Route = createFileRoute('/portal/$slug/account')({
  component: PortalAccountPage,
});

function PortalAccountPage() {
  const { t } = useTranslation('portal');
  return <PortalPage title={t('pages.account')} />;
}
