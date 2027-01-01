import { createFileRoute } from '@tanstack/react-router';
import { useTranslation } from 'react-i18next';
import { PortalPage } from '@/components/layout/portal/PortalPage';

export const Route = createFileRoute('/portal/$slug/kb/')({
  component: HelpArticlesPage,
});

function HelpArticlesPage() {
  const { t } = useTranslation('portal');
  return <PortalPage title={t('pages.helpArticles')} />;
}
