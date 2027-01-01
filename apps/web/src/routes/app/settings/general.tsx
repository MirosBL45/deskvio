import { createFileRoute } from '@tanstack/react-router';
import { useTranslation } from 'react-i18next';
import { SettingsPage } from '@/components/layout/app/SettingsPage';

export const Route = createFileRoute('/app/settings/general')({
  component: GeneralSettingsPage,
});

function GeneralSettingsPage() {
  const { t } = useTranslation('settings');
  return <SettingsPage title={t('pages.general')} />;
}
