/** What a member may do inside an organization */
export const PERMISSIONS = [
  'ticket:create',
  'ticket:read:own',
  'ticket:read:all',
  'ticket:reply',
  'ticket:note',
  'ticket:update',
  'ticket:assign:self',
  'ticket:assign:any',
  'ticket:delete',
  'kb:read',
  'kb:write',
  'kb:publish',
  'kb:delete',
  'analytics:read',
  'sla:manage',
  'members:read',
  'members:manage',
  'customers:manage',
  'settings:manage',
  'billing:manage',
  'audit:read',
  'ai:use',
] as const;

/** What a Super Admin may do on the platform, independent of any membership */
export const PLATFORM_PERMISSIONS = [
  'platform:read',
  'platform:impersonate',
  'platform:audit',
] as const;

export type PermissionType = (typeof PERMISSIONS)[number] | (typeof PLATFORM_PERMISSIONS)[number];
