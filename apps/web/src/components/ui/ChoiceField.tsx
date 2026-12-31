import { useId, type ReactNode } from 'react';
import { cn } from '@/lib/utils';

interface IChoiceControlProps {
  id: string;
  disabled: boolean;
  'aria-describedby': string | undefined;
}

interface IChoiceFieldProps {
  label: ReactNode;
  hint?: ReactNode;
  isDisabled?: boolean;
  /** Checkbox and radio sit before the label, a switch after it */
  controlSide?: 'start' | 'end';
  className?: string;
  children: (control: IChoiceControlProps) => ReactNode;
}

/** Label row for a Checkbox, Radio or Switch; the whole row is clickable */
export function ChoiceField({
  label,
  hint,
  isDisabled = false,
  controlSide = 'start',
  className,
  children,
}: IChoiceFieldProps) {
  const id = useId();
  const hintId = `${id}-hint`;

  return (
    <div
      className={cn(
        'relative flex items-start gap-2.5 py-3 text-control md:py-0',
        controlSide === 'end' && 'flex-row-reverse justify-between',
        className,
      )}
    >
      <span className="relative z-1 mt-0.5 flex">
        {children({ id, disabled: isDisabled, 'aria-describedby': hint ? hintId : undefined })}
      </span>
      <span className="flex min-w-0 flex-col gap-0.5">
        <label
          htmlFor={id}
          className={cn(
            'after:absolute after:inset-0',
            isDisabled ? 'cursor-not-allowed text-muted' : 'cursor-pointer',
          )}
        >
          {label}
        </label>
        {hint && (
          <span id={hintId} className="text-label font-normal text-muted">
            {hint}
          </span>
        )}
      </span>
    </div>
  );
}
