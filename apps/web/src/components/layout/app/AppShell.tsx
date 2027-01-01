import { linkOptions } from '@tanstack/react-router';
import { useTranslation } from 'react-i18next';
import { APP_NAV } from '@/components/layout/app/app-navigation';
import { AppMoreSheet } from '@/components/layout/app/AppMoreSheet';
import { NotificationsLink } from '@/components/layout/app/NotificationsLink';
import { OrgSwitcher } from '@/components/layout/app/OrgSwitcher';
import type { INavLink } from '@/components/layout/navigation/nav-types';
import { useActiveItem } from '@/components/layout/navigation/use-active-item';
import { SidebarAccountMenu, TopBarAccountMenu } from '@/components/layout/shell/AccountMenu';
import { ShellFrame } from '@/components/layout/shell/ShellFrame';
import { Sidebar } from '@/components/layout/shell/Sidebar';
import { TabBar } from '@/components/layout/shell/TabBar';
import { TopBar } from '@/components/layout/shell/TopBar';
import { Toaster } from '@/components/ui/Toaster';
import { STAFF_SESSION } from '@/features/session/placeholder-session';

const ACCOUNT_LINK = linkOptions({ to: '/app/settings/account' });
const COUNTS: Partial<Record<string, number>> = STAFF_SESSION.counts;

/** Layout of the staff workspace, `/app/*` */
export function AppShell() {
  const { t } = useTranslation(['app', 'common']);
  const activeItem = useActiveItem(APP_NAV);
  const { user, role, organization } = STAFF_SESSION;

  const toLink = (item: (typeof APP_NAV)[number]): INavLink => ({
    id: item.id,
    label: t(item.labelKey),
    icon: item.icon,
    link: item.link,
    count: COUNTS[item.id],
    isActive: item === activeItem,
  });

  return (
    <>
      <ShellFrame
        sidebar={
          <Sidebar
            label={t('nav.label')}
            header={<OrgSwitcher organization={organization} />}
            links={APP_NAV.map(toLink)}
            footer={
              <SidebarAccountMenu
                userName={user.name}
                caption={`${t(`common:role.${role}`)} · ${t('common:presence.ONLINE').toLowerCase()}`}
                settingsLink={ACCOUNT_LINK}
              />
            }
          />
        }
        topBar={
          <TopBar searchLabel={t('search.label')} searchPlaceholder={t('search.placeholder')}>
            <NotificationsLink />
            <TopBarAccountMenu userName={user.name} settingsLink={ACCOUNT_LINK} />
          </TopBar>
        }
        tabBar={
          <TabBar
            label={t('common:shell.mainNavigation')}
            links={APP_NAV.filter((item) => item.isTab).map(toLink)}
            more={
              <AppMoreSheet
                links={APP_NAV.filter((item) => !item.isTab).map(toLink)}
                organization={organization}
                userName={user.name}
              />
            }
          />
        }
      />
      <Toaster />
    </>
  );
}
