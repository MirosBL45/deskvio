import { Link } from '@tanstack/react-router';
import { useTranslation } from 'react-i18next';
import { Button } from '@/components/ui/Button';
import { BellIcon } from '@/components/ui/icons';
import { Tooltip } from '@/components/ui/Tooltip';
import { STAFF_SESSION } from '@/features/session/placeholder-session';

/** Bell in both top bars; on desktop it gets a dropdown in 05-02 */
export function NotificationsLink() {
  const { t } = useTranslation('app');
  const unread = STAFF_SESSION.unreadNotifications;

  return (
    <Tooltip content={t('pages.notifications')} side="bottom">
      <Button asChild variant="ghost" size="icon" className="relative">
        <Link to="/app/notifications" aria-label={t('actions.notifications', { unread })}>
          <BellIcon className="size-5 md:size-4.5" />
          {unread > 0 && (
            <span className="absolute top-1.5 right-1.25 flex h-4 min-w-4 items-center justify-center rounded-sm bg-primary px-1 text-label font-semibold text-white tabular-nums ring-2 ring-surface md:top-0.5 md:right-px">
              {unread}
            </span>
          )}
        </Link>
      </Button>
    </Tooltip>
  );
}
