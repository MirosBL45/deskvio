import type { ComponentProps } from 'react';
import { cn } from '@/lib/utils';

export function Table({ className, ...props }: ComponentProps<'table'>) {
  return (
    <div className="w-full overflow-x-auto">
      <table
        className={cn('w-full border-collapse text-left text-control', className)}
        {...props}
      />
    </div>
  );
}

export function TableHeader({ className, ...props }: ComponentProps<'thead'>) {
  return <thead className={cn('bg-surface-sunken', className)} {...props} />;
}

export function TableHead({ className, ...props }: ComponentProps<'th'>) {
  return (
    <th
      scope="col"
      className={cn('h-9 px-2 text-label whitespace-nowrap text-muted', className)}
      {...props}
    />
  );
}

export function TableBody(props: ComponentProps<'tbody'>) {
  return <tbody {...props} />;
}

interface ITableRowProps extends ComponentProps<'tr'> {
  isSelected?: boolean;
}

export function TableRow({ isSelected = false, className, ...props }: ITableRowProps) {
  return (
    <tr
      data-selected={isSelected || undefined}
      className={cn(
        'border-b -outline-offset-2 last:border-b-0 hover:bg-surface-sunken data-selected:bg-selected',
        className,
      )}
      {...props}
    />
  );
}

export function TableCell({ className, ...props }: ComponentProps<'td'>) {
  return <td className={cn('h-13 px-2', className)} {...props} />;
}
