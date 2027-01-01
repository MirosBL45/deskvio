import { createFileRoute } from '@tanstack/react-router';
import { useTranslation } from 'react-i18next';
import { PortalPage } from '@/components/layout/portal/PortalPage';

export const Route = createFileRoute('/portal/$slug/requests/$number')({
  component: RequestPage,
});

function RequestPage() {
  const { t } = useTranslation('portal');
  const { number } = Route.useParams();
  return <PortalPage title={t('pages.request', { number })} />;
}
