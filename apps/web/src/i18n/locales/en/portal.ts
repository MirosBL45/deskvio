export const portal = {
  brand: {
    home: '{{organization}} Support home',
    support: 'Support',
  },
  nav: {
    label: 'Help center',
    account: 'Account',
    help: 'Help',
    helpArticles: 'Help articles',
    home: 'Home',
    knowledgeBase: 'Knowledge base',
    myRequests: 'My requests',
    requests: 'Requests',
  },
  actions: {
    account: 'Your account, {{name}}',
    searchArticles: 'Search help articles',
    submitRequest: 'Submit a request',
  },
  footer: {
    copyright: '© {{year}} {{organization}}',
    poweredBy: 'Powered by',
  },
  pages: {
    account: 'Your account',
    article: 'Help article',
    helpArticles: 'Help articles',
    home: 'How can we help?',
    myRequests: 'My requests',
    newRequest: 'Submit a request',
    rate: 'How did we do?',
    request: 'Request {{number}}',
  },
} as const;
