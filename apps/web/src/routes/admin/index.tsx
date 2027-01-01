import { createFileRoute } from '@tanstack/react-router';
import { useTranslation } from 'react-i18next';
import { AdminPage } from '@/components/layout/admin/AdminPage';

export const Route = createFileRoute('/admin/')({
  component: PlatformOverviewPage,
});

function PlatformOverviewPage() {
  const { t } = useTranslation('admin');
  return <AdminPage title={t('pages.overview')} mobileTitle={t('pages.overviewShort')} />;
}
