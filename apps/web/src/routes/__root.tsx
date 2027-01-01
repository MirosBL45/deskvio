import { createRootRoute, Outlet } from '@tanstack/react-router';
import { NotFoundPage } from '@/components/layout/NotFound';

export const Route = createRootRoute({
  component: Outlet,
  notFoundComponent: NotFoundPage,
});
