import { Dialog as DialogPrimitive } from 'radix-ui';
import type { ComponentProps, ReactNode } from 'react';
import { useTranslation } from 'react-i18next';
import { IconButton } from '@/components/ui/IconButton';
import { CloseIcon } from '@/components/ui/icons';
import { OVERLAY_CLASSES } from '@/components/ui/overlay-classes';
import { cn } from '@/lib/utils';

export const Sheet = DialogPrimitive.Root;
export const SheetTrigger = DialogPrimitive.Trigger;
export const SheetClose = DialogPrimitive.Close;

interface ISheetContentProps extends Omit<ComponentProps<typeof DialogPrimitive.Content>, 'title'> {
  title: ReactNode;
}

/** Bottom sheet; compose with `SheetBody` and `SheetFooter` */
export function SheetContent({ title, className, children, ...props }: ISheetContentProps) {
  const { t } = useTranslation();

  return (
    <DialogPrimitive.Portal>
      <DialogPrimitive.Overlay className={OVERLAY_CLASSES} />
      <DialogPrimitive.Content
        aria-describedby={undefined}
        className={cn(
          'fixed inset-x-0 bottom-0 z-40 flex max-h-[88%] flex-col rounded-t-lg bg-surface text-control shadow-sheet duration-200 outline-none data-open:animate-in data-open:slide-in-from-bottom data-closed:animate-out data-closed:slide-out-to-bottom',
          className,
        )}
        {...props}
      >
        <span aria-hidden="true" className="mx-auto mt-2 h-1 w-9 rounded-xs bg-border" />
        <div className="flex items-center justify-between gap-2 border-b py-2 pr-2 pl-4">
          <DialogPrimitive.Title className="text-sheet-title">{title}</DialogPrimitive.Title>
          <DialogPrimitive.Close asChild>
            <IconButton label={t('actions.close')} variant="ghost" className="md:size-11">
              <CloseIcon className="size-5" />
            </IconButton>
          </DialogPrimitive.Close>
        </div>
        {children}
      </DialogPrimitive.Content>
    </DialogPrimitive.Portal>
  );
}

export function SheetBody({ className, ...props }: ComponentProps<'div'>) {
  return (
    <div
      className={cn('flex min-h-0 flex-1 flex-col gap-5 overflow-y-auto p-4', className)}
      {...props}
    />
  );
}

export function SheetFooter({ className, ...props }: ComponentProps<'div'>) {
  return <div className={cn('flex gap-2 border-t px-4 py-3', className)} {...props} />;
}
