import { createRouter } from '@tanstack/react-router';
import { routeTree } from '@/routeTree.gen';

export const router = createRouter({
  routeTree,
  scrollRestoration: true,
  scrollToTopSelectors: ['[data-page-scroll]'],
});

declare module '@tanstack/react-router' {
  interface Register {
    router: typeof router;
  }

  interface StaticDataRouteOption {
    /** Full-screen page on mobile, e.g. a ticket: it needs the space of the tab bar */
    hidesTabBar?: boolean;
  }
}
