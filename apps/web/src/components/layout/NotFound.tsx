import { Link } from '@tanstack/react-router';
import { useTranslation } from 'react-i18next';

/** Fills the content area of the layout it is shown in */
export function NotFound() {
  const { t } = useTranslation();

  return (
    <div className="flex flex-1 flex-col items-center justify-center gap-2 px-4 py-10 text-center">
      <h1 className="text-page-title">{t('notFound.title')}</h1>
      <p className="text-muted">{t('notFound.description')}</p>
      <Link
        to="/"
        className="inline-flex min-h-11 items-center font-medium text-primary-text hover:underline"
      >
        {t('notFound.backHome')}
      </Link>
    </div>
  );
}

/** For addresses outside every layout */
export function NotFoundPage() {
  return (
    <main className="flex min-h-dvh flex-col">
      <NotFound />
    </main>
  );
}
