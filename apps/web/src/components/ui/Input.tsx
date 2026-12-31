import type { ComponentProps, ReactNode } from 'react';
import { CONTROL_CLASSES } from '@/components/ui/control-classes';
import { cn } from '@/lib/utils';

interface IInputProps extends ComponentProps<'input'> {
  /** Decorative icon before the text */
  startIcon?: ReactNode;
  /** Decorative element after the text, e.g. an icon or `Kbd` */
  endAdornment?: ReactNode;
}

export function Input({
  type = 'text',
  startIcon,
  endAdornment,
  className,
  ...props
}: IInputProps) {
  const input = (
    <input
      type={type}
      className={cn(
        CONTROL_CLASSES,
        'h-11 md:h-9',
        startIcon && 'pl-9',
        endAdornment && 'pr-10',
        className,
      )}
      {...props}
    />
  );

  if (!startIcon && !endAdornment) {
    return input;
  }

  return (
    <div className="relative flex items-center">
      {startIcon && (
        <span className="pointer-events-none absolute left-3 flex text-muted">{startIcon}</span>
      )}
      {input}
      {endAdornment && (
        <span className="pointer-events-none absolute right-2 flex text-muted">{endAdornment}</span>
      )}
    </div>
  );
}
