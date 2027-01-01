import { createFileRoute } from '@tanstack/react-router';
import { AuthCardLayout } from '@/components/layout/auth/AuthCardLayout';

export const Route = createFileRoute('/_auth-card')({
  component: AuthCardLayout,
});
