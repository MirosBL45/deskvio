import { Link, Outlet } from '@tanstack/react-router';
import { useTranslation } from 'react-i18next';
import { SETTINGS_GROUPS, SETTINGS_NAV } from '@/components/layout/app/settings-navigation';
import { useActiveItem } from '@/components/layout/navigation/use-active-item';
import { STAFF_SESSION } from '@/features/session/placeholder-session';

/** Desktop: the menu stays next to every settings page. Mobile: the menu is the page `/app/settings` */
export function SettingsLayout() {
  const { t } = useTranslation('settings');
  const { role, organization } = STAFF_SESSION;

  return (
    <div data-page-scroll className="min-h-0 flex-1 overflow-auto md:px-6 md:pt-5 md:pb-8">
      <div className="mb-4 hidden flex-col gap-0.5 md:flex">
        <h1 className="text-page-title">{t('title')}</h1>
        <p className="text-muted">{t(`subtitle.${role}`, { organization: organization.name })}</p>
      </div>
      <div className="md:grid md:grid-cols-[13.75rem_minmax(0,1fr)] md:items-start md:gap-8">
        <SettingsMenu />
        <Outlet />
      </div>
    </div>
  );
}

function SettingsMenu() {
  const { t } = useTranslation('settings');
  const activeItem = useActiveItem(SETTINGS_NAV);

  return (
    <nav aria-label={t('title')} className="sticky top-0 hidden md:block">
      {SETTINGS_GROUPS.map((group) => (
        <section key={group.id} aria-labelledby={`settings-${group.id}`}>
          <h2 id={`settings-${group.id}`} className="px-2.5 pt-3.5 pb-1.5 text-label text-muted">
            {t(`groups.${group.id}`)}
          </h2>
          <ul className="flex flex-col gap-0.5">
            {group.items.map((item) => (
              <li key={item.id}>
                <Link
                  {...item.link}
                  activeOptions={{ exact: true }}
                  aria-current={item === activeItem ? 'page' : undefined}
                  className="flex min-h-9 items-center gap-2.5 rounded-md px-2.5 py-1 text-control font-medium hover:bg-surface-sunken aria-[current=page]:bg-surface-sunken"
                >
                  <item.icon className="text-muted" />
                  {t(item.labelKey)}
                </Link>
              </li>
            ))}
          </ul>
        </section>
      ))}
    </nav>
  );
}
