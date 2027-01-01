import { createFileRoute } from '@tanstack/react-router';
import { useTranslation } from 'react-i18next';

export const Route = createFileRoute('/_auth-card/verify-email')({
  component: VerifyEmailPage,
});

function VerifyEmailPage() {
  const { t } = useTranslation('auth');
  return <h1 className="text-heading-sm">{t('pages.verifyEmail')}</h1>;
}
