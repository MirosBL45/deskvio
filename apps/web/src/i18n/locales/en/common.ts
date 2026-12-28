export const common = {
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
} as const;
