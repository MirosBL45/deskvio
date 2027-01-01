import type { ComponentProps } from 'react';
import { cn } from '@/lib/utils';

export type PortalWidthType = 'narrow' | 'default' | 'wide';

const WIDTH_CLASSES: Record<PortalWidthType, string> = {
  narrow: 'max-w-156',
  default: 'max-w-260',
  wide: 'max-w-280',
};

interface IPortalContainerProps extends ComponentProps<'div'> {
  /** `wide` is the portal as a guest sees it */
  width?: PortalWidthType;
}

export function PortalContainer({ width = 'default', className, ...props }: IPortalContainerProps) {
  return (
    <div
      className={cn('mx-auto w-full px-4 md:px-8', WIDTH_CLASSES[width], className)}
      {...props}
    />
  );
}
