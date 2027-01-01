import { createFileRoute } from '@tanstack/react-router';
import { useTranslation } from 'react-i18next';
import { AuthWideLayout } from '@/components/layout/auth/AuthWideLayout';

export const Route = createFileRoute('/register')({
  component: RegisterPage,
});

function RegisterPage() {
  const { t } = useTranslation('auth');

  return (
    <AuthWideLayout>
      <h1 className="text-page-title">{t('pages.register')}</h1>
    </AuthWideLayout>
  );
}
