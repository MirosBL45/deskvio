import type { ReactNode } from 'react';
import { useTranslation } from 'react-i18next';
import { AssistIcon } from '@/components/ui/icons';

interface IAssistBlockProps {
  title: ReactNode;
  /** Quiet text after the title, e.g. when the summary was made */
  meta?: ReactNode;
  action?: ReactNode;
  children: ReactNode;
}

export function AssistBlock({ title, meta, action, children }: IAssistBlockProps) {
  const { t } = useTranslation('tickets');

  return (
    <section className="rounded-lg border bg-surface">
      <header className="flex flex-wrap items-center gap-x-2 gap-y-1 border-b px-3.5 py-2.5 text-label font-normal">
        <span className="inline-flex items-center gap-1.5 font-semibold text-primary-text">
          <AssistIcon />
          {t('assist.label')}
        </span>
        <span className="font-medium">{title}</span>
        {meta && <span className="text-muted">{meta}</span>}
        {action && <span className="-my-2 ml-auto flex items-center">{action}</span>}
      </header>
      <div className="px-3.5 py-3 text-body">{children}</div>
    </section>
  );
}
