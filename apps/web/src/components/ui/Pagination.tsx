import { useTranslation } from 'react-i18next';
import { ChevronLeftIcon, ChevronRightIcon } from '@/components/ui/icons';
import { getPaginationItems } from '@/components/ui/pagination-items';
import { formatNumber } from '@/i18n/format';
import { useLanguage } from '@/i18n/use-language';
import { cn } from '@/lib/utils';

const ITEM_CLASSES =
  'inline-flex h-11 min-w-11 items-center justify-center rounded-md border border-transparent px-2 text-small font-medium tabular-nums md:h-8 md:min-w-8';

const BUTTON_CLASSES = cn(
  ITEM_CLASSES,
  'cursor-pointer hover:bg-surface-sunken disabled:cursor-not-allowed disabled:bg-transparent disabled:text-placeholder aria-[current=page]:border-border aria-[current=page]:bg-surface',
);

// Up to nine 44px buttons do not fit on a phone; the arrows and the summary stay
const DESKTOP_ONLY_CLASSES = 'hidden md:inline-flex';

interface IPaginationProps {
  /** Starts at 1 */
  page: number;
  pageSize: number;
  total: number;
  onPageChange: (page: number) => void;
}

export function Pagination({ page, pageSize, total, onPageChange }: IPaginationProps) {
  const { t } = useTranslation();
  const { language } = useLanguage();
  const pageCount = Math.max(1, Math.ceil(total / pageSize));
  const from = total === 0 ? 0 : (page - 1) * pageSize + 1;
  const to = Math.min(page * pageSize, total);

  return (
    <div className="flex flex-wrap items-center justify-between gap-2">
      <span className="text-small text-muted tabular-nums">
        {t('pagination.summary', {
          from: formatNumber(from, language),
          to: formatNumber(to, language),
          total: formatNumber(total, language),
        })}
      </span>
      <nav aria-label={t('pagination.label')} className="flex items-center gap-1">
        <button
          type="button"
          aria-label={t('pagination.previous')}
          disabled={page <= 1}
          onClick={() => onPageChange(page - 1)}
          className={BUTTON_CLASSES}
        >
          <ChevronLeftIcon />
        </button>
        {getPaginationItems(page, pageCount).map((item) =>
          typeof item === 'number' ? (
            <button
              key={item}
              type="button"
              aria-label={t('pagination.page', { page: formatNumber(item, language) })}
              aria-current={item === page ? 'page' : undefined}
              onClick={() => onPageChange(item)}
              className={cn(BUTTON_CLASSES, DESKTOP_ONLY_CLASSES)}
            >
              {formatNumber(item, language)}
            </button>
          ) : (
            <span
              key={item}
              aria-hidden="true"
              className={cn(ITEM_CLASSES, 'text-muted', DESKTOP_ONLY_CLASSES)}
            >
              …
            </span>
          ),
        )}
        <button
          type="button"
          aria-label={t('pagination.next')}
          disabled={page >= pageCount}
          onClick={() => onPageChange(page + 1)}
          className={BUTTON_CLASSES}
        >
          <ChevronRightIcon />
        </button>
      </nav>
    </div>
  );
}
