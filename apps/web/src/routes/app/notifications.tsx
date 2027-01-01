import { createFileRoute } from '@tanstack/react-router';
import { useTranslation } from 'react-i18next';
import { AppPage } from '@/components/layout/app/AppPage';

export const Route = createFileRoute('/app/notifications')({
  staticData: { hidesTabBar: true },
  component: NotificationsPage,
});

function NotificationsPage() {
  const { t } = useTranslation('app');

  return (
    <AppPage
      title={t('pages.notifications')}
      back={{ label: t('actions.backToInbox'), link: { to: '/app/inbox' } }}
    />
  );
}
