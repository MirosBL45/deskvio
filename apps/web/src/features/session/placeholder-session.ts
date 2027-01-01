/**
 * Placeholder people and organizations, so the layouts have something to show.
 * Real data replaces this file: users in 02-03, organizations and roles in 03-01, counts in 04-03.
 */

export type OrgTileColorType = 'teal' | 'amber' | 'violet';

export interface IOrganization {
  slug: string;
  name: string;
  plan: 'FREE' | 'PRO';
  tileColor: OrgTileColorType;
}

export const TASKMINT: IOrganization = {
  slug: 'taskmint',
  name: 'Taskmint',
  plan: 'PRO',
  tileColor: 'teal',
};

export const ORGANIZATIONS: readonly IOrganization[] = [
  TASKMINT,
  { slug: 'nordhaus-living', name: 'Nordhaus Living', plan: 'PRO', tileColor: 'amber' },
  { slug: 'pixelforge-games', name: 'Pixelforge Games', plan: 'FREE', tileColor: 'violet' },
];

export const STAFF_SESSION = {
  user: { name: 'Jelena Ilić' },
  role: 'ADMIN',
  organization: TASKMINT,
  counts: { inbox: 12, myTickets: 2 },
  unreadNotifications: 1,
} as const;

export const SUPER_ADMIN_SESSION = {
  user: { name: 'Nikola Stojanović' },
  counts: { organizations: 12 },
} as const;

/** Laura is a customer of Taskmint only, so the other portals show the signed-out header */
export const PORTAL_CUSTOMER = {
  user: { name: 'Laura Bennett' },
  organizationSlug: TASKMINT.slug,
} as const;
