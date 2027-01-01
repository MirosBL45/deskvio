import { createFileRoute } from '@tanstack/react-router';
import { useTranslation } from 'react-i18next';
import { AppPage } from '@/components/layout/app/AppPage';
import { NotificationsLink } from '@/components/layout/app/NotificationsLink';

export const Route = createFileRoute('/app/dashboard')({
  component: DashboardPage,
});

function DashboardPage() {
  const { t } = useTranslation('app');
  return <AppPage title={t('pages.dashboard')} mobileActions={<NotificationsLink />} />;
}
