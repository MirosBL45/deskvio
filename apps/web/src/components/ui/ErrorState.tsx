import type { ReactNode } from 'react';
import { useTranslation } from 'react-i18next';
import { Button } from '@/components/ui/Button';
import { AlertCircleIcon, RefreshIcon } from '@/components/ui/icons';
import { cn } from '@/lib/utils';

interface IErrorStateProps {
  title: ReactNode;
  /** Defaults to a general "something went wrong" text */
  description?: ReactNode;
  /** Small print for support, e.g. a request ID */
  detail?: ReactNode;
  onRetry?: () => void;
  isRetrying?: boolean;
  className?: string;
}

export function ErrorState({
  title,
  description,
  detail,
  onRetry,
  isRetrying = false,
  className,
}: IErrorStateProps) {
  const { t } = useTranslation();

  return (
    <div
      role="alert"
      className={cn('flex flex-col items-center gap-3 px-6 py-8 text-center', className)}
    >
      <span className="flex size-11 items-center justify-center rounded-lg bg-danger-soft text-danger-text">
        <AlertCircleIcon className="size-5.5" />
      </span>
      <div className="flex max-w-85 flex-col gap-1">
        <p className="text-sheet-title">{title}</p>
        <p className="text-muted">{description ?? t('error.description')}</p>
      </div>
      {onRetry && (
        <Button
          variant="primary"
          isLoading={isRetrying}
          loadingLabel={t('actions.loading')}
          onClick={onRetry}
        >
          <RefreshIcon />
          {t('actions.retry')}
        </Button>
      )}
      {detail && <p className="text-label font-normal text-muted tabular-nums">{detail}</p>}
    </div>
  );
}
