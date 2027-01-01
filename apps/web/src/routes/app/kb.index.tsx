import { createFileRoute } from '@tanstack/react-router';
import { useTranslation } from 'react-i18next';
import { AppPage } from '@/components/layout/app/AppPage';
import { MobileIconLink } from '@/components/layout/shell/MobileTopBar';
import { PlusIcon } from '@/components/ui/icons';

export const Route = createFileRoute('/app/kb/')({
  component: KnowledgeBasePage,
});

function KnowledgeBasePage() {
  const { t } = useTranslation('app');

  return (
    <AppPage
      title={t('pages.knowledgeBase')}
      mobileActions={
        <MobileIconLink
          label={t('actions.newArticle')}
          link={{ to: '/app/kb/new' }}
          icon={<PlusIcon className="size-5" />}
        />
      }
    />
  );
}
