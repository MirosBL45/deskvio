import { createFileRoute } from '@tanstack/react-router';
import { useTranslation } from 'react-i18next';
import { AppPage } from '@/components/layout/app/AppPage';

export const Route = createFileRoute('/app/tickets/new')({
  staticData: { hidesTabBar: true },
  component: NewTicketPage,
});

function NewTicketPage() {
  const { t } = useTranslation('app');

  return (
    <AppPage
      title={t('pages.newTicket')}
      back={{ label: t('actions.backToInbox'), link: { to: '/app/inbox' } }}
    />
  );
}
