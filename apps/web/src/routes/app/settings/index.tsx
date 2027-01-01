import { createFileRoute, Navigate } from '@tanstack/react-router';
import { SettingsList } from '@/components/layout/app/SettingsList';
import { DESKTOP_QUERY, useMediaQuery } from '@/lib/use-media-query';

export const Route = createFileRoute('/app/settings/')({
  component: SettingsIndexPage,
});

function SettingsIndexPage() {
  const isDesktop = useMediaQuery(DESKTOP_QUERY);

  // On desktop the list is already on the left of every settings page
  return isDesktop ? <Navigate to="/app/settings/general" replace /> : <SettingsList />;
}
