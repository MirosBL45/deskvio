import { linkOptions } from '@tanstack/react-router';
import type { ParseKeys } from 'i18next';
import type { INavItem } from '@/components/layout/navigation/nav-types';
import { BookIcon, HomeIcon, TicketIcon, UserIcon } from '@/components/ui/icons';

type PortalNavItemType = INavItem<Extract<ParseKeys<'portal'>, `nav.${string}`>>;

// `from` makes every link keep the `slug` of the current portal
export const PORTAL_NAV: readonly PortalNavItemType[] = [
  {
    id: 'home',
    labelKey: 'nav.home',
    icon: HomeIcon,
    link: linkOptions({ from: '/portal/$slug', to: '/portal/$slug' }),
    paths: ['/portal/$slug/'],
  },
  {
    id: 'requests',
    labelKey: 'nav.myRequests',
    tabLabelKey: 'nav.requests',
    icon: TicketIcon,
    link: linkOptions({ from: '/portal/$slug', to: '/portal/$slug/requests' }),
    paths: ['/portal/$slug/requests'],
  },
  {
    id: 'helpArticles',
    labelKey: 'nav.helpArticles',
    tabLabelKey: 'nav.help',
    icon: BookIcon,
    link: linkOptions({ from: '/portal/$slug', to: '/portal/$slug/kb' }),
    paths: ['/portal/$slug/kb'],
  },
];

/** On desktop the account is behind the avatar, on mobile it is the last tab */
export const PORTAL_TABS: readonly PortalNavItemType[] = [
  ...PORTAL_NAV,
  {
    id: 'account',
    labelKey: 'nav.account',
    icon: UserIcon,
    link: linkOptions({ from: '/portal/$slug', to: '/portal/$slug/account' }),
    paths: ['/portal/$slug/account'],
  },
];
