import type { ComponentProps } from 'react';
import { cn } from '@/lib/utils';

export type ChipVariantType = 'neutral' | 'outline' | 'dark';

const VARIANT_CLASSES: Record<ChipVariantType, string> = {
  neutral: 'bg-surface-sunken text-foreground',
  outline: 'text-foreground inset-ring inset-ring-border',
  dark: 'bg-foreground text-surface',
};

interface IChipProps extends ComponentProps<'span'> {
  variant?: ChipVariantType;
}

/** Small label: tags, roles, categories; also the base of the ticket badges */
export function Chip({ variant = 'neutral', className, ...props }: IChipProps) {
  return (
    <span
      className={cn(
        'inline-flex h-5.5 shrink-0 items-center gap-1.5 rounded-sm px-2 align-middle text-label whitespace-nowrap',
        VARIANT_CLASSES[variant],
        className,
      )}
      {...props}
    />
  );
}
