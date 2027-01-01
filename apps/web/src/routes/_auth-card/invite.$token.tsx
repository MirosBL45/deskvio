import { createFileRoute } from '@tanstack/react-router';
import { useTranslation } from 'react-i18next';

export const Route = createFileRoute('/_auth-card/invite/$token')({
  component: InvitePage,
});

function InvitePage() {
  const { t } = useTranslation('auth');
  return <h1 className="text-heading-sm">{t('pages.invite')}</h1>;
}
