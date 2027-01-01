import { createFileRoute } from '@tanstack/react-router';
import { useTranslation } from 'react-i18next';
import { PortalPage } from '@/components/layout/portal/PortalPage';

export const Route = createFileRoute('/portal/$slug/kb/$articleSlug')({
  component: ArticlePage,
});

function ArticlePage() {
  const { t } = useTranslation('portal');
  return <PortalPage title={t('pages.article')} />;
}
