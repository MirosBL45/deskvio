import { createFileRoute } from '@tanstack/react-router';
import { NotFound } from '@/components/layout/NotFound';
import { PortalShell } from '@/components/layout/portal/PortalShell';

export const Route = createFileRoute('/portal/$slug')({
  component: PortalShell,
  notFoundComponent: NotFound,
});
