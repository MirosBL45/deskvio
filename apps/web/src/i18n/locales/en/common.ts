export const common = {
  actions: {
    close: 'Close',
    dismiss: 'Dismiss',
    loadMore: 'Load more',
    loading: 'Loading…',
    retry: 'Retry',
  },
  avatar: {
    more: '{{hidden}} more',
  },
  error: {
    description: 'Something went wrong on our side. Nothing you did was lost.',
  },
  field: {
    optional: '(optional)',
  },
  health: {
    checking: 'API: checking…',
    ok: 'API: ok',
    degraded: 'API: running, but the database or Redis is not available',
    unreachable: 'API: not reachable',
  },
  language: {
    label: 'Language',
    en: 'English',
    sr: 'Srpski',
  },
  notFound: {
    title: "We can't find that page",
    description: 'The link may be old or have a typo.',
    backHome: 'Back to home',
  },
  pagination: {
    label: 'Pagination',
    next: 'Next page',
    page: 'Page {{page}}',
    previous: 'Previous page',
    summary: 'Showing {{from}}–{{to}} of {{total}}',
  },
  plan: {
    FREE: 'Free',
    PRO: 'Pro',
  },
  presence: {
    ONLINE: 'Online',
    AWAY: 'Away',
    OFFLINE: 'Offline',
  },
  role: {
    AGENT: 'Agent',
    SUPERVISOR: 'Supervisor',
    ADMIN: 'Admin',
    SUPER_ADMIN: 'Super Admin',
  },
  shell: {
    accountMenu: 'Account menu for {{name}}',
    accountSettings: 'Account settings',
    logOut: 'Log out',
    mainNavigation: 'Main',
    more: 'More',
  },
  toast: {
    region: 'Notifications',
  },
} as const;
