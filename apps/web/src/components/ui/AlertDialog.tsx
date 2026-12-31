// Built on Dialog: Radix AlertDialog does not close on a scrim click, the design does
import { Dialog as DialogPrimitive } from 'radix-ui';
import { useRef, type ReactNode } from 'react';
import { useTranslation } from 'react-i18next';
import { Button } from '@/components/ui/Button';
import { IconButton } from '@/components/ui/IconButton';
import { CloseIcon } from '@/components/ui/icons';
import { OVERLAY_CLASSES } from '@/components/ui/overlay-classes';

export const AlertDialog = DialogPrimitive.Root;
export const AlertDialogTrigger = DialogPrimitive.Trigger;
export const AlertDialogClose = DialogPrimitive.Close;

interface IAlertDialogContentProps {
  title: ReactNode;
  /** What happens after confirming */
  description: ReactNode;
  cancelLabel: ReactNode;
  /** The confirming button; wrap it in `AlertDialogClose asChild` to close on click */
  action: ReactNode;
  /** Extra content below the description, e.g. a checkbox */
  children?: ReactNode;
}

export function AlertDialogContent({
  title,
  description,
  cancelLabel,
  action,
  children,
}: IAlertDialogContentProps) {
  const { t } = useTranslation();
  const cancelRef = useRef<HTMLButtonElement>(null);

  // The safe choice gets the focus, so Enter never confirms by accident
  function focusCancel(event: Event) {
    event.preventDefault();
    cancelRef.current?.focus();
  }

  return (
    <DialogPrimitive.Portal>
      <DialogPrimitive.Overlay className={OVERLAY_CLASSES} />
      <DialogPrimitive.Content
        role="alertdialog"
        onOpenAutoFocus={focusCancel}
        className="fixed inset-0 z-40 m-auto flex h-fit max-h-[calc(100dvh-2rem)] w-[calc(100%-2rem)] max-w-110 flex-col overflow-y-auto rounded-lg bg-surface text-control shadow-modal outline-none data-open:animate-in data-open:fade-in-0 data-closed:animate-out data-closed:fade-out-0"
      >
        <div className="flex items-start justify-between gap-4 px-5 pt-5">
          <DialogPrimitive.Title className="text-section-title">{title}</DialogPrimitive.Title>
          <DialogPrimitive.Close asChild>
            <IconButton
              label={t('actions.close')}
              variant="ghost"
              size="sm"
              className="-mt-2.5 -mr-3.5 md:-mt-1 md:-mr-1.5"
            >
              <CloseIcon />
            </IconButton>
          </DialogPrimitive.Close>
        </div>
        <div className="flex flex-col gap-4 px-5 pt-2 pb-5">
          <DialogPrimitive.Description className="text-muted">
            {description}
          </DialogPrimitive.Description>
          {children}
        </div>
        <div className="flex flex-wrap justify-end gap-2 border-t px-5 py-3.5 *:flex-auto md:*:flex-none">
          <DialogPrimitive.Close asChild>
            <Button ref={cancelRef}>{cancelLabel}</Button>
          </DialogPrimitive.Close>
          {action}
        </div>
      </DialogPrimitive.Content>
    </DialogPrimitive.Portal>
  );
}
