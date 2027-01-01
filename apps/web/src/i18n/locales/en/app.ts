export const app = {
  nav: {
    label: 'Workspace',
    dashboard: 'Dashboard',
    inbox: 'Inbox',
    knowledgeBase: 'Knowledge base',
    myTickets: 'My tickets',
    settings: 'Settings',
  },
  search: {
    label: 'Search tickets, customers and articles',
    placeholder: 'Search tickets, customers, articles',
  },
  actions: {
    backToInbox: 'Back to inbox',
    backToKnowledgeBase: 'Back to knowledge base',
    newArticle: 'New article',
    newTicket: 'New ticket',
    notifications: 'Notifications, {{unread}} unread',
  },
  organization: {
    label: 'Organization',
    switch: 'Switch organization, current: {{name}}',
  },
  pages: {
    dashboard: 'Dashboard',
    editArticle: 'Edit article',
    inbox: 'Inbox',
    knowledgeBase: 'Knowledge base',
    myTickets: 'My tickets',
    newArticle: 'New article',
    newTicket: 'New ticket',
    notifications: 'Notifications',
    ticket: 'Ticket {{number}}',
  },
} as const;
