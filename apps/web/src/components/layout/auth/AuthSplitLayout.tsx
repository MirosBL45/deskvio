import type { ReactNode } from 'react';
import { useTranslation } from 'react-i18next';
import { AuthHeader } from '@/components/layout/auth/AuthHeader';
import { LanguageSwitcher } from '@/components/layout/LanguageSwitcher';

interface IAuthSplitLayoutProps {
  /** Dark panel: next to the form on desktop, below it on narrow screens */
  aside: ReactNode;
  children: ReactNode;
}

/** Login page */
export function AuthSplitLayout({ aside, children }: IAuthSplitLayoutProps) {
  const { t } = useTranslation('auth');

  return (
    <div className="flex min-h-dvh flex-wrap">
      <div className="flex min-w-0 flex-[1.25_1_35rem] flex-col px-4 pt-6 pb-8 md:px-10">
        <AuthHeader>
          <LanguageSwitcher />
        </AuthHeader>
        <main className="flex flex-1 items-center justify-center py-8">
          <div className="w-full max-w-100">{children}</div>
        </main>
        <p className="text-label font-normal text-muted">
          {t('footer', { year: new Date().getFullYear() })}
        </p>
      </div>
      <aside
        id="demo"
        aria-labelledby="demo-title"
        className="flex min-w-0 flex-[1_1_30rem] items-center bg-sidebar px-4 pt-10 pb-12 text-surface md:p-12"
      >
        <div className="mx-auto w-full max-w-115">{aside}</div>
      </aside>
    </div>
  );
}
