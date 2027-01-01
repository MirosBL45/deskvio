export const settings = {
  title: 'Settings',
  subtitle: {
    AGENT: "{{organization}} workspace · you're an Agent",
    SUPERVISOR: "{{organization}} workspace · you're a Supervisor",
    ADMIN: "{{organization}} workspace · you're an Admin",
  },
  back: 'Back to settings',
  groups: {
    personal: 'Personal',
    workspace: 'Workspace',
  },
  pages: {
    account: 'Account',
    aiUsage: 'AI usage',
    auditLog: 'Audit log',
    billing: 'Billing',
    categories: 'Categories & tags',
    customers: 'Customers',
    general: 'General',
    members: 'Members',
    roles: 'Roles & permissions',
    sla: 'SLA policies',
  },
} as const;
