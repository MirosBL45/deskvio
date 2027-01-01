import { Outlet } from '@tanstack/react-router';
import { useTranslation } from 'react-i18next';
import type { INavLink } from '@/components/layout/navigation/nav-types';
import { useActiveItem } from '@/components/layout/navigation/use-active-item';
import { NotFoundPage } from '@/components/layout/NotFound';
import { PORTAL_NAV, PORTAL_TABS } from '@/components/layout/portal/portal-navigation';
import { PortalFooter } from '@/components/layout/portal/PortalFooter';
import {
  CustomerHeaderContent,
  GuestHeaderContent,
  PortalHeader,
} from '@/components/layout/portal/PortalHeader';
import { usePortal } from '@/components/layout/portal/use-portal';
import { TabBar } from '@/components/layout/shell/TabBar';
import { Toaster } from '@/components/ui/Toaster';

/** Layout of an organization's portal, `/portal/$slug/*` */
export function PortalShell() {
  const { t } = useTranslation('portal');
  const { organization, customer } = usePortal();
  const activeItem = useActiveItem(PORTAL_TABS);

  if (!organization) {
    return <NotFoundPage />;
  }

  const width = customer ? 'default' : 'wide';
  const links: INavLink[] = PORTAL_NAV.map((item) => ({
    id: item.id,
    label: t(item.labelKey),
    icon: item.icon,
    link: item.link,
    isActive: item === activeItem,
  }));
  const tabs: INavLink[] = PORTAL_TABS.map((item) => ({
    id: item.id,
    label: t(item.tabLabelKey ?? item.labelKey),
    icon: item.icon,
    link: item.link,
    isActive: item === activeItem,
  }));

  return (
    <div className="flex min-h-dvh flex-col text-body-lg">
      <PortalHeader organization={organization} width={width}>
        {customer ? (
          <CustomerHeaderContent
            slug={organization.slug}
            links={links}
            customerName={customer.name}
          />
        ) : (
          <GuestHeaderContent slug={organization.slug} />
        )}
      </PortalHeader>
      <main className="flex flex-1 flex-col">
        <Outlet />
      </main>
      <PortalFooter organizationName={organization.name} width={width} />
      {customer && <TabBar label={t('nav.label')} links={tabs} className="sticky bottom-0 z-10" />}
      <Toaster />
    </div>
  );
}
