import { createFileRoute } from '@tanstack/react-router';
import { AppShell } from '@/components/layout/app/AppShell';
import { NotFound } from '@/components/layout/NotFound';

export const Route = createFileRoute('/app')({
  component: AppShell,
  notFoundComponent: NotFound,
});
