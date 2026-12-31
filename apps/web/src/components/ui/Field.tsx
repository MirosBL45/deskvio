import { useId, type ReactNode } from 'react';
import { useTranslation } from 'react-i18next';
import { AlertCircleIcon } from '@/components/ui/icons';
import { cn } from '@/lib/utils';

/** Spread on the control so the label, hint and error are announced with it */
export interface IFieldControlProps {
  id: string;
  'aria-describedby': string | undefined;
  'aria-invalid': true | undefined;
}

interface IFieldProps {
  label: ReactNode;
  /** Right side of the label row, e.g. a character counter */
  labelAside?: ReactNode;
  isOptional?: boolean;
  hint?: ReactNode;
  /** Replaces the hint */
  error?: ReactNode;
  className?: string;
  children: (control: IFieldControlProps) => ReactNode;
}

export function Field({
  label,
  labelAside,
  isOptional = false,
  hint,
  error,
  className,
  children,
}: IFieldProps) {
  const { t } = useTranslation();
  const id = useId();
  const messageId = `${id}-message`;
  const message = error ?? hint;

  return (
    <div className={cn('flex min-w-0 flex-col gap-1.5', className)}>
      <div className="flex items-baseline justify-between gap-2">
        <label htmlFor={id} className="text-small font-medium">
          {label}
          {isOptional && <span className="font-normal text-muted"> {t('field.optional')}</span>}
        </label>
        {labelAside && (
          <span className="text-label font-normal text-muted tabular-nums">{labelAside}</span>
        )}
      </div>
      {children({
        id,
        'aria-describedby': message ? messageId : undefined,
        'aria-invalid': error ? true : undefined,
      })}
      {message && (
        <p
          id={messageId}
          className={cn(
            'flex gap-1.5 text-label font-normal',
            error ? 'text-danger-text' : 'text-muted',
          )}
        >
          {error && <AlertCircleIcon />}
          <span>{message}</span>
        </p>
      )}
    </div>
  );
}
