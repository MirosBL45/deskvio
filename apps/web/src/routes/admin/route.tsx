import { createFileRoute } from '@tanstack/react-router';
import { AdminShell } from '@/components/layout/admin/AdminShell';
import { NotFound } from '@/components/layout/NotFound';

export const Route = createFileRoute('/admin')({
  component: AdminShell,
  notFoundComponent: NotFound,
});
