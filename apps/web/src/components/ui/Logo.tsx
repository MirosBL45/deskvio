import { APP_NAME } from '@deskvio/shared';
import type { ComponentProps } from 'react';
import { cn } from '@/lib/utils';

export function LogoMark({ className, ...props }: ComponentProps<'svg'>) {
  return (
    <svg
      viewBox="0 0 24 24"
      role="img"
      aria-label={APP_NAME}
      className={cn('size-5.5 shrink-0', className)}
      {...props}
    >
      <path
        d="M7 3h10a5 5 0 0 1 5 5v5a5 5 0 0 1-5 5h-7l-5 4v-4.4A5 5 0 0 1 2 13V8a5 5 0 0 1 5-5z"
        className="fill-primary"
      />
      <rect x="7" y="9.25" width="10" height="2.5" rx="1.25" className="fill-white" />
    </svg>
  );
}

interface ILogoProps {
  /** Background the logo sits on: only the wordmark changes color */
  on?: 'light' | 'dark';
  className?: string;
}

export function Logo({ on = 'light', className }: ILogoProps) {
  return (
    // `flex w-fit` and not `inline-flex`: an inline box gets extra space below it from the line height
    <span className={cn('flex w-fit items-center gap-1.75', className)}>
      <LogoMark aria-hidden="true" />
      <span
        className={cn(
          'text-section-title leading-none tracking-wordmark',
          on === 'light' ? 'text-foreground' : 'text-surface',
        )}
      >
        {APP_NAME.toLowerCase()}
      </span>
    </span>
  );
}
