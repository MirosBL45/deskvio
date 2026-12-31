import { Tooltip as TooltipPrimitive } from 'radix-ui';
import type { FocusEvent, ReactElement, ReactNode } from 'react';

const OPEN_DELAY_MS = 300;

// Focus returned by a closing menu or dialog after a mouse click must not open the tooltip
function ignorePointerFocus(event: FocusEvent<HTMLElement>) {
  if (!event.currentTarget.matches(':focus-visible')) {
    event.preventDefault();
  }
}

interface ITooltipProps {
  content: ReactNode;
  side?: 'top' | 'right' | 'bottom' | 'left';
  children: ReactElement;
}

export function Tooltip({ content, side = 'top', children }: ITooltipProps) {
  return (
    <TooltipPrimitive.Provider delayDuration={OPEN_DELAY_MS}>
      <TooltipPrimitive.Root>
        <TooltipPrimitive.Trigger asChild onFocus={ignorePointerFocus}>
          {children}
        </TooltipPrimitive.Trigger>
        <TooltipPrimitive.Portal>
          <TooltipPrimitive.Content
            side={side}
            sideOffset={4}
            collisionPadding={8}
            className="z-50 max-w-xs animate-in rounded-md bg-foreground px-2 py-1.5 text-label font-normal text-surface duration-100 fade-in-0"
          >
            {content}
            <TooltipPrimitive.Arrow className="fill-foreground" />
          </TooltipPrimitive.Content>
        </TooltipPrimitive.Portal>
      </TooltipPrimitive.Root>
    </TooltipPrimitive.Provider>
  );
}
