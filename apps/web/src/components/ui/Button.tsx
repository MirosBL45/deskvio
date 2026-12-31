import { Slot } from 'radix-ui';
import type { ComponentProps, MouseEvent, ReactNode } from 'react';
import { SpinnerIcon } from '@/components/ui/icons';
import { cn } from '@/lib/utils';

export type ButtonVariantType = 'primary' | 'secondary' | 'ghost' | 'destructive' | 'link';
export type ButtonSizeType = 'sm' | 'md' | 'lg' | 'icon' | 'icon-sm';

const BASE_CLASSES =
  'inline-flex cursor-pointer items-center justify-center gap-2 rounded-md border border-transparent text-control font-medium whitespace-nowrap select-none disabled:cursor-not-allowed disabled:text-placeholder';

const DISABLED_FILL_CLASSES = 'disabled:border-border disabled:bg-surface-sunken';

const VARIANT_CLASSES: Record<ButtonVariantType, string> = {
  primary: cn('bg-primary text-white hover:bg-primary-hover', DISABLED_FILL_CLASSES),
  secondary: cn(
    'border-border bg-surface text-foreground hover:bg-surface-sunken',
    DISABLED_FILL_CLASSES,
  ),
  ghost:
    'text-foreground hover:bg-surface-sunken disabled:border-transparent disabled:bg-transparent',
  destructive: cn('bg-danger-text text-white hover:bg-danger-hover', DISABLED_FILL_CLASSES),
  link: 'text-primary-text hover:text-primary-hover hover:underline disabled:no-underline',
};

const SIZE_CLASSES: Record<ButtonSizeType, string> = {
  sm: 'h-11 px-2.5 text-small md:h-7.5',
  md: 'h-11 px-3.5 md:h-9',
  lg: 'h-11 px-4.5 text-subsection font-medium',
  icon: 'size-11 md:size-9',
  'icon-sm': 'size-11 md:size-7.5',
};

const LINK_SIZE_CLASSES = 'min-h-11 border-0 py-0.5 md:min-h-0';

function blockClick(event: MouseEvent) {
  event.preventDefault();
}

export interface IButtonProps extends ComponentProps<'button'> {
  variant?: ButtonVariantType;
  size?: ButtonSizeType;
  /** Renders the child element (e.g. a router `Link`) with button styles */
  asChild?: boolean;
  isLoading?: boolean;
  /** Progress verb shown next to the spinner, e.g. "Sending…" */
  loadingLabel?: ReactNode;
}

export function Button({
  variant = 'secondary',
  size = 'md',
  asChild = false,
  isLoading = false,
  loadingLabel,
  type = 'button',
  className,
  children,
  onClick,
  ...props
}: IButtonProps) {
  const classes = cn(
    BASE_CLASSES,
    VARIANT_CLASSES[variant],
    variant === 'link' ? LINK_SIZE_CLASSES : SIZE_CLASSES[size],
    className,
  );

  if (asChild) {
    return (
      <Slot.Root className={classes} onClick={onClick} {...props}>
        {children}
      </Slot.Root>
    );
  }

  return (
    <button
      type={type}
      aria-busy={isLoading || undefined}
      aria-disabled={isLoading || undefined}
      onClick={isLoading ? blockClick : onClick}
      className={cn(classes, isLoading && 'cursor-progress')}
      {...props}
    >
      {isLoading ? (
        // The idle label stays in the same grid cell, invisible, so the button never shrinks
        <span className="grid items-center justify-items-center">
          <span className="invisible col-start-1 row-start-1 inline-flex gap-2">{children}</span>
          <span className="col-start-1 row-start-1 inline-flex items-center gap-2">
            <SpinnerIcon />
            {loadingLabel}
          </span>
        </span>
      ) : (
        children
      )}
    </button>
  );
}
