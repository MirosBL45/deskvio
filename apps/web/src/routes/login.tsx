import { createFileRoute } from '@tanstack/react-router';
import { useTranslation } from 'react-i18next';
import { AuthSplitLayout } from '@/components/layout/auth/AuthSplitLayout';

export const Route = createFileRoute('/login')({
  component: LoginPage,
});

function LoginPage() {
  const { t } = useTranslation('auth');

  return (
    <AuthSplitLayout
      aside={
        <h2 id="demo-title" className="text-page-title">
          {t('demoAccess')}
        </h2>
      }
    >
      <h1 className="text-page-title">{t('pages.login')}</h1>
    </AuthSplitLayout>
  );
}
