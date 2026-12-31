import type { ReactNode } from 'react';
import { cn } from '@/lib/utils';

interface IEmptyStateProps {
  icon: ReactNode;
  /** `success` when an empty list is good news, e.g. an inbox with nothing left */
  tone?: 'neutral' | 'success';
  title: ReactNode;
  description?: ReactNode;
  action?: ReactNode;
  className?: string;
}

export function EmptyState({
  icon,
  tone = 'neutral',
  title,
  description,
  action,
  className,
}: IEmptyStateProps) {
  return (
    <div className={cn('flex flex-col items-center gap-3 px-6 py-8 text-center', className)}>
      <span
        className={cn(
          'flex size-10 items-center justify-center rounded-lg [&_svg]:size-5',
          tone === 'success'
            ? 'bg-success-soft text-success-text'
            : 'bg-surface-sunken text-subtle',
        )}
      >
        {icon}
      </span>
      <div className="flex max-w-85 flex-col gap-1">
        <p className="text-subsection">{title}</p>
        {description && <p className="text-muted">{description}</p>}
      </div>
      {action}
    </div>
  );
}
