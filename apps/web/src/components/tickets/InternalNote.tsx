import type { ReactNode } from 'react';
import { useTranslation } from 'react-i18next';
import { LockIcon } from '@/components/ui/icons';

export function InternalNote({ children }: { children: ReactNode }) {
  const { t } = useTranslation('tickets');

  return (
    <div className="flex flex-col gap-1.5 rounded-lg border border-note-border bg-note px-3.5 py-3 text-body">
      <span className="flex items-center gap-1.5 text-label font-semibold text-note-text">
        <LockIcon strokeWidth={1.75} className="size-3.5" />
        {t('internalNote.label')}
      </span>
      <div>{children}</div>
    </div>
  );
}
