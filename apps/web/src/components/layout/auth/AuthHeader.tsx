import { Link } from '@tanstack/react-router';
import type { ReactNode } from 'react';
import { useTranslation } from 'react-i18next';
import { Logo } from '@/components/ui/Logo';
import { cn } from '@/lib/utils';

interface IAuthHeaderProps {
  className?: string;
  /** Right side: the language and, where needed, a link to another auth page */
  children: ReactNode;
}

export function AuthHeader({ className, children }: IAuthHeaderProps) {
  const { t } = useTranslation('auth');

  return (
    <header className={cn('flex items-center justify-between gap-4', className)}>
      <Link to="/" aria-label={t('home')} className="rounded-md py-3">
        <Logo />
      </Link>
      <div className="flex items-center gap-4">{children}</div>
    </header>
  );
}
