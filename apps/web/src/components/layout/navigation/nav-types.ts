import type { PermissionType } from '@deskvio/shared';
import type { LinkProps } from '@tanstack/react-router';
import type { ComponentType } from 'react';
import type { INavMatcher } from '@/components/layout/navigation/find-active-item';

export type NavIconType = ComponentType<{ className?: string }>;

/** Navigation as data: one entry per destination, `TLabelKey` is a translation key of the zone */
export interface INavItem<TLabelKey extends string> extends INavMatcher {
  id: string;
  labelKey: TLabelKey;
  /** Shorter label for the mobile tab bar */
  tabLabelKey?: TLabelKey;
  icon: NavIconType;
  link: LinkProps;
  /** Not enforced yet: filtering by permission arrives with roles (03-01) */
  permission?: PermissionType;
  /** Has its own tab on mobile; the rest is in the "More" sheet */
  isTab?: boolean;
}

/** A navigation entry ready to render: translated and with its current state */
export interface INavLink {
  id: string;
  label: string;
  icon: NavIconType;
  link: LinkProps;
  count?: number;
  isActive: boolean;
}
