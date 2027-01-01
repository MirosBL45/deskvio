import { createFileRoute } from '@tanstack/react-router';
import { useTranslation } from 'react-i18next';
import { AppPage } from '@/components/layout/app/AppPage';

export const Route = createFileRoute('/app/kb/new')({
  staticData: { hidesTabBar: true },
  component: NewArticlePage,
});

function NewArticlePage() {
  const { t } = useTranslation('app');

  return (
    <AppPage
      title={t('pages.newArticle')}
      back={{ label: t('actions.backToKnowledgeBase'), link: { to: '/app/kb' } }}
    />
  );
}
