import { RadioGroup as RadioGroupPrimitive } from 'radix-ui';
import type { ComponentProps } from 'react';
import { cn } from '@/lib/utils';

export function RadioGroup({
  className,
  ...props
}: ComponentProps<typeof RadioGroupPrimitive.Root>) {
  return (
    <RadioGroupPrimitive.Root className={cn('flex flex-col md:gap-3', className)} {...props} />
  );
}

export function Radio({ className, ...props }: ComponentProps<typeof RadioGroupPrimitive.Item>) {
  return (
    <RadioGroupPrimitive.Item
      className={cn(
        'relative size-4 shrink-0 cursor-pointer rounded-full border-[1.5px] border-border-strong bg-surface after:absolute after:-inset-4 data-[state=checked]:after:-inset-5 disabled:cursor-not-allowed disabled:border-border-disabled disabled:bg-surface-sunken data-[state=checked]:border-5 data-[state=checked]:border-primary data-[state=checked]:bg-white disabled:data-[state=checked]:border-border-dashed md:after:hidden',
        className,
      )}
      {...props}
    />
  );
}
