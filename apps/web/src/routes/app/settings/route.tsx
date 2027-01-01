import { createFileRoute } from '@tanstack/react-router';
import { SettingsLayout } from '@/components/layout/app/SettingsLayout';

export const Route = createFileRoute('/app/settings')({
  component: SettingsLayout,
});
