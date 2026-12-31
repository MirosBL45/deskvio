import type { ComponentProps } from 'react';
import { CONTROL_CLASSES } from '@/components/ui/control-classes';
import { cn } from '@/lib/utils';

export function Textarea({ className, ...props }: ComponentProps<'textarea'>) {
  return (
    <textarea className={cn(CONTROL_CLASSES, 'min-h-24 resize-y py-2', className)} {...props} />
  );
}
