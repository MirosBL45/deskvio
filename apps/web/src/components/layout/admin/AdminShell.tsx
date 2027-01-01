import { Link } from '@tanstack/react-router';
import { useTranslation } from 'react-i18next';
import { ADMIN_NAV } from '@/components/layout/admin/admin-navigation';
import { AdminTile } from '@/components/layout/admin/AdminTile';
import type { INavLink } from '@/components/layout/navigation/nav-types';
import { useActiveItem } from '@/components/layout/navigation/use-active-item';
import { SidebarAccountMenu, TopBarAccountMenu } from '@/components/layout/shell/AccountMenu';
import { MoreLink, MoreSection, MoreSheet } from '@/components/layout/shell/MoreSheet';
import { ShellFrame } from '@/components/layout/shell/ShellFrame';
import { Sidebar } from '@/components/layout/shell/Sidebar';
import { TabBar } from '@/components/layout/shell/TabBar';
import { TopBar } from '@/components/layout/shell/TopBar';
import { ArrowLeftIcon, ShieldIcon } from '@/components/ui/icons';
import { Toaster } from '@/components/ui/Toaster';
import { SUPER_ADMIN_SESSION } from '@/features/session/placeholder-session';

const COUNTS: Partial<Record<string, number>> = SUPER_ADMIN_SESSION.counts;

/** Layout of the platform admin, `/admin/*` */
export function AdminShell() {
  const { t } = useTranslation(['admin', 'common']);
  const activeItem = useActiveItem(ADMIN_NAV);
  const { user } = SUPER_ADMIN_SESSION;

  const links: INavLink[] = ADMIN_NAV.map((item) => ({
    id: item.id,
    label: t(item.labelKey),
    icon: item.icon,
    link: item.link,
    count: COUNTS[item.id],
    isActive: item === activeItem,
  }));
  const tabs: INavLink[] = ADMIN_NAV.map((item) => ({
    id: item.id,
    label: t(item.tabLabelKey ?? item.labelKey),
    icon: item.icon,
    link: item.link,
    isActive: item === activeItem,
  }));

  return (
    <>
      <ShellFrame
        banner={<PlatformStrip />}
        sidebar={
          <Sidebar
            label={t('nav.label')}
            header={
              <div className="flex h-9 shrink-0 items-center gap-2 rounded-md border border-violet px-2 font-medium text-surface">
                <AdminTile size={20} />
                <span className="truncate">{t('strip.title')}</span>
              </div>
            }
            links={links}
            footer={
              <SidebarAccountMenu userName={user.name} caption={t('common:role.SUPER_ADMIN')} />
            }
          />
        }
        topBar={
          <TopBar searchLabel={t('search.label')} searchPlaceholder={t('search.placeholder')}>
            <TopBarAccountMenu userName={user.name} />
          </TopBar>
        }
        tabBar={
          <TabBar
            label={t('common:shell.mainNavigation')}
            links={tabs}
            more={
              <MoreSheet>
                <MoreSection>
                  <MoreLink icon={<ArrowLeftIcon className="size-5" />} link={{ to: '/app/inbox' }}>
                    {t('strip.backToWorkspace')}
                  </MoreLink>
                </MoreSection>
              </MoreSheet>
            }
          />
        }
      />
      <Toaster />
    </>
  );
}

/** Always visible, so the platform is never mistaken for an organization's workspace */
function PlatformStrip() {
  const { t } = useTranslation('admin');

  return (
    <div
      role="note"
      className="flex min-h-8 shrink-0 items-center gap-2.5 bg-violet px-3 py-1.5 text-small font-medium text-white md:px-4"
    >
      <ShieldIcon className="size-3.5" />
      <strong className="font-semibold">{t('strip.title')}</strong>
      <span className="hidden md:inline">· {t('strip.description')}</span>
      <Link
        to="/app/inbox"
        className="ml-auto hidden rounded-xs underline focus-visible:outline-white md:inline"
      >
        {t('strip.backToWorkspace')}
      </Link>
    </div>
  );
}
