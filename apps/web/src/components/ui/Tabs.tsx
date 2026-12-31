import { Tabs as TabsPrimitive } from 'radix-ui';
import type { ComponentProps } from 'react';
import { cn } from '@/lib/utils';

export const Tabs = TabsPrimitive.Root;
export const TabsContent = TabsPrimitive.Content;

export function TabsList({ className, ...props }: ComponentProps<typeof TabsPrimitive.List>) {
  return (
    <TabsPrimitive.List
      className={cn(
        'no-scrollbar flex gap-1 overflow-x-auto inset-shadow-[0_-1px] inset-shadow-border',
        className,
      )}
      {...props}
    />
  );
}

export function TabsTrigger({ className, ...props }: ComponentProps<typeof TabsPrimitive.Trigger>) {
  return (
    <TabsPrimitive.Trigger
      className={cn(
        // The ring is inset because the scrolling list would cut an outer one
        'flex h-11 shrink-0 cursor-pointer items-center gap-1.5 border-b-2 border-transparent px-2.5 text-control font-medium whitespace-nowrap text-muted -outline-offset-2 hover:text-foreground disabled:cursor-not-allowed disabled:text-placeholder data-active:border-primary data-active:text-foreground md:h-10',
        className,
      )}
      {...props}
    />
  );
}
