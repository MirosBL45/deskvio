import { createFileRoute } from '@tanstack/react-router';
import { useTranslation } from 'react-i18next';
import { AppPage } from '@/components/layout/app/AppPage';
import { NotificationsLink } from '@/components/layout/app/NotificationsLink';
import { MobileIconLink } from '@/components/layout/shell/MobileTopBar';
import { PlusIcon } from '@/components/ui/icons';

interface IInboxSearch {
  view?: 'mine';
}

export const Route = createFileRoute('/app/inbox')({
  // The other views and the filters arrive in 04-03
  validateSearch: (search: Record<string, unknown>): IInboxSearch =>
    search.view === 'mine' ? { view: 'mine' } : {},
  component: InboxPage,
});

function InboxPage() {
  const { t } = useTranslation('app');
  const { view } = Route.useSearch();

  return (
    <AppPage
      title={t(view === 'mine' ? 'pages.myTickets' : 'pages.inbox')}
      mobileActions={
        <>
          <NotificationsLink />
          <MobileIconLink
            label={t('actions.newTicket')}
            link={{ to: '/app/tickets/new' }}
            icon={<PlusIcon className="size-5" />}
          />
        </>
      }
    />
  );
}
