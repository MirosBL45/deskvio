import type { ReactNode } from 'react';
import { cn } from '@/lib/utils';

export interface ISegmentOption<T extends string> {
  value: T;
  label: ReactNode;
  /** Needed when the label is an abbreviation or an icon */
  ariaLabel?: string;
  lang?: string;
}

interface ISegmentedControlProps<T extends string> {
  label: string;
  options: readonly ISegmentOption<T>[];
  value: T;
  onValueChange: (value: T) => void;
  className?: string;
}

export function SegmentedControl<T extends string>({
  label,
  options,
  value,
  onValueChange,
  className,
}: ISegmentedControlProps<T>) {
  return (
    <div
      role="group"
      aria-label={label}
      className={cn('inline-flex gap-0.5 rounded-md bg-surface-sunken p-0.5', className)}
    >
      {options.map((option) => (
        <button
          key={option.value}
          type="button"
          lang={option.lang}
          aria-label={option.ariaLabel}
          aria-pressed={option.value === value}
          onClick={() => onValueChange(option.value)}
          className="inline-flex h-11 min-w-11 cursor-pointer items-center justify-center gap-1.5 rounded-sm border border-transparent px-2.5 text-small font-medium whitespace-nowrap text-subtle hover:text-foreground aria-pressed:border-border aria-pressed:bg-surface aria-pressed:text-foreground md:h-7 md:min-w-0"
        >
          {option.label}
        </button>
      ))}
    </div>
  );
}
