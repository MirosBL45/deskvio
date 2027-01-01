import { Link } from '@tanstack/react-router';
import type { ReactNode } from 'react';
import { useTranslation } from 'react-i18next';
import { AuthHeader } from '@/components/layout/auth/AuthHeader';
import { LanguageSwitcher } from '@/components/layout/LanguageSwitcher';
import { Button } from '@/components/ui/Button';

/** Registration page */
export function AuthWideLayout({ children }: { children: ReactNode }) {
  const { t } = useTranslation('auth');

  return (
    <div className="flex min-h-dvh flex-col">
      <AuthHeader className="h-16 px-4 md:px-10">
        <span className="hidden text-muted md:inline">
          {t('haveAccount')}{' '}
          <Link to="/login" className="font-medium text-primary-text hover:underline">
            {t('logIn')}
          </Link>
        </span>
        <Button asChild className="md:hidden">
          <Link to="/login">{t('logIn')}</Link>
        </Button>
        <div className="hidden md:block">
          <LanguageSwitcher />
        </div>
      </AuthHeader>
      <main className="flex-1 px-4 pt-8 pb-14 md:px-10">
        <div className="mx-auto max-w-260">{children}</div>
      </main>
    </div>
  );
}
