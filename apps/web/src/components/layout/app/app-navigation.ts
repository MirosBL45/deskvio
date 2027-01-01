import { linkOptions } from '@tanstack/react-router';
import type { ParseKeys } from 'i18next';
import type { INavItem } from '@/components/layout/navigation/nav-types';
import { BookIcon, ChartIcon, InboxIcon, SettingsIcon, UserIcon } from '@/components/ui/icons';

type AppNavKeyType = Extract<ParseKeys<'app'>, `nav.${string}`>;

export const APP_NAV: readonly INavItem<AppNavKeyType>[] = [
  {
    id: 'inbox',
    labelKey: 'nav.inbox',
    icon: InboxIcon,
    link: linkOptions({ to: '/app/inbox' }),
    paths: ['/app/inbox', '/app/tickets'],
    permission: 'ticket:read:all',
    isTab: true,
  },
  {
    id: 'myTickets',
    labelKey: 'nav.myTickets',
    icon: UserIcon,
    link: linkOptions({ to: '/app/inbox', search: { view: 'mine' } }),
    paths: ['/app/inbox'],
    search: { view: 'mine' },
    permission: 'ticket:read:all',
    isTab: true,
  },
  {
    id: 'dashboard',
    labelKey: 'nav.dashboard',
    icon: ChartIcon,
    link: linkOptions({ to: '/app/dashboard' }),
    paths: ['/app/dashboard'],
    permission: 'analytics:read',
    isTab: true,
  },
  {
    id: 'knowledgeBase',
    labelKey: 'nav.knowledgeBase',
    icon: BookIcon,
    link: linkOptions({ to: '/app/kb' }),
    paths: ['/app/kb'],
    permission: 'kb:write',
  },
  {
    id: 'settings',
    labelKey: 'nav.settings',
    icon: SettingsIcon,
    link: linkOptions({ to: '/app/settings' }),
    paths: ['/app/settings'],
  },
];
