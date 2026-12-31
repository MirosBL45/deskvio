import { Checkbox as CheckboxPrimitive } from 'radix-ui';
import type { ComponentProps } from 'react';
import { cn } from '@/lib/utils';

export function Checkbox({ className, ...props }: ComponentProps<typeof CheckboxPrimitive.Root>) {
  return (
    <CheckboxPrimitive.Root
      className={cn(
        'group relative flex size-4 shrink-0 cursor-pointer items-center justify-center rounded-sm border-[1.5px] border-border-strong bg-surface text-white after:absolute after:-inset-4 disabled:cursor-not-allowed disabled:border-border-disabled disabled:bg-surface-sunken aria-invalid:border-danger data-[state=checked]:border-primary data-[state=checked]:bg-primary data-[state=indeterminate]:border-primary data-[state=indeterminate]:bg-primary disabled:data-[state=checked]:border-border-dashed disabled:data-[state=checked]:bg-border-dashed md:after:hidden',
        className,
      )}
      {...props}
    >
      <CheckboxPrimitive.Indicator>
        <svg
          viewBox="0 0 16 16"
          fill="none"
          stroke="currentColor"
          strokeWidth={2}
          strokeLinecap="round"
          strokeLinejoin="round"
          aria-hidden="true"
          className="size-4"
        >
          <path d="m4 8.25 2.6 2.6L12 5.5" className="group-data-[state=indeterminate]:hidden" />
          <path d="M4.5 8h7" className="group-data-[state=checked]:hidden" />
        </svg>
      </CheckboxPrimitive.Indicator>
    </CheckboxPrimitive.Root>
  );
}
