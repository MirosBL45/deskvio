import { linkOptions } from '@tanstack/react-router';
import type { ParseKeys } from 'i18next';
import type { INavItem } from '@/components/layout/navigation/nav-types';
import {
  AssistIcon,
  BuildingIcon,
  ClockIcon,
  EyeIcon,
  FileIcon,
  HashIcon,
  ShieldIcon,
  UserIcon,
  UsersIcon,
} from '@/components/ui/icons';

type SettingsNavKeyType = Extract<ParseKeys<'settings'>, `pages.${string}`>;

interface ISettingsGroup {
  id: 'personal' | 'workspace';
  items: readonly INavItem<SettingsNavKeyType>[];
}

export const SETTINGS_GROUPS: readonly ISettingsGroup[] = [
  {
    id: 'personal',
    items: [
      {
        id: 'account',
        labelKey: 'pages.account',
        icon: UserIcon,
        link: linkOptions({ to: '/app/settings/account' }),
        paths: ['/app/settings/account'],
      },
    ],
  },
  {
    id: 'workspace',
    items: [
      {
        id: 'general',
        labelKey: 'pages.general',
        icon: BuildingIcon,
        link: linkOptions({ to: '/app/settings/general' }),
        paths: ['/app/settings/general'],
        permission: 'settings:manage',
      },
      {
        id: 'members',
        labelKey: 'pages.members',
        icon: UsersIcon,
        link: linkOptions({ to: '/app/settings/members' }),
        // Customers are a tab of the members page, not an entry of their own
        paths: ['/app/settings/members', '/app/settings/customers'],
        permission: 'members:read',
      },
      {
        id: 'roles',
        labelKey: 'pages.roles',
        icon: ShieldIcon,
        link: linkOptions({ to: '/app/settings/roles' }),
        paths: ['/app/settings/roles'],
        permission: 'members:read',
      },
      {
        id: 'sla',
        labelKey: 'pages.sla',
        icon: ClockIcon,
        link: linkOptions({ to: '/app/settings/sla' }),
        paths: ['/app/settings/sla'],
        permission: 'sla:manage',
      },
      {
        id: 'categories',
        labelKey: 'pages.categories',
        icon: HashIcon,
        link: linkOptions({ to: '/app/settings/categories' }),
        paths: ['/app/settings/categories'],
        permission: 'settings:manage',
      },
      {
        id: 'billing',
        labelKey: 'pages.billing',
        icon: FileIcon,
        link: linkOptions({ to: '/app/settings/billing' }),
        paths: ['/app/settings/billing'],
        permission: 'billing:manage',
      },
      {
        id: 'aiUsage',
        labelKey: 'pages.aiUsage',
        icon: AssistIcon,
        link: linkOptions({ to: '/app/settings/ai' }),
        paths: ['/app/settings/ai'],
        permission: 'settings:manage',
      },
      {
        id: 'auditLog',
        labelKey: 'pages.auditLog',
        icon: EyeIcon,
        link: linkOptions({ to: '/app/settings/audit' }),
        paths: ['/app/settings/audit'],
        permission: 'audit:read',
      },
    ],
  },
];

export const SETTINGS_NAV = SETTINGS_GROUPS.flatMap((group) => group.items);
