import { createFileRoute } from '@tanstack/react-router';
import { useTranslation } from 'react-i18next';
import { AppPage } from '@/components/layout/app/AppPage';

export const Route = createFileRoute('/app/kb/$slug/edit')({
  staticData: { hidesTabBar: true },
  component: EditArticlePage,
});

function EditArticlePage() {
  const { t } = useTranslation('app');

  return (
    <AppPage
      title={t('pages.editArticle')}
      back={{ label: t('actions.backToKnowledgeBase'), link: { to: '/app/kb' } }}
    />
  );
}
