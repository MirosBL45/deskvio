import { createFileRoute } from '@tanstack/react-router';
import { useTranslation } from 'react-i18next';
import { AppPage } from '@/components/layout/app/AppPage';

export const Route = createFileRoute('/app/tickets/$number')({
  staticData: { hidesTabBar: true },
  component: TicketPage,
});

function TicketPage() {
  const { t } = useTranslation('app');
  const { number } = Route.useParams();

  return (
    <AppPage
      title={t('pages.ticket', { number })}
      back={{ label: t('actions.backToInbox'), link: { to: '/app/inbox' } }}
    />
  );
}
