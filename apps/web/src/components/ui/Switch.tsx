import { Switch as SwitchPrimitive } from 'radix-ui';
import type { ComponentProps } from 'react';
import { cn } from '@/lib/utils';

export function Switch({ className, ...props }: ComponentProps<typeof SwitchPrimitive.Root>) {
  return (
    <SwitchPrimitive.Root
      className={cn(
        'relative h-5 w-8.5 shrink-0 cursor-pointer rounded-[5px] bg-border-strong p-0.75 transition-colors after:absolute after:-inset-3 disabled:cursor-not-allowed disabled:bg-border data-[state=checked]:bg-primary disabled:data-[state=checked]:bg-border-dashed md:after:hidden',
        className,
      )}
      {...props}
    >
      <SwitchPrimitive.Thumb className="block size-3.5 rounded-[3px] bg-white transition-transform data-[state=checked]:translate-x-3.5" />
    </SwitchPrimitive.Root>
  );
}
