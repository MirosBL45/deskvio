import type { ComponentProps } from 'react';
import { cn } from '@/lib/utils';

export function Count({ className, ...props }: ComponentProps<'span'>) {
  return (
    <span
      className={cn(
        'inline-flex h-4.5 min-w-4.5 items-center justify-center rounded-sm bg-surface-sunken px-1.5 text-label text-subtle tabular-nums',
        className,
      )}
      {...props}
    />
  );
}
