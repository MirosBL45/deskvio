import { DropdownMenu as DropdownMenuPrimitive } from 'radix-ui';
import type { ComponentProps, ReactNode } from 'react';
import { Kbd } from '@/components/ui/Kbd';
import { PANEL_CLASSES, PANEL_ITEM_CLASSES } from '@/components/ui/panel-classes';
import { cn } from '@/lib/utils';

export const DropdownMenu = DropdownMenuPrimitive.Root;
export const DropdownMenuTrigger = DropdownMenuPrimitive.Trigger;

export function DropdownMenuContent({
  align = 'start',
  sideOffset = 4,
  className,
  ...props
}: ComponentProps<typeof DropdownMenuPrimitive.Content>) {
  return (
    <DropdownMenuPrimitive.Portal>
      <DropdownMenuPrimitive.Content
        align={align}
        sideOffset={sideOffset}
        collisionPadding={8}
        className={cn(PANEL_CLASSES, 'min-w-55 p-1', className)}
        {...props}
      />
    </DropdownMenuPrimitive.Portal>
  );
}

interface IDropdownMenuItemProps extends ComponentProps<typeof DropdownMenuPrimitive.Item> {
  icon?: ReactNode;
  shortcut?: string;
  isDestructive?: boolean;
}

export function DropdownMenuItem({
  icon,
  shortcut,
  isDestructive = false,
  className,
  children,
  ...props
}: IDropdownMenuItemProps) {
  return (
    <DropdownMenuPrimitive.Item
      className={cn(PANEL_ITEM_CLASSES, isDestructive && 'text-danger-text', className)}
      {...props}
    >
      {icon}
      {children}
      {shortcut && <Kbd className="ml-auto">{shortcut}</Kbd>}
    </DropdownMenuPrimitive.Item>
  );
}

export function DropdownMenuSeparator() {
  return <DropdownMenuPrimitive.Separator className="my-1 h-px bg-border" />;
}
