import type { ReactNode } from 'react';
import { useTranslation } from 'react-i18next';
import { Button } from '@/components/ui/Button';
import { AlertCircleIcon, BellIcon, CheckCircleIcon, CloseIcon } from '@/components/ui/icons';
import { cn } from '@/lib/utils';

export type ToastVariantType = 'success' | 'error' | 'info';

const ICONS: Record<ToastVariantType, ReactNode> = {
  success: <CheckCircleIcon strokeWidth={1.75} className="text-success" />,
  error: <AlertCircleIcon strokeWidth={1.75} className="text-danger" />,
  info: <BellIcon className="text-info" />,
};

export interface IToastCardProps {
  variant: ToastVariantType;
  title: ReactNode;
  description?: ReactNode;
  action?: { label: ReactNode; onClick: () => void };
  onDismiss: () => void;
}

export function ToastCard({ variant, title, description, action, onDismiss }: IToastCardProps) {
  const { t } = useTranslation();

  return (
    <div
      role={variant === 'error' ? 'alert' : 'status'}
      className={cn(
        'flex w-full gap-3 rounded-lg border bg-surface py-3 pr-3 pl-3.5 text-control text-foreground shadow-popover',
        // With two lines the icon belongs to the title, a single line is centered
        description ? 'items-start [&>svg]:mt-0.5' : 'items-center',
      )}
    >
      {ICONS[variant]}
      <div className="flex min-w-0 flex-1 flex-col gap-0.5">
        <span className="font-medium">{title}</span>
        {description && <span className="text-label font-normal text-muted">{description}</span>}
      </div>
      <div className="-my-1.5 flex shrink-0 items-center gap-1 md:my-0">
        {action && (
          <Button
            variant="ghost"
            size="sm"
            className="text-primary-text"
            onClick={() => {
              action.onClick();
              onDismiss();
            }}
          >
            {action.label}
          </Button>
        )}
        <Button
          variant="ghost"
          size="icon-sm"
          aria-label={t('actions.dismiss')}
          onClick={onDismiss}
        >
          <CloseIcon className="size-3.5" />
        </Button>
      </div>
    </div>
  );
}
