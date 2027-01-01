import type { ComponentProps } from 'react';
import { cn } from '@/lib/utils';

export type TileSizeType = 20 | 28 | 32;

const SIZE_CLASSES: Record<TileSizeType, string> = {
  20: 'size-5 rounded-sm text-label',
  28: 'size-7 rounded-sm text-small',
  32: 'size-8 rounded-tile text-subsection',
};

interface ITileProps extends ComponentProps<'span'> {
  size?: TileSizeType;
}

/** Small colored square with a letter or an icon; decorative, the name always stands next to it */
export function Tile({ size = 20, className, ...props }: ITileProps) {
  return (
    <span
      aria-hidden="true"
      className={cn(
        'inline-flex shrink-0 items-center justify-center font-semibold text-white select-none',
        SIZE_CLASSES[size],
        className,
      )}
      {...props}
    />
  );
}
