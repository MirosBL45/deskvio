import { Dialog as DialogPrimitive } from 'radix-ui';
import type { ComponentProps, ReactNode } from 'react';
import { useTranslation } from 'react-i18next';
import { IconButton } from '@/components/ui/IconButton';
import { CloseIcon } from '@/components/ui/icons';
import { OVERLAY_CLASSES } from '@/components/ui/overlay-classes';
import { cn } from '@/lib/utils';

export const Dialog = DialogPrimitive.Root;
export const DialogTrigger = DialogPrimitive.Trigger;
export const DialogClose = DialogPrimitive.Close;

interface IDialogContentProps extends Omit<
  ComponentProps<typeof DialogPrimitive.Content>,
  'title'
> {
  title: ReactNode;
  description?: ReactNode;
  /** md 560px, lg 680px; full screen on mobile */
  size?: 'md' | 'lg';
}

/** Compose with `DialogBody` and `DialogFooter` */
export function DialogContent({
  title,
  description,
  size = 'md',
  className,
  children,
  ...props
}: IDialogContentProps) {
  const { t } = useTranslation();

  return (
    <DialogPrimitive.Portal>
      <DialogPrimitive.Overlay className={OVERLAY_CLASSES} />
      <DialogPrimitive.Content
        // Radix warns about a missing description unless this is explicitly undefined
        {...(!description && { 'aria-describedby': undefined })}
        className={cn(
          'fixed inset-0 z-40 flex flex-col bg-surface text-control outline-none data-open:animate-in data-open:fade-in-0 data-closed:animate-out data-closed:fade-out-0 md:m-auto md:h-fit md:max-h-[calc(100dvh-4rem)] md:rounded-lg md:shadow-modal',
          size === 'md' ? 'md:max-w-140' : 'md:max-w-170',
          className,
        )}
        {...props}
      >
        <div className="flex items-start justify-between gap-3 border-b px-5 py-4">
          <div className="flex min-w-0 flex-col gap-0.5">
            <DialogPrimitive.Title className="text-section-title">{title}</DialogPrimitive.Title>
            {description && (
              <DialogPrimitive.Description className="text-label font-normal text-muted">
                {description}
              </DialogPrimitive.Description>
            )}
          </div>
          <DialogPrimitive.Close asChild>
            <IconButton
              label={t('actions.close')}
              variant="ghost"
              className="-my-2 -mr-3 md:-my-1 md:-mr-2"
            >
              <CloseIcon className="size-4.5" />
            </IconButton>
          </DialogPrimitive.Close>
        </div>
        {children}
      </DialogPrimitive.Content>
    </DialogPrimitive.Portal>
  );
}

export function DialogBody({ className, ...props }: ComponentProps<'div'>) {
  return (
    <div
      className={cn('flex min-h-0 flex-1 flex-col gap-4 overflow-y-auto p-5', className)}
      {...props}
    />
  );
}

export function DialogFooter({ className, ...props }: ComponentProps<'div'>) {
  return (
    <div
      className={cn(
        'flex flex-wrap items-center justify-end gap-2 border-t px-5 py-3.5',
        className,
      )}
      {...props}
    />
  );
}
