import { Link } from '@tanstack/react-router';
import { useTranslation } from 'react-i18next';
import { SETTINGS_GROUPS } from '@/components/layout/app/settings-navigation';
import { OrgTile } from '@/components/layout/OrgTile';
import { MobileTopBar } from '@/components/layout/shell/MobileTopBar';
import { ChevronRightIcon } from '@/components/ui/icons';
import { STAFF_SESSION } from '@/features/session/placeholder-session';

/** The settings menu as a page of its own, mobile only */
export function SettingsList() {
  const { t } = useTranslation('settings');

  return (
    <>
      <MobileTopBar
        title={t('title')}
        start={<OrgTile organization={STAFF_SESSION.organization} size={28} className="mr-2" />}
      />
      <div className="flex flex-col gap-4 px-4 pt-3 pb-6">
        {SETTINGS_GROUPS.map((group) => (
          <section key={group.id} aria-labelledby={`settings-list-${group.id}`}>
            <h2 id={`settings-list-${group.id}`} className="px-1 pt-1 pb-2 text-label text-muted">
              {t(`groups.${group.id}`)}
            </h2>
            <ul className="divide-y rounded-lg border bg-surface">
              {group.items.map(({ id, icon: Icon, link, labelKey }) => (
                <li key={id}>
                  <Link
                    {...link}
                    className="flex min-h-14 items-center gap-3 rounded-lg px-3.5 py-2 text-control font-medium hover:bg-surface-sunken focus-visible:-outline-offset-2"
                  >
                    <span className="inline-flex size-8 shrink-0 items-center justify-center rounded-tile bg-surface-sunken">
                      <Icon />
                    </span>
                    <span className="min-w-0 flex-1">{t(labelKey)}</span>
                    <ChevronRightIcon className="text-muted" />
                  </Link>
                </li>
              ))}
            </ul>
          </section>
        ))}
      </div>
    </>
  );
}
