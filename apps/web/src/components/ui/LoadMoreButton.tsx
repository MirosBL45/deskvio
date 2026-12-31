import type { ReactNode } from 'react';
import { useTranslation } from 'react-i18next';
import { Button } from '@/components/ui/Button';

interface ILoadMoreButtonProps {
  onClick: () => void;
  isLoading?: boolean;
  /** Progress next to the label, e.g. "25 of 312" */
  detail?: ReactNode;
  className?: string;
}

export function LoadMoreButton({ detail, ...props }: ILoadMoreButtonProps) {
  const { t } = useTranslation();

  return (
    <Button loadingLabel={t('actions.loading')} {...props}>
      {t('actions.loadMore')}
      {detail && <span className="font-normal text-muted tabular-nums">· {detail}</span>}
    </Button>
  );
}
