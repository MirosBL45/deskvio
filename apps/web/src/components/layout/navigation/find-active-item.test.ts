import { describe, expect, it } from 'vitest';
import { ADMIN_NAV } from '@/components/layout/admin/admin-navigation';
import { APP_NAV } from '@/components/layout/app/app-navigation';
import { SETTINGS_NAV } from '@/components/layout/app/settings-navigation';
import { findActiveItem } from '@/components/layout/navigation/find-active-item';
import { PORTAL_TABS } from '@/components/layout/portal/portal-navigation';

describe('findActiveItem', () => {
  it.each([
    ['/app/inbox', {}, 'inbox'],
    ['/app/inbox', { view: 'mine' }, 'myTickets'],
    ['/app/inbox', { view: 'urgent' }, 'inbox'],
    ['/app/tickets/$number', {}, 'inbox'],
    ['/app/tickets/new', {}, 'inbox'],
    ['/app/dashboard', {}, 'dashboard'],
    ['/app/kb/', {}, 'knowledgeBase'],
    ['/app/kb/$slug/edit', {}, 'knowledgeBase'],
    ['/app/settings/', {}, 'settings'],
    ['/app/settings/members', {}, 'settings'],
  ])('marks the workspace item for %s %o', (routePath, search, expected) => {
    expect(findActiveItem(APP_NAV, routePath, search)?.id).toBe(expected);
  });

  it.each([
    ['/app/settings/members', 'members'],
    ['/app/settings/customers', 'members'],
    ['/app/settings/ai', 'aiUsage'],
  ])('marks the settings item for %s', (routePath, expected) => {
    expect(findActiveItem(SETTINGS_NAV, routePath)?.id).toBe(expected);
  });

  it.each([
    ['/admin/', 'overview'],
    ['/admin/orgs/', 'organizations'],
    ['/admin/orgs/$slug', 'organizations'],
    ['/admin/audit', 'auditLog'],
  ])('marks the admin item for %s', (routePath, expected) => {
    expect(findActiveItem(ADMIN_NAV, routePath)?.id).toBe(expected);
  });

  it.each([
    ['/portal/$slug/', 'home'],
    ['/portal/$slug/requests/', 'requests'],
    ['/portal/$slug/requests/$number', 'requests'],
    ['/portal/$slug/kb/$articleSlug', 'helpArticles'],
    ['/portal/$slug/account', 'account'],
  ])('marks the portal item for %s', (routePath, expected) => {
    expect(findActiveItem(PORTAL_TABS, routePath)?.id).toBe(expected);
  });

  it('marks nothing on pages without an entry of their own', () => {
    expect(findActiveItem(APP_NAV, '/app/notifications')).toBeUndefined();
    expect(findActiveItem(SETTINGS_NAV, '/app/settings/')).toBeUndefined();
  });

  it('marks nothing when only the layout matches, as on a 404', () => {
    expect(findActiveItem(APP_NAV, '/app')).toBeUndefined();
    expect(findActiveItem(ADMIN_NAV, '/admin')).toBeUndefined();
    expect(findActiveItem(PORTAL_TABS, '/portal/$slug')).toBeUndefined();
  });

  it('does not confuse paths that only start with the same letters', () => {
    expect(findActiveItem(APP_NAV, '/app/inbox-archive')).toBeUndefined();
  });
});
