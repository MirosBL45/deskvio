import { linkOptions } from '@tanstack/react-router';
import type { ParseKeys } from 'i18next';
import type { INavItem } from '@/components/layout/navigation/nav-types';
import { BuildingIcon, ChartIcon, EyeIcon } from '@/components/ui/icons';

type AdminNavKeyType = Extract<ParseKeys<'admin'>, `nav.${string}`>;

export const ADMIN_NAV: readonly INavItem<AdminNavKeyType>[] = [
  {
    id: 'overview',
    labelKey: 'nav.overview',
    icon: ChartIcon,
    link: linkOptions({ to: '/admin' }),
    paths: ['/admin/'],
    permission: 'platform:read',
    isTab: true,
  },
  {
    id: 'organizations',
    labelKey: 'nav.organizations',
    tabLabelKey: 'nav.orgs',
    icon: BuildingIcon,
    link: linkOptions({ to: '/admin/orgs' }),
    paths: ['/admin/orgs'],
    permission: 'platform:read',
    isTab: true,
  },
  {
    id: 'auditLog',
    labelKey: 'nav.auditLog',
    tabLabelKey: 'nav.audit',
    icon: EyeIcon,
    link: linkOptions({ to: '/admin/audit' }),
    paths: ['/admin/audit'],
    permission: 'platform:audit',
    isTab: true,
  },
];
