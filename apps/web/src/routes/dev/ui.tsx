import { createFileRoute, notFound } from '@tanstack/react-router';
import { lazy } from 'react';

// Temporary page, removed in 10-03. The route exists in every build so routeTree.gen.ts stays the
// same, but `import.meta.env.DEV` is false in production and the showcase is never bundled.
const UiShowcase = import.meta.env.DEV ? lazy(() => import('@/dev/UiShowcase')) : () => null;

export const Route = createFileRoute('/dev/ui')({
  beforeLoad: () => {
    if (!import.meta.env.DEV) {
      // eslint-disable-next-line @typescript-eslint/only-throw-error -- the router's own way to show 404
      throw notFound();
    }
  },
  component: UiShowcase,
});
