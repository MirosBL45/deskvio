import { Link } from '@tanstack/react-router';
import { useTranslation } from 'react-i18next';

export function NotFound() {
  const { t } = useTranslation();

  return (
    <main className="flex min-h-dvh flex-col items-center justify-center gap-2 px-4 text-center">
      <h1 className="text-page-title">{t('notFound.title')}</h1>
      <p className="text-muted">{t('notFound.description')}</p>
      <Link
        to="/"
        className="inline-flex min-h-11 items-center font-medium text-primary-text hover:underline"
      >
        {t('notFound.backHome')}
      </Link>
    </main>
  );
}
