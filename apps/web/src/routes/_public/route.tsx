import { createFileRoute } from '@tanstack/react-router';
import { PublicLayout } from '@/components/layout/public/PublicLayout';

export const Route = createFileRoute('/_public')({
  component: PublicLayout,
});
